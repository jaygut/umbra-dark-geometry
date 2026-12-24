"""Verify the released reader and recalculate displayed results from its inputs.

Run python3 -B tools/verify.py from a clean checkout. Requires Python 3.10+.
This checks the frozen observations. It runs no search or prediction service.
"""
# SPDX-License-Identifier: MIT
from __future__ import annotations

import hashlib
import json
import math
import statistics
from html.parser import HTMLParser
from itertools import combinations

from build import ROOT, DEST, assemble


def check(ok: bool, detail: str) -> None:
    if not ok:
        raise SystemExit(f"FAIL  {detail}")


def read(name: str):
    return json.loads((ROOT / "materials" / "data" / (name + ".json")).read_bytes())


class Reader(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.targets = set(), set()
        self.resources, self.policy = [], ""
        self.figures = 0
        self.in_paper = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            check(a["id"] not in self.ids, f"duplicate ID {a['id']}")
            self.ids.add(a["id"])
        if tag == "a" and a.get("href", "").startswith("#"):
            self.targets.add(a["href"][1:])
        if tag == "meta" and a.get("http-equiv") == "Content-Security-Policy":
            self.policy = a["content"]
        if tag == "article" and a.get("id") == "paper":
            self.in_paper = True
        if self.in_paper and tag == "figure":
            self.figures += 1
        if tag in ("iframe", "object", "link", "embed") or ("src" in a and not a["src"].startswith("data:")):
            self.resources.append(tag)

    def handle_endtag(self, tag):
        if tag == "article":
            self.in_paper = False


def reader():
    data, hashes = assemble()
    release = json.loads((ROOT / "release.json").read_bytes())
    check(hashes == release["sha256_by_input"], "input digests")
    check(DEST.read_bytes() == data, "byte-for-byte rebuild")
    check(len(data) == release["bytes"] and hashlib.sha256(data).hexdigest() == release["sha256"], "reader digest")
    markup = data.decode("utf-8")
    parser = Reader()
    parser.feed(markup)
    check(parser.targets <= parser.ids, f"missing anchors {parser.targets - parser.ids}")
    check(parser.figures == 5, "paper figure count")
    check(not parser.resources and "connect-src 'none'" in parser.policy, "external dependency or missing policy")
    check(markup.count("Founder and Principal Scientist, ") == 1 and markup.count('<h2 id="creditTitle">Research collaborators</h2>') == 1, "credit scope")
    check(markup.count("MIT License") >= 2 and "SIL OPEN FONT LICENSE" in markup, "notices")
    print(f"PASS  Reader, {len(hashes)} inputs, {parser.figures} paper figures, {len(parser.targets)} internal targets")


def confidence(panels):
    g = read("confidence")
    ref, env = dict(g["R"]), dict(g["E"])
    queue = panels["queue"]
    check(len(queue) == len({r[0] for r in queue}) == 5046, "unique queue")
    check(len(env) == 4992 and len(ref) == 49 and min(ref.values()) == 7167, "confidence cohorts")
    check({k: round(v[1] * 10000) for k, v in panels["folded"].items()} == ref, "separate reference scores")
    check({k: round(q * 10000) for k, n, d, cell, q, ok in queue if k.startswith("MGYP")} == env, "environmental ID join")
    check(len(g["first"]) == len(env) and len(g["epochs"]) == 5, "checkpoint metadata")
    for i, stamp in enumerate(g["epochs"]):
        ids = {k for k, *_ in queue[:stamp["n"]] if k in env}
        check(ids == {k for (k, v), j in zip(g["E"], g["first"]) if j <= i}, "checkpoint by queue ID")
        vals = [env[k] for k in ids]
        check(len(vals) == stamp["size"] == stamp["n"] - stamp["excluded"], "checkpoint denominators")
        check(sum(q < 7167 for q in vals) == stamp["below"], "strict reference minimum")
        check(sum(q < 7000 for q in vals) == stamp["guide"], "strict guide")
        check([vals.count(n) for n in (7000, 7167, 7447)] == stamp["ties"], "ties")
        check(math.isclose(statistics.median(vals) / 10000, float(stamp["median"])), "median")
    check(sum(v < 7167 for v in env.values()) == 3200 and statistics.median(ref.values()) == 8332, "completed snapshot")
    check(env["MGYP10047409324"] == 7447, "opening record")
    print("PASS  Five overlapping checkpoints, 3,200 of 4,992 below 0.7167, 49 references")
    return env


def pilot(panels, env):
    records, case = read("matches"), read("nomination")
    check(len(records) == len(case["evals"]) == len({r["id"] for r in records}) == 229, "matched proteins")
    paired = list(zip(records, case["evals"]))
    matched = dict()
    counts = [0, 0, 0, 0]
    for r, e in paired:
        key, calls = r["id"], r["calls"]
        matched[key] = r["q"]
        check(panels["queue"][r["slot"] - 1][0] == key and r["q"] == env[key], f"join {key}")
        check(bool(r["g"]) == (e is not None), f"missing alignment status {key}")
        sets = {frozenset(a[0] for a in c[3]) for c in calls}
        check(len(sets) == r["sets"], f"residue sets {key}")
        counts[0] += len(calls)
        counts[1] += len(sets)
        for _, _, detectors, atoms, _ in calls:
            counts[2] += detectors == 2
            for a, b in combinations(atoms, 2):
                length = math.dist(a[2:], b[2:])
                check(math.isfinite(length) and length > 0, f"invalid separation {key}")
                counts[3] += 1
    check(counts == [858, 389, 159, 4095], f"site totals {counts}")
    nominated = [(r, e) for r, e in paired if not r["u"] and not r["p"]]
    scores = {r["id"]: r["q"] for r, e in nominated}
    check(len(scores) == 57 and sum(q < 7167 for q in scores.values()) == 48, "nominated scores")
    check(case["id"] == "MGYP100071022" and env[case["id"]] == 4495, "case identity")
    check([r["id"] for r, e in nominated if e is None] == [case["id"]], "sole unmatched nomination")
    for cohort, rank in zip((env, matched, scores), (798, 11, 10)):
        check(list(cohort.values()).count(4495) == 1 and 1 + sum(q < 4495 for q in cohort.values()) == rank, "rank")

    def sensitivity(rows):
        return [sum(e is not None and e <= limit for _, e in rows) for limit in (math.inf, .01, .001, .00001)]

    check(sensitivity(paired) == [227, 113, 96, 71], "all structural returns")
    check(sensitivity(nominated) == [56, 10, 9, 5], "nomination sensitivity")
    check(sensitivity([(r, e) for r, e in nominated if r["q"] < 4495]) == [9, 1, 0, 0], "scores below the case")
    print("PASS  229 proteins, 858 calls, 389 residue sets, 4,095 finite distances")
    print("PASS  MGYP100071022 ranks 798/4,992, 11/229, 10/57. Foldseek counts 56, 10, 9, 5")
    trios = case["tri"]
    calls = {(v["id"], c[0]): c for v in records for c in v["calls"]}
    focal = calls[case["id"], 928]
    check(focal[1:3] == [881, 1] and len(case["ca"]) == 270, "case template and model size")
    check({i for i, c in calls.items() if c[4] == focal[4]} == {(v["id"], v["site"]) for v in trios}, "same template")
    for trio in trios:
        c = calls[trio["id"], trio["site"]]
        xyz = {name: point for name, atom, *point in c[3] if atom == "SG"}
        points = [xyz[f"CYS_A_{pos}"] for pos in trio["pos"]]
        check(points == trio["xyz"] and env[trio["id"]] == trio["score"], "cysteine join")
        lengths = [math.dist(a, b) for a, b in combinations(points, 2)]
        check(math.dist(lengths, trio["lengths"]) < 1e-10, "same-template lengths")
    check([round(x, 4) for x in trios[0]["lengths"]] == [3.0684, 3.3348, 3.5848], "sulfur distances")
    check([round(x, 2) for x in trios[0]["sg"]] == [46.30, 44.91, 43.69], "atom scores")
    print("PASS  Three cysteine triangles reconciled with the displayed site coordinates")


def atlas(panels):
    s = panels["sites"]
    common = panels["common"]
    check(panels["control"][0] == 104 and len(panels["folded"]) == 49, "positive-control denominators")
    check(sum(bool(v[2]) for v in panels["folded"].values()) == 35, "site recovery")
    check(sum(v[2] for v in panels["folded"].values()) == 94, "control calls")
    check(len(s) == 27 and set(s) - set(common) == {"C1IBY0"} and len(common) == 26, "matched controls")
    vectors = {}
    for key, site in s.items():
        for run, coords in enumerate(site["xyz"]):
            if coords is None:
                check((key, run) == ("C1IBY0", 2), "unexpected missing coordinates")
                continue
            v = [math.dist(a[:3], b[:3]) for a, b in combinations(coords, 2)]
            check(math.dist(v, site["v"][run]) < 1e-10, f"site vector {key}")
            vectors[key, run] = v
    check(len(vectors) == 80, "complete control vectors")

    def ranks(ids, run=0, axes=(0, 1, 2)):
        def vector(k):
            return [vectors[k, run][j] for j in axes]
        return {k: sorted((math.dist(vector(k), vector(p)) / math.sqrt(len(axes)), p)
                          for p in ids if k != p) for k in ids}

    def nearest(order):
        return {k: items[0][1] for k, items in order.items()}

    full = nearest(ranks(s))
    changes = [sum(full[k] != v for k, v in nearest(ranks(s, axes=a)).items())
               for a in ((0, 1), (0, 2), (1, 2))]
    check(changes == [15, 12, 8], "projection counterfactuals")
    orders = [ranks(common, run) for run in range(3)]
    first = [nearest(r) for r in orders]
    check({k for k in common if first[0][k] != full[k]} == {"C1JE15", "P15638"}, "eligibility effects")
    retention = [sum(first[0][k] == r[k] for k in common) for r in first[1:]]
    retention.append(sum(len({r[k] for r in first}) == 1 for k in common))
    check(retention == [16, 11, 8], "nearest retention")

    def top_three(run, k):
        return {p for _, p in orders[run][k][:3]}

    overlap = [sum(len(top_three(0, k) & top_three(run, k)) for k in common) for run in (1, 2)]
    check(overlap == [51, 53], "top-three overlap")
    print("PASS  80 control vectors, 351 reference pairs, 325 matched per run, 16/11/8 retention")

    models = read("backbone")["raw"]
    for start, expected in [(0, (3.1008, 2.8742)), (115, (.0504, .0595))]:
        for run, value in enumerate(expected, 1):
            diffs = ((math.dist(models[run][i], models[run][j]) -
                      math.dist(models[0][i], models[0][j])) ** 2
                     for i, j in combinations(range(start, 297), 2))
            rms = math.sqrt(math.fsum(diffs) / math.comb(297 - start, 2))
            check(round(rms, 4) == value, f"backbone run {run} start {start}")
    print("PASS  Backbone RMS changes across 43,956 full-chain and 16,471 within-span pairs")


if __name__ == "__main__":
    reader()
    panels = read("panels")
    pilot(panels, confidence(panels))
    atlas(panels)
    print("All checks passed. These are consistency checks on released data, not biological validation.")
