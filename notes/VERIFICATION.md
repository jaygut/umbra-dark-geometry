# Verification record · public edition 8.0.0

**Reader** · [docs/index.html](../docs/index.html) · 13,044,807 bytes · 25 December 2026

```text
SHA-256  e82386e0f6cbd4ce1335335102beef093b02d5b3a3dfe77192115ab92ed02aa2
```

## What a reader can reproduce

Run both commands at the repository root with Python 3.10 or later.

```sh
python3 -B tools/build.py --check
python3 -B tools/verify.py
```

The assembly check renders 77 inputs and compares the bytes with the published reader. The verifier checks the input fingerprints in [release.json](../release.json), examines internal destinations, counts the five manuscript figures and recalculates results from the display inputs. The [evidence notes](EVIDENCE.md) define the comparisons.

| Calculation | Expected outcome |
| --- | --- |
| Opening | MGYP10047409324, 226 positions, X at 76, 160 and 190, mean 0.7447, zero accepted matches |
| Second protein | MGYP1000218198, 25 template matches on six position sets. Matches 211–225 use the same three named atoms across 12 M-CSA entries. |
| Triangle | Predicted separations of 4.4004, 5.8321 and 5.9464 Å. The worked example and sample note drawings agree with these measurements after scaling by their respective 1 Å bars. |
| Queue membership | 5,046 distinct IDs, 4,992 environmental, 54 reused controls |
| Strictly below 0.7167 | 3,200 of 4,992, excluding two ties |
| Environmental site inventory | 858 matches, 389 position sets on 229 proteins |
| Nomination | 57 with no reported hit in either completed sequence search |
| Return strength among the 57 | 56 returned, 10 at E ≤0.01, 9 at E ≤0.001, 5 at E ≤0.00001 |
| MGYP100071022 | 0.4495, ascending rank 798 of 4,992, 11 of 229 and 10 of 57 |
| Atom score inventory | 814 selected-atom rows, 243 distinct named atoms |
| At least one versus every match among 48 | 24 versus 21 at 70, 7 versus 6 at 80, 2 versus 1 at 90 |
| Below the control minimum, no guide then 70, 80, 90 | Matches / position sets / proteins with any qualifying match are 164 / 69 / 48, 80 / 31 / 24, 33 / 12 / 7 and 18 / 4 / 2 |
| Within those 18 matches | 56 atom rows refer to eight named atoms on two proteins. Neither protein meets the three overlap conditions because of the opposite chain criteria. |
| All 57 at 90 | 19 matches / 5 sets / 3 proteins. Match 567 on MGYP10045545159 adds the one protein in common with the three-way intersection. |
| Repetition among 57 | 237 matches, 90 sets, 162 matches on eight proteins |
| Alignment, local overlap and chain guide | 9, 3 and 9 of 57 respectively. All eight combinations sum to 57. Two meet all three. |
| Q9D6X6 His174 CG to two alternative OD1 landmarks | Asp245 at 3.8177 Å, Asp239 at 14.9231 Å |
| Control atlas | 80 complete three-length vectors across three predictions |
| Recomputing from two lengths | 15, 12 or 8 changed neighbors out of 27 in XY, XZ or YZ respectively |
| Keeping all sides in the original matched group | 16 of 26 retain their nearest neighbor in the earlier run, 11 in the pilot repeat, 8 in all three |
| P00776 backbone | 43,956 unordered full-chain pairs and 16,471 within the annotated span |

## Browser and print checks on these bytes

These checks ran during release preparation. The two Python commands above reproduce the assembly and measurement checks. They do not run the browser tests or query the research archive.

| Check | Coverage |
| --- | --- |
| Offline reader | Chromium 161 and WebKit 26.4 with remote requests blocked. Local sessions requested only the document. Both engines exercised widths of 360, 390, 820, 1,280 and 1,440 CSS pixels. |
| Opening and navigation | 36 opening checks across both routes, including short screens and reduced motion. Each engine opened 161 direct fragments separately, including legacy figure destinations. The home, example, partner, evidence and Methods paths were exercised with selection changes, Back and Forward. |
| Interaction and layout | Touch emulation, keyboard, enlarged text, short landscape screens and a Chromium fallback without WebGL. The sequence projection was checked against all 226 alpha carbons. Citation checks included empty, nested and split links. |
| All eight sliders | In 80 checks across two engines and five widths, each range showed a visible track on black. Keyboard tests moved between extremes and a tap or click selected an interior value. |
| Counting unit | In 11 browser sessions, all 24 combinations of starting group, guide and unit agreed with an independent count. A pin outside the active group stayed identifiable. Tests distinguished the fixed example from a saved live selection. |
| Linked scenes | 89 actions in each of 11 sessions. Both a desktop Chromium and a narrow WebKit session inspected all 237 matches on the 57 nominations and their 814 displayed atom scores. |
| Atlas | 368 actions across four sessions. The detailed pass included 101 slider positions, 729 matrix buttons, 26 rank rows and 107 family or shift selections. Each of four separate passes exercised 27 focus accessions and 702 ordered pairs. |
| Triangle scale | 3,080 pair drawings across two engines, five widths and three prediction states, with either P00776 or Q6IE06 in focus. We checked both separate and overlaid views. Side lengths reconstructed from drawing commands and the 1 Å ruler agreed with coordinates to within 10⁻¹⁰ Å. Endpoints, labels and the pair rank were checked for clipping or splitting. The test concerns drawing accuracy only. |
| Environmental records | Both engines displayed all 858 matches and 4,095 pair distances. Ten case sessions checked the link between the single missing alignment, the confidence field and the review objective. |
| Downloads | Ten sessions saved the fixed sample, a selected review of the same match, a review of the no-return case and the manuscript. Both engines generated notes for each of the 237 matches. |
| Print and manuscript | Journey produced 36 pages, Decision 23 and Methods 19 in the Chromium proofs. All three had one ordered colophon, bibliography and notices. The working paper retained five main figures on screen, in the text export and in print. |
| Citations and PDF links | Eight keyboard sessions checked the paired evolutionary references in both directions. All 121 internal PDF links resolved, including 96 citations to pages bearing the cited code. Chromium printing and a separate WebKit print-event simulation restored all screen link addresses. |
| Embedded assets | 24 inline vector graphics, six decoded surface meshes, fonts and images. The reference audit covered 45 bibliography destinations and two collaborator links. Sixteen DOI records were checked against bibliographic registries. Some publishers restricted automated access. |

## Archive checks outside this repository

The pilot was read on 24 December 2026 at 08:12:20 UTC−5. The previous edition checked the existing records again on 25 December at 08:26 UTC−5. All 18 primary file fingerprints and 12 further search and input fingerprints agreed. For VIII we used those frozen records. We calculated the new tables from both the archived rows and the compact data released with the reader. These are post hoc comparisons on the same pilot. There was no new prediction, database search or experimental validation.

The nine display datasets are unchanged from [VII](https://github.com/jaygut/umbra-dark-geometry/releases/tag/v7.0.0). We joined by protein and site index, checked for duplicate keys and tested atom identity separately from residue-set membership. The position key includes the protein and the unordered set of chain identifiers and sequence numbers. The score guides use the inclusive minimum over each match’s selected atoms before display rounding. There were no exact atom ties at 70, 80 or 90. The chain comparison uses the strict inequality on archived four-decimal means.

We reconciled 266 submitted queries, comprising 229 environmental proteins and 37 reused controls. The comparison used 101,369 Foldseek rows and 23,572 MMseqs2 rows. We kept the first returned row among ties for the smallest E-value. Ten Foldseek and three MMseqs2 queries tied, including three nominations in Foldseek. We checked Pfam-A status separately. The submitted and archived coordinate files for the single nomination without an alignment were byte-identical.

All 814 selected atom rows across the 57 nominations mapped to named atoms in the archived models. All scores agreed with the stored coordinate field. The largest 3D displacement between stored coordinates for the same atom was below 0.000002 Å. The 4,627 pilot distances including reused controls and the 541 separate control distances agreed with stored four-decimal measurements within 0.00005 Å. The environmental and nominated subsets of these checks overlap.

The control annotation audit distinguishes the family label used at entry, the later top profile, the site template and availability of repeat predictions. The reader retains the detected position when an annotation differs. The source data, full models and scientific workflow remain outside the public release. The public measurements support arithmetic checks, without reproducing candidate generation or validating biology.

## Limits

Browser checks cannot determine how readers interpret the material, cover all assistive technologies or establish demand from partners. Prediction confidence cannot establish site accuracy, novelty or function. The pilot recorded 19.36 hours across eight timed stages, including 16.27 hours in the folding loop. The latter is elapsed time and gives no utilization trace. Some stages were untimed. Whether a review changes experimental success at fixed capacity, reduces effort or merits a fee remains untested.
