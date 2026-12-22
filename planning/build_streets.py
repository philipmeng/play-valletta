"""Make the walk's OSM-derived block list. Python 3.10+, osmium==4.4.0.

From the repository root:
    python3 planning/build_streets.py malta.osm.pbf > walk/src/blocks.json

The snapshot used is listed in pilot_counts.json. Source and licence:
https://download.geofabrik.de/europe/malta.html
https://www.openstreetmap.org/copyright
Street-facing shells only. The mesh builder invents unmapped architectural details.
"""
import json
import math
import sys
import osmium

# Hand-modelled separately: gate, walls, St James, Parliament, Opera House and Castille.
SKIP = {7905228, 1238303651, 30382084, 21084402, 55064405, 5760252}


# Continue the same extract to the palace and the market. Keep the smaller
# courts as enclosed shells. Do not automatically open any adjoining district.
CENTRE = {391539979, 391539985, 391539982, 298475106, 261426833,
          339474207, 4434917, 141054685, 31232775, 1224769998,
          1224769999, 1224770000, 139518739}
# Frontages and cross streets from St Christopher to St Dominic. Retain
# the Casa and the connecting palace wing as separate original outlines.
CENTRE |= {33506558, 139435695, 261427487, 298475103, 298475107,
           298475108, 298475110, 298475117}
INFILL = {298475113, 261426836, 261426826, 261426806, 261426805,
          730429485, 540662450, 404358696, 404358697,
          261427491, 261427493, 261426821, 261427498, 261427488}


def local(p):
    u, v = (p.lon - 14.5088112) * 90280, (35.8959728 - p.lat) * 110960
    return [round(.8 * u - .6 * v, 2), round(.6 * u + .8 * v, 2)]


def simplify(ring):
    # Merge short collinear segments for even bay spacing, retaining corners.
    pts = [local(n) for n in ring][:-1]
    for _ in range(len(pts)):
        if len(pts) < 4:
            break
        for k, (x, z) in enumerate(pts):
            a, b = pts[k-1]
            c, d = pts[(k+1) % len(pts)]
            if abs((x-a)*(d-b)-(z-b)*(c-a)) < .13 * math.hypot(c-a, d-b):
                del pts[k]
                break
        else:
            break
    if sum(x*v-z*u for (x,z),(u,v) in zip(pts, pts[1:]+pts[:1])) > 0:
        pts.reverse()
    return pts


class Buildings(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.blocks = []

    def area(self, a):
        uid = a.orig_id()
        if uid in SKIP or a.tags.get("building") in (None, "no", "roof"):
            return
        for ring in a.outer_rings():
            pts = simplify(ring)
            xs, zs = zip(*pts)
            if min(xs)<45 or (min(xs)>456 and uid not in CENTRE) or min(zs)>235 or max(zs)<-168:
                continue
            levels = a.tags.get("building:levels", "")
            self.blocks.append([uid, a.tags["building"], int(levels) if levels.isdigit() else 0, pts])

    def way(self, w):
        # Neither has a building tag. The named arcade is retraced as an open
        # colonnade. The land use boundary is an estimate of the missing streetwall.
        if w.id in (404358689, 730430040) or w.id in INFILL:
            self.blocks.append([w.id, "arcade" if w.id == 404358689 else "inferred", 0, simplify(w.nodes)])


if __name__ == "__main__":
    blocks = Buildings()
    with osmium.io.Reader(sys.argv[1]) as r:
        issued = r.header().get("osmosis_replication_timestamp")
    blocks.apply_file(sys.argv[1], locations=True)
    result = {
        "source": "© OpenStreetMap contributors via Geofabrik, https://www.openstreetmap.org/copyright",
        "license": "https://opendatacommons.org/licenses/odbl/1-0/",
        "timestamp": issued,
        "fields": ["OSM source id", "building type or inferred use", "mapped levels or 0", "approximate exterior in local metres"],
        "blocks": sorted(blocks.blocks),
    }
    print(json.dumps(result, ensure_ascii=False, separators=(",", ":")))
