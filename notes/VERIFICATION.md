# Verification record · public edition 7.0.0

**Reader** · [docs/index.html](../docs/index.html) · 12,976,589 bytes · 25 December 2026

```text
SHA-256  5f55707780b54c8eb35d5a2e4c040bdd428c569012ac2eb98d3472e0a7d06f50
```

## What a reader can reproduce

Run both commands at the repository root with Python 3.10 or later.

```sh
python3 -B tools/build.py --check
python3 -B tools/verify.py
```

The assembly check renders 75 inputs and compares the bytes with the published reader. The verifier checks the input fingerprints in [release.json](../release.json), examines internal destinations, counts the five manuscript figures and recalculates results from the display inputs. The [evidence notes](EVIDENCE.md) define the comparisons.

| Calculation | Expected outcome |
| --- | --- |
| Queue membership | 5,046 distinct IDs, 4,992 environmental, 54 reused controls |
| Strictly below 0.7167 | 3,200 of 4,992, excluding two ties |
| Environmental site inventory | 858 matches, 389 position sets on 229 proteins |
| Nomination | 57 with no reported hit in either completed sequence search |
| Return strength among the 57 | 56 returned, 10 at E ≤0.01, 9 at E ≤0.001, 5 at E ≤0.00001 |
| MGYP100071022 | 0.4495, ascending rank 798 of 4,992, 11 of 229 and 10 of 57 |
| Atom score inventory | 814 selected-atom rows, 243 distinct named atoms |
| At least one versus every match among 48 | 24 versus 21 at 70, 7 versus 6 at 80, 2 versus 1 at 90 |
| Repetition among 57 | 237 matches, 90 sets, 162 matches on eight proteins |
| Alignment, local overlap and chain guide | 9, 3 and 9 of 57 respectively. All eight combinations sum to 57. Two meet all three. |
| Q9D6X6 His174 CG to two alternative OD1 landmarks | Asp245 at 3.8177 Å, Asp239 at 14.9231 Å |
| Control atlas | 80 complete three-length vectors across three predictions |
| Recomputing from two lengths | 15, 12 or 8 changed neighbors out of 27 in XY, XZ or YZ respectively |
| Keeping all sides in the original matched group | 16 of 26 retain their nearest neighbor in the earlier run, 11 in the pilot repeat, 8 in all three |
| P00776 backbone | 43,956 unordered full-chain pairs and 16,471 within the annotated span |

## Browser and print checks on these bytes

These checks ran during preparation. They are separate from the two public Python commands.

- Chromium 161 and WebKit 26.4 exercised the file locally with nonlocal requests blocked. Tests covered widths of 360, 390, 820, 1,280 and 1,440 CSS pixels, touch simulation, keyboard input, reduced motion, enlarged text and Chromium without WebGL. The final offline sessions requested only the document.
- We opened 140 direct fragments independently in each engine, including previous figure anchors. In an initial long batch one WebKit navigation to the manuscript exceeded 15 seconds. Six fresh WebKit launches loaded it within 1.1 seconds each. The complete checks were repeated with fresh browser processes between batches, retaining the original timeout. Timings describe this test environment.
- The atlas audit exercised 368 actions across four sessions. It tested all 101 slider positions, 729 matrix buttons, 26 rank rows and 107 family or shift selections in the detailed pass. Pair checks covered 27 focus accessions and 702 ordered pairs per session. Separate tests checked projection, missing coordinates, label selection and camera state.
- In both engines the environmental inspector showed all 858 matches and 4,095 corresponding pair distances. Ten case-study sessions exercised the alignment limits, linked case views, confidence rank and industrial objective switch.
- The three linked scenes passed 92 actions in each of 11 sessions. A desktop Chromium and a narrow WebKit session each walked all 237 nomination matches and checked 814 displayed scores to two decimal places. The tests also covered switching to an ineligible protein, selecting a different match, returning from the full confidence plot, retaining the 3D view and changing routes.
- Ten sessions saved the manuscript, sample review and single-match note. Both engines also generated the text of each of the 237 possible match notes. The exported sample matched the same selection in the interactive views.
- The print proofs were Journey (31 pages), Decision (22) and Methods (17). The manuscript had five main figures on screen, in the text export and in print. Each print route ended with a single credit in the approved order. All included the bibliography and notices.
- Release checks covered 22 inline vector graphics, six decoded surface meshes, embedded images and fonts, 40 bibliography destinations, external-link scope and print objects. Publisher access varied. The 15 DOI destinations were cross-checked against bibliographic registries. An identifier match cannot guarantee continuing access to a publisher page.

## Archive checks outside this repository

The pilot was read on 24 December 2026 at 08:12:20 UTC−5. We compared the existing records again on 25 December. All 18 primary file fingerprints and 12 further search and input fingerprints agreed. This edition adds exploratory comparisons of the same pilot. It includes no new model predictions or searches.

We reconciled 266 submitted queries, comprising 229 environmental proteins and 37 reused controls. The comparison used 101,369 Foldseek rows and 23,572 MMseqs2 rows. We kept the first returned row among ties for the smallest E-value. Ten Foldseek and three MMseqs2 queries tied, including three nominations in Foldseek. We checked Pfam-A status separately. The submitted and archived coordinate files for the single nomination without an alignment were byte-identical.

All 814 selected atoms across the 57 nominations mapped to named atoms in the archived models. All scores agreed with the stored coordinate field. The largest 3D displacement between stored coordinates for the same atom was below 0.000002 Å. The 4,627 pilot distances including reused controls and the 541 separate control distances agreed with stored four-decimal measurements within 0.00005 Å. The environmental and nominated subsets of these checks overlap.

The control annotation audit distinguishes the family label used at entry, the later top profile, the site template and availability of repeat predictions. The reader retains the detected position when an annotation differs. The source data, full models and scientific workflow remain outside the public release. The public measurements support arithmetic checks, without reproducing candidate generation or validating biology.

## Limits

Simulated browser tests do not measure human comprehension or cover all physical devices and assistive technology. There is no independent biochemical validation here. Prediction confidence cannot establish site accuracy, novelty or function. The pilot recorded 19.36 hours across eight timed stages, including 16.27 hours in the folding loop. The latter is elapsed time and gives no utilization trace. Some stages were untimed. Commercial demand, improvements in selection, review cost and return on investment remain open questions.
