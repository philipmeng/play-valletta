#!/usr/bin/env python3
"""Audit tags around Valletta City Gate and Upper Barrakka, from an OSM PBF.

Requires Python 3.10+ and osmium (tested with 4.4.0).
    python3 -m pip install osmium==4.4.0
    python3 audit_pilot.py malta.osm.pbf

Data: © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright
Source extract: https://download.geofabrik.de/europe/malta.html
The live extract changes. Compare the timestamp and SHA-256 in the JSON output.
The pilot bounds are a rectangle, not a city, district or route boundary.
"""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import osmium

BBOX = (14.5070, 35.8940, 14.5140, 35.8990)  # west, south, east, north


def present(tags, key):
    """Tag presence only. This does not establish correctness or numeric validity."""
    return bool(tags.get(key, "").strip())


class PilotNodes(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.inside = set()
        self.entrances = set()
        self.entrance_types = Counter()
        self.elevators = set()

    def node(self, n):
        w, s, e, north = BBOX
        if not (w <= n.location.lon <= e and s <= n.location.lat <= north):
            return
        self.inside.add(n.id)
        if present(n.tags, "entrance") and n.tags["entrance"] != "no":
            self.entrances.add(n.id)
            self.entrance_types[n.tags["entrance"]] += 1
        if n.tags.get("highway") == "elevator":
            self.elevators.add(n.id)


class PilotWays(osmium.SimpleHandler):
    def __init__(self, nodes):
        super().__init__()
        self.nodes = nodes
        self.buildings = Counter()
        self.stairs = Counter()
        self.incline_values = Counter()
        self.entrances_on_ways = set()
        self.building_types = Counter()
        self.inside_way_ids = set()
        self.building_relation_ids = set()
        self.highways = Counter()

    def way(self, way):
        refs = {n.ref for n in way.nodes}
        if refs.isdisjoint(self.nodes.inside):
            return
        self.inside_way_ids.add(way.id)
        tags = way.tags
        all_inside = refs.issubset(self.nodes.inside)
        if present(tags, "highway"):
            self.highways[tags["highway"]] += 1
        if present(tags, "building") and tags["building"] != "no":
            b = self.buildings
            self.building_types[tags["building"]] += 1
            b["ways"] += 1
            b["closed"] += int(way.is_closed())
            b["all_vertices_inside"] += int(all_inside)
            h, levels = present(tags, "height"), present(tags, "building:levels")
            b["height"] += int(h)
            b["building:levels"] += int(levels)
            b["both"] += int(h and levels)
            b["either"] += int(h or levels)
            b["neither"] += int(not (h or levels))
            b["roof:shape"] += int(present(tags, "roof:shape"))
            b["building:material"] += int(present(tags, "building:material"))
            hits = self.nodes.entrances.intersection(refs)
            b["with_tagged_entrance_vertex_inside"] += int(bool(hits))
            self.entrances_on_ways.update(hits)
        if tags.get("highway") == "steps":
            self.stairs["ways"] += 1
            self.incline_values[tags.get("incline", "(absent)")] += 1
            self.stairs["all_vertices_inside"] += int(all_inside)
            for key in ("step_count", "incline", "handrail", "width", "surface", "ramp", "wheelchair"):
                self.stairs[key] += int(present(tags, key))

    def relation(self, rel):
        # Report separately. Adding relations to ways can double count buildings.
        if present(rel.tags, "building") and rel.tags["building"] != "no":
            if any(m.type == "w" and m.ref in self.inside_way_ids for m in rel.members):
                self.building_relation_ids.add(rel.id)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("extract", type=Path)
    args = parser.parse_args()
    path = str(args.extract)
    digest = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1024 * 1024), b""):
            digest.update(block)
    with osmium.io.Reader(path) as reader:
        hdr = reader.header()
        source = {key: hdr.get(key) for key in ("osmosis_replication_timestamp",
                 "osmosis_replication_sequence_number", "osmosis_replication_base_url", "generator")}
    nodes = PilotNodes()
    nodes.apply_file(path)
    ways = PilotWays(nodes)
    ways.apply_file(path)
    print(json.dumps({
        "source": source,
        "sha256": digest.hexdigest(),
        "attribution": "© OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright",
        "bbox_WGS84_west_south_east_north": BBOX,
        "method": "Nodes inside inclusive bounds. Ways counted once if any referenced node is inside. Exclude building=no, entrance=no. Count nonempty tags. Relations separate. No deduplication across ways.",
        "building_ways": ways.buildings,
        "building_types": ways.building_types,
        "building_relations_with_matching_member_way": len(ways.building_relation_ids),
        "step_ways": ways.stairs,
        "step_way_incline_values": ways.incline_values,
        "entrance_nodes": len(nodes.entrances),
        "entrance_types": nodes.entrance_types,
        "entrance_nodes_on_counted_building_ways": len(ways.entrances_on_ways),
        "elevator_nodes": len(nodes.elevators),
        "highway_types_all_ways": ways.highways,
    }, indent=2, sort_keys=True, ensure_ascii=False))


if __name__ == "__main__":
    main()
