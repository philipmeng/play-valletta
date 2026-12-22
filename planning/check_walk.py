#!/usr/bin/env python3
"""Measure the proposed game walk and compare raw Malta grid samples at City Gate.

Pass the DTM and DSM GeoTIFFs in that order. See README.md for the exact queries.
No network access is required after acquisition. Grid values have no assumed units.
"""
import argparse
import hashlib
import json
from math import dist, floor
from pathlib import Path
from statistics import median

from PIL import Image
from pyproj import Transformer


class Grid:
    """Read only the north-up, pixel-is-area, 8-bit EPSG:32633 test exports."""

    def __init__(self, path):
        self.image = Image.open(path)
        t = self.image.tag_v2
        keys = t[34735]
        codes = {keys[i]: keys[i + 3] for i in range(4, len(keys), 4)}
        if (self.image.mode != "L" or codes.get(3072) != 32633
                or codes.get(1025) != 1 or 34264 in t or float(t[42113]) != 0):
            raise ValueError(f"Unexpected raster encoding or projection in {path}")
        i, j, _, self.x0, self.y0, _ = t[33922]
        self.dx, self.dy, _ = t[33550]
        if (i, j) != (0, 0) or self.dx <= 0 or self.dy <= 0:
            raise ValueError("Review the grid transform before sampling")
        self.info = {
            "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
            "size_px": self.image.size, "top_left_m": [self.x0, self.y0],
            "spacing_m": [self.dx, self.dy], "nodata": 0, "type": "uint8",
        }

    def sample(self, xy):
        x, y = xy
        u, v = floor((x - self.x0) / self.dx), floor((self.y0 - y) / self.dy)
        if not (2 <= u < self.image.width - 2 and 2 <= v < self.image.height - 2):
            raise ValueError(f"Probe outside sample coverage at {xy}")
        values = [self.image.getpixel((i, j)) for i in range(u - 2, u + 3)
                  for j in range(v - 2, v + 3)]
        valid = [n for n in values if n != 0]
        return median(valid) if len(valid) >= 13 else None


def stitch(segments):
    points = []
    for segment in segments:
        if points and points[-1] != segment[0]:
            raise ValueError("Disconnected route legs")
        points.extend(segment[1:] if points else segment)
    return points


def length(points):
    return sum(dist(a, b) for a, b in zip(points, points[1:]))


def at_distance(points, remaining):
    for a, b in zip(points, points[1:]):
        d = dist(a, b)
        if d > 0 and remaining <= d:
            return tuple(x + (y - x) * remaining / d for x, y in zip(a, b))
        remaining -= d
    raise ValueError("Distance exceeds route")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dtm", type=Path)
    parser.add_argument("dsm", type=Path)
    args = parser.parse_args()
    dtm, dsm = Grid(args.dtm), Grid(args.dsm)
    to_grid = Transformer.from_crs(4326, 32633, always_xy=True)
    geojson = json.loads(Path(__file__).with_name("pilot-walk.geojson").read_text())
    route, spur = [], []
    for f in geojson["features"]:
        points = [to_grid.transform(*p) for p in f["geometry"]["coordinates"]]
        prop = f["properties"]
        if round(length(points), 1) != prop["approx_plan_length_m"]:
            raise ValueError(f"Stale length for {prop['name']}")
        (spur if prop["category"] == "stair test" else route).append(points)
    route, spur = stitch(route), stitch(spur)
    if spur[0] not in route:
        raise ValueError("Detour does not start on the main walk")
    probes = []
    for offset in range(0, 51, 5):
        xy = at_distance(route, offset)
        probes.append({"along_walk_m": offset, "dtm_raw": dtm.sample(xy),
                       "dsm_raw": dsm.sample(xy)})
    print(json.dumps({
        "route_source": geojson["attribution"],
        "grid_source": "Malta Planning Authority, DTM and DSM 2018, CC BY 4.0 per catalogue. Subset and median sampling by project. See README.md.",
        "horizontal_crs": "EPSG:32633",
        "main_plan_length_m": round(length(route), 1),
        "branch_one_way_plan_length_m": round(length(spur), 1),
        "dtm": dtm.info, "dsm": dsm.info,
        "method": "Independent 5 by 5 pixel medians at the same projected locations. Raw codes only. No vertical unit or datum has been inferred.",
        "gate_probes": probes,
    }, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
