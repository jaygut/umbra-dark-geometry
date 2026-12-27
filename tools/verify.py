"""Verify the released reader and recalculate displayed results from its inputs.

Run python3 -B tools/verify.py from a clean checkout. Requires Python 3.10+.
This checks the frozen observations. It runs no search or prediction service.
"""
# SPDX-License-Identifier: MIT
from __future__ import annotations

import hashlib
import json
import math
import re
import runpy
import statistics
from collections import Counter
from html.parser import HTMLParser
from itertools import combinations
from pathlib import Path

# Use the sibling module even when Python omits the script directory (-I).
_builder = runpy.run_path(str(Path(__file__).resolve().with_name("build.py")))
ROOT, DEST, assemble = (_builder[name] for name in ("ROOT", "DEST", "assemble"))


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
        self.section_depth = self.chapters = self.nested_scenes = 0
        self.in_link = False
        self.link_text = ""
        self.trace = {}
        self.sliders = set()
        self.in_paper = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "section":
            if "data-label" in a:
                if self.section_depth:
                    self.nested_scenes += 1
                else:
                    self.chapters += 1
            self.section_depth += 1
        if "id" in a:
            check(a["id"] not in self.ids, f"duplicate ID {a['id']}")
            self.ids.add(a["id"])
        if tag == "a":
            check(not self.in_link, "nested link")
            self.in_link, self.link_text = True, a.get("aria-label", "")
        if tag == "input" and a.get("type") == "range":
            self.sliders.add(a["id"])
        if tag == "circle" and "data-seq8" in a:
            k = int(a["data-seq8"])
            check(k not in self.trace, f"repeated position {k}")
            self.trace[k] = float(a["cx"]), float(a["cy"])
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

    def handle_data(self, value):
        if self.in_link:
            self.link_text += value

    def handle_endtag(self, tag):
        if tag == "section":
            self.section_depth -= 1
            check(self.section_depth >= 0, "unbalanced section")
        if tag == "a":
            check(self.in_link and self.link_text.strip(), "empty or unbalanced link")
            self.in_link = False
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
    check(not parser.in_link, "unclosed hyperlink")
    check(markup.index('id="principles"') < markup.index('id="boundary8"') < markup.index('id="example"'),
          "concept, first record and separate worked example")
    check_trace(parser.trace)
    check(parser.sliders == {"lamp", "chainPosition8", "offsetIV", "fold", "gLine",
                             "transform", "angle", "slotIdx"}, "range controls")
    scenes = {"hidden-confidence", "annotation", "abundance", "convergence", "review", "localMethods",
              "setMethods", "overlapMethods", "repeated", "atlas", "decision", "exception"}
    check(scenes <= parser.ids, "linked evidence views")
    check((parser.chapters, parser.nested_scenes, parser.section_depth) == (24, 7, 0), "journey chapter inventory")
    check({"campaign", "geometry9", "effort9", "value9", "account9", "countsource9", "library9"} <= parser.ids,
          "campaign, recount and decision destinations")
    check("noindex" not in markup.lower() and "Umbra 9.0.0 ·" in markup and
          "Umbra · Dark Geometry IX" in markup and "Umbra 8.0.0 ·" not in markup, "release labels")
    check(markup.count("10.17632/jn4sfsrz8x.2") >= 1 and "https://creativecommons.org/licenses/by/4.0/" in markup,
          "campaign attribution")
    check(all(text in markup for text in ("18,416", "8,916", "9,500", "13,875", "132 of the 147")),
          "campaign and recount captions")
    check(not parser.resources and "connect-src 'none'" in parser.policy, "external dependency or missing policy")
    check(markup.count('<h2 id="creditTitle">Research collaborators</h2>') == 1 and
          markup.count('class="byline"') == 1 and "Graph of Life" not in markup and
          "Jay Gutiérrez, PhD" in markup and "Javier Correa Álvarez, PhD" in markup, "credit scope")
    check(markup.count("MIT License") >= 2 and "SIL OPEN FONT LICENSE" in markup, "notices")
    print(f"PASS  Reader, {len(hashes)} inputs, {parser.figures} paper figures, {len(parser.targets)} internal targets")


def check_trace(trace):
    """Reproject the archived alpha carbons. No site is assigned to the opening protein."""
    model = read("panels")["models"]["MGYP100474093242"]
    coords = model["ca"]
    check(len(coords) == len(model["seq"]) == len(trace) == 226, "opening chain")
    check([i for i, s in enumerate(model["seq"], 1) if s == "X"] == [76, 160, 190], "unknown identities")
    ca, sa, cb, sb = math.cos(.48), math.sin(.48), math.cos(.54), math.sin(.54)
    xy = [(ca*x + sa*y, cb*sa*x - cb*ca*y + sb*z) for x, y, z in coords]
    x, y = zip(*xy)
    scale = min(508/(max(x) - min(x)), 193/(max(y) - min(y)))
    ox, oy = 278 - scale*(min(x) + max(x))/2, 118 - scale*(min(y) + max(y))/2
    for i, (u, v) in enumerate(xy, 1):
        check(math.dist(trace[i], (ox + scale*u, oy + scale*v)) <= .00708, f"projected position {i}")
    print("PASS  Sequence and projected coordinates at 226 positions, including three unknown identities")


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
    check("MGYP10047409324" not in matched, "opening model has no accepted match")
    interval_counts(nominated, case)
    distinct_evidence(nominated)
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


def distinct_evidence(nominated):
    """Recompute the sensitivity table independently of the interactive renderer.

    Use stored values before rounding. Within one protein, exactly the same
    set of chain and position pairs defines a group. Atom identity is checked
    separately from that position key.
    """
    scores = read("local-confidence")
    lower = min(q for _, q in read("confidence")["R"])
    chain = {r["id"]: r["q"] for r, _ in nominated}
    eligible = {p for p, q in chain.items() if q < lower}
    all_ids = set(chain)
    rows = {}
    overlap = set()
    for record, best in nominated:
        key = record["id"]
        export = scores[key]
        if (best is not None and best <= .001 and export["second"] and chain[key] >= lower):
            overlap.add(key)
        for call, entry, count, atoms, template in record["calls"]:
            positions = frozenset((label.split("_")[1], int(label.split("_")[2]))
                                  for label, name, *xyz in atoms)
            values = export["scores"][str(call)]
            names = frozenset((label, name, *xyz, val) for (label, name, *xyz), val in zip(atoms, values))
            check(len(positions) == len(values) == len(atoms) == len(names), "complete atom map")
            check((key, call) not in rows, "unique match per protein and site")
            rows[key, call] = (min(values), positions, names, entry, template)

    def summarize(pool, guide):
        base = {key: row for key, row in rows.items() if key[0] in pool}
        include = {key: row for key, row in base.items() if row[0] >= guide}
        sets = {(p, row[1]) for (p, i), row in include.items()}
        any_ids = {p for p, i in include}
        every_ids = pool - {p for p, i in base.keys() - include.keys()}
        return (len(include), len(sets), len(any_ids), len(every_ids)), include

    guides = [0, 70, 80, 90]
    for pool, expected in [
            (eligible, [(164, 69, 48, 48), (80, 31, 24, 21), (33, 12, 7, 6), (18, 4, 2, 1)]),
            (all_ids, [(237, 90, 57, 57), (150, 49, 32, 27), (79, 25, 13, 9), (19, 5, 3, 1)])]:
        check([summarize(pool, g)[0] for g in guides] == expected, "guide sensitivity")
        print(f"PASS  {len(pool)} proteins · matches, sets, any, every at no guide / 70 / 80 / 90 · {expected}")

    # Recompute the three panels independently from the archived display rows.
    # The unique atom map above ensures no repeated atom was discarded within a match.
    freq = Counter(p for p, _ in rows)
    ordered = sorted(all_ids, key=lambda p: (-freq[p], p))
    check(freq[ordered[7]] > freq[ordered[8]], "unambiguous top eight")
    top = set(ordered[:8])
    counts = read("coverage")["repeats"]
    for label, pool, expected in [
            ("double_absence", all_ids, [57, 237, 90, 147]),
            ("concentrated", top, [8, 162, 30, 132]),
            ("remaining", all_ids - top, [49, 75, 60, 15])]:
        unique = len({(p, fields[2]) for (p, _), fields in rows.items() if p in pool})
        total = sum(freq[p] for p in pool)
        check([len(pool), total, unique, total - unique] == counts[label] == expected,
              "distinct recorded atom observations for " + label)
    print("PASS  237 matches, 90 distinct observations, 132 of 147 repeats on eight proteins")

    first, second = "MGYP1000218198", "MGYP10075410234"
    _, high = summarize(eligible, 90)
    _, wider = summarize(all_ids, 90)
    check(set(high) == {(first, i) for i in range(211, 227)} | {(second, 668), (second, 669)},
          "the 18 matches in the lower-mean group")
    check(wider.keys() - high.keys() == {("MGYP10045545159", 567)}, "one additional match in all 57")
    check({p for p, i in high}.isdisjoint(overlap) and overlap == {"MGYP10002674385", "MGYP10045545159"},
          "disjoint pairs by construction")
    check(sum(len(row[2]) for row in high.values()) == 56, "selected atom rows at 90")
    check(len({(p, atom) for (p, i), row in high.items() for atom in row[2]}) == 8, "distinct named atoms at 90")
    trio = [high[first, i] for i in range(211, 226)]
    check(len({row[2] for row in trio}) == 1 and len({row[4] for row in trio}) == 15 and
          len({row[3] for row in trio}) == 12, "template reuse and common predicted coordinates")
    check(trio[0][2] < high[first, 226][2] and high[second, 669][2] < high[second, 668][2],
          "the two nested sets on each protein")
    atoms = {(label, atom): xyz for label, atom, *xyz, score in trio[0][2]}
    left = atoms["HIS_A_357", "CG"]
    top = atoms["GLU_A_358", "OE1"]
    right = atoms["HIS_A_361", "CG"]
    edges = (math.dist(left, top), math.dist(top, right), math.dist(left, right))
    check([round(d, 4) for d in edges] == [4.4004, 5.8321, 5.9464], "worked triangle, angstroms")
    verify_illustrations(edges)
    print("PASS  15 templates, 12 entries, one triangle. The two pairs are disjoint by chain criteria.")


def verify_illustrations(edges):
    """Compare each drawn triangle to its own 1 Å bar and the unrounded coordinates."""
    html = DEST.read_text(encoding="utf-8")
    for fragment in ("example", "fixedReview8"):
        svg = html.split(f'id="{fragment}"', 1)[-1].split("<svg", 1)[-1].split("</svg>", 1)[0]
        check(svg.count('r="3.5"') == 15, f"template markers in {fragment}")
        side = re.search(r'<path d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) ?Z"', svg)
        ruler = re.search(r'<path d="M[\d.]+ [\d.]+h([\d.]+)"', svg)
        check(side and ruler and ">1 Å</text>" in svg, f"triangle and scale in {fragment}")
        numbers = list(map(float, side.groups()))
        a, b, c = zip(numbers[::2], numbers[1::2])
        measured = (math.dist(x, y) / float(ruler[1]) for x, y in [(a, b), (b, c), (a, c)])
        # Node and bar locations are rounded to 0.001 of an SVG coordinate.
        check(max(abs(d - target) for d, target in zip(measured, edges)) < .0001,
              f"drawn distances in {fragment}")
    print("PASS  Opening example and review drawings match the same three distances and scale bars")



def interval_counts(nominated, case):
    """Separate the measurement, residue set and protein as units of analysis."""
    scores = read("local-confidence")
    landmark = min(v for _, v in read("confidence")["R"])
    check({row["id"] for row, _ in nominated} == set(scores), "matched score coverage")
    minima, distinct, shared, calls = {}, {}, {}, {}
    observations, positions, atom_rows, worked = {}, set(), 0, []
    support = []
    for record, e in nominated:
        key = record["id"]
        table = scores[key]
        chain_length = table["length"]
        sites = record["calls"]
        indices = {str(site[0]) for site in sites}
        check(len(indices) == len(sites) and indices == set(table["scores"]), f"site indices for {key}")
        check(len({site[4] for site in sites}) == len(sites), f"template identities for {key}")
        check(set(table["second"]) == {str(site[0]) for site in sites if site[2] == 2}, f"detectors for {key}")
        calls[key] = len(sites)
        minima[key] = []
        for site, entry, detectors, atoms, template in sites:
            values = table["scores"][str(site)]
            check(len(values) == len(atoms) > 0, f"atom count {key} {site}")
            points = []
            for (label, name, *xyz), value in zip(atoms, values):
                amino, chain, number = label.split("_")
                residue = (chain, int(number))
                check(0 < residue[1] <= chain_length and 0 <= value <= 100, "position and score ranges")
                check(residue not in points, f"duplicate position {key} {site}")
                points.append(residue)
                atom = (key, *residue, name)
                obs = (amino, tuple(xyz), value)
                check(observations.setdefault(atom, obs) == obs, "reused atom identity, coordinates and score")
                atom_rows += 1
            positions.add((key, tuple(sorted(points))))
            minima[key].append(min(values))
            if detectors == 2:
                other, n = table["second"][str(site)]
                check(2 <= n <= len(atoms), "number of shared residues")
                support.append((key, site, entry, int(other[1:]), n))
            if key == "MGYP1000218198" and 211 <= site <= 225:
                worked.append((entry, tuple(sorted((a, b, c) for (a, b, *_), c in zip(atoms, values)))))
        shared[key] = (e is not None and e <= .001, bool(table["second"]), record["q"] >= landmark)
        if record["q"] < landmark:
            distinct[key] = minima[key]

    check((len(distinct), atom_rows, len(observations)) == (48, 814, 243), "atom denominators")
    focus = scores[case["id"]]["scores"]["928"]
    check(sorted(focus) == sorted(case["tri"][0]["sg"]), "sulfur confidence")
    threshold_table = [[sum(f(v) >= t for v in distinct.values()) for f in (max, min)] for t in (70, 80, 90)]
    check(threshold_table == [[24, 21], [7, 6], [2, 1]], "any versus every match")
    check(sum(len(v) == 1 for v in distinct.values()) == 30, "single matches below the minimum")
    check((sum(calls.values()), len(positions), len(calls)) == (237, 90, 57), "units of evidence")
    ordered = sorted(calls, key=calls.get, reverse=True)
    top = ordered[:8]
    check(calls[top[-1]] > calls[ordered[8]], "unambiguous eighth place")
    check(sum(calls[k] for k in top) == 162 and round(100 * 162 / 237, 1) == 68.4, "concentration")
    changes = {k for k, v in distinct.items() if min(v) < 70 <= max(v)}
    check(len(changes) == 3 and changes.issubset(top), "sensitivity to multiple matches")
    check(len(worked) == 15 and len({entry for entry, _ in worked}) == 12, "worked example")
    check(len({points for _, points in worked}) == 1, "identical three atoms in the worked example")
    check([(tag, name) for tag, name, score in worked[0][1]] ==
          [("GLU_A_358", "OE1"), ("HIS_A_357", "CG"), ("HIS_A_361", "CG")], "atom choices")
    check(sum(x >= 70 for x in minima["MGYP1000218198"]) == 24, "worked example scores")
    check(len(support) == 5 and len({row[0] for row in support}) == 3, "local overlap")
    check(sorted(x[1:] for x in support if x[2] != x[3]) ==
          [(509, 384, 192, 2), (510, 384, 192, 2)], "different reference annotations")
    counts = Counter(4 * a + 2 * b + c for a, b, c in shared.values())
    check([counts[i] for i in range(8)] == [41, 6, 1, 0, 6, 1, 0, 2], "exclusive combinations")
    check([sum(col) for col in zip(*shared.values())] == [9, 3, 9], "overlapping totals")
    print("PASS  814 selected atom rows, 243 unique named atoms, any/every counts 24/21, 7/6, 2/1")
    print("PASS  237 matches, 90 position sets on 57 proteins, 162 matches from eight proteins")
    print("PASS  All eight combinations, 9 alignment, 3 local, 9 chain, 2 shared by all three")


def annotations(panels):
    """Compare the recorded triangle with the annotated positions, without changing ranks."""
    data = read("control-annotations")
    sites, annotations = panels["sites"], data["annotation"]
    check(set(sites) == set(annotations), "control annotation coverage")
    full = [k for k in sites if len(annotations[k]) == 3]
    check(len(full) == 24 and {k for k in full if sorted(sites[k]["pos"]) != annotations[k]} == {"Q9D6X6"},
          "one position disagreement in 24 annotated triples")
    check({k for k in sites if len(annotations[k]) == 2} == {"P39790", "P76176", "Q6IE06"},
          "three partial annotations")
    hits = read("comparisons")["hits"]
    check(data["panel"]["atlas"] == [27, 0] and {k for k in sites if hits[k]["pfam"] != "Trypsin"} == {"Q03424"},
          "source family counts versus later top profile")
    check({k for k in sites if sites[k]["entry"] != 387} == {"Q6IE06"}, "template subset")
    site = sites["Q9D6X6"]
    alternate = data["otherAsp"]
    check(site["pos"] == [174, 245, 315] and annotations["Q9D6X6"] == [174, 239, 315], "position check")
    check(alternate["atom"] == "OD1" and alternate["position"] == 239, "alternate landmark")
    h, d, _ = site["xyz"][0]
    check(round(math.dist(h[:3], d[:3]), 4) == 3.8177, "detector ruler")
    check(round(math.dist(h[:3], alternate["xyz"]), 4) == 14.9231, "annotation ruler")
    print("PASS  27 atlas records, Q9D6X6 His174 to Asp245 and Asp239 at 3.8177 and 14.9231 Å")



def atlas(panels):
    s = panels["sites"]
    common = panels["common"]
    check(panels["control"][0] == 104 and len(panels["folded"]) == 49, "control denominators")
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


def campaign():
    """Check published coverage arithmetic from aggregate counts, without imputing outcomes."""
    d = read("coverage")
    check(set(d) == {"initial", "first", "amine", "maxAmine", "carbonyl", "repeats"}, "coverage fields")
    check((d["initial"], d["first"], d["carbonyl"], d["maxAmine"]) == (175, 54, 95, 90), "panel sizes")
    hist = d["amine"]
    check(all(0 < n <= d["maxAmine"] and count > 0 for n, count in hist) and
          len(dict(hist)) == len(hist), "amine coverage frequencies")
    later = sum(count for _, count in hist)
    amine = sum(n * count for n, count in hist)
    carbonyl = later * d["carbonyl"]
    check(d["initial"] * d["first"] == 9450 and later == 100, "initial and follow-up cohorts")
    check((amine, carbonyl, amine + carbonyl) == (8916, 9500, 18416), "follow-up records")
    check(later * d["maxAmine"] - amine == 84, "gaps inside the follow-up cohort")
    check((d["initial"] - later) * (d["maxAmine"] + d["carbonyl"]) == 13875,
          "unreported combinations outside the follow-up cohort")
    print("PASS  Campaign totals and missing records from aggregate counts. No success rate inferred.")


if __name__ == "__main__":
    reader()
    campaign()
    panels = read("panels")
    pilot(panels, confidence(panels))
    atlas(panels)
    annotations(panels)
    print("All checks passed. This verifies the released measurements. Biological validation remains open.")
