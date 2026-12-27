# Reading the evidence

**Study cut** · 24 December 2026 at 08:12:20 UTC−5. The underlying pilot outputs were checked again against the archive on 25 December 2026 at 08:26 UTC−5. This is a frozen analysis. No new prediction or search was run for this edition.

## What changed in IX

### Do the historical records settle the decision?

The [campaign figure](https://jaygut.github.io/umbra-dark-geometry/#campaign) counts records from [Joerg Schrittwieser, Mendeley Data v2](https://data.mendeley.com/datasets/jn4sfsrz8x/2), published 10 February 2026 under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Umbra aggregated the tables and drew the figure. Each strand represents one enzyme. The order is schematic and carries no chemical meaning.

| Table in the deposit | Enzymes | Records | Unit |
| --- | ---: | ---: | --- |
| `ov-screen.csv` | 175 | 9,450 | 54 initial records per enzyme |
| `div-screen_amine.csv` | 100 | 8,916 | Activity readings across up to 90 conditions per enzyme |
| `div-screen_carbonyl.csv` | 100 | 9,500 | Yes or no calls across 95 conditions per enzyme |

The two follow-up tables contain the same 100 enzyme identifiers. All occur in the first table. An enzyme’s panel label differs between files in one case. We counted identifiers and unique measurements. The total of 18,416 combines two types of record with different success definitions. It cannot be read as a pooled success rate.

Among the 100, there are 84 gaps relative to a rectangular amine panel. For the 75 others, neither follow-up table has any records. The missing-outcomes view illustrates 75 × (90 + 95) = 13,875 possible combinations. We cannot tell from these tables whether anyone measured them elsewhere. We neither impute failures nor claim that all combinations would be appropriate. These counts cannot establish that any alternative shortlist would have been better.

The [released frequencies](../materials/data/coverage.json) support an arithmetic check. The original identifier comparison requires the upstream deposit. The three source files had the following SHA-256 digests.

```text
0f47e4c6b81c16bfe9b54f4d01acb754ec920c4ed35f60ce255288c4bf463ea9  ov-screen.csv
04d1b491b81c02194eb71acfa23f74348792c0d57145124166716af3c5ff34bb  div-screen_amine.csv
136f6f3574ee135a9958030175b133e7c320366aef2e09dc93c2a0792b3bcf97  div-screen_carbonyl.csv
```

### What does a repeated observation mean?

In the [environmental pilot](https://jaygut.github.io/umbra-dark-geometry/#effort9), we grouped matches within each protein by their complete recorded residue, atom, coordinate and confidence fields. Ordering does not matter. The verifier checks the number of atoms before grouping. A shared observation can have several interpretations.

| Group | Matches | Distinct observations | Repeat appearances |
| --- | ---: | ---: | ---: |
| All 57 proteins | 237 | 90 | 147 |
| Eight with the most matches | 162 | 30 | 132 |
| Other 49 | 75 | 60 | 15 |

Counting position sets also yields 90 in this particular archive. The definitions can differ in other data. A template match, an observation and a function are different units. The eight-protein group was identified after observing the match counts. These fractions do not measure saved effort.

### Did the geometric information improve the outcome?

The [separate academic comparison](https://jaygut.github.io/umbra-dark-geometry/#geometry9) uses historical measurements reported by [Martínez-Martínez and colleagues](https://acs.figshare.com/articles/dataset/Determinants_and_Prediction_of_Esterase_Substrate_Promiscuity_Patterns/5718190). The reference already knew substrate chemistry and whether a geometric measurement was available. We compared the average fraction of historical questions resolved successfully at equal capacity, keeping the partitions, outcome definition and tie treatment fixed. The three settings held out measurements in a previously observed library, enzyme families, or both families and chemical classes.

Adding the tested group-level geometry and its interaction with chemistry lowered the mean in all three settings. The settings reuse data. This is one exploratory comparison, without independent replication or an inference of statistical significance. It supplies no evidence of commercial uplift. Only the qualitative result is reported here. The verifier cannot reproduce this analysis from the public package. The [campaign illustration](https://jaygut.github.io/umbra-dark-geometry/#campaign) and the environmental pilot come from separate sources.

## Start with two records

The opening protein MGYP10047409324 had a stored mean of 0.7447 and no accepted geometric match. No further search result was expected for that record. The repeated triangle comes from MGYP1000218198, with a stored mean of 0.6660. The first prediction illustrates the relation between sequence and fold. The second gives us a local observation to count.

[Follow the environmental record](https://jaygut.github.io/umbra-dark-geometry/#principles) · [Switch to the measured triangle](https://jaygut.github.io/umbra-dark-geometry/#example)

## Count the evidence

A team with one experimental place available needs to know when two apparent reasons to choose a protein depend on the same observation. The 57 nominations are the 57 proteins with an accepted local template match and no reported hit in either completed sequence search. The **three comparisons below use this same selected group**. They were devised after the screen and had no influence on the nominations.

### A low chain average can conceal higher local scores

[The Hidden Confidence Gap](https://jaygut.github.io/umbra-dark-geometry/#hidden-confidence) compares the stored chain mean of residue pLDDT scores on a 0–1 scale with a separate per-atom output. The coordinate exporter scales the atom scores by 100 and writes them in the B-factor field. These are confidence estimates from the same prediction. They cannot measure the error of a particular distance or establish catalysis.

Of 49 modeled controls the lowest stored chain mean was 0.7167. Among the 4,992 environmental models, 3,200 fell strictly below it and two equaled it. Of 229 models with matches, 115 fell below it. Of the 57 nominations, 48 fell below it. Only these last **48 proteins** enter the table.

For each match take the lowest score over all selected atoms. For each protein take the highest of those minima to test “at least one” and the lowest to test “every.” Compare each value to the inclusive guide before rounding for display. Each protein counts once per column.

| Per-atom guide | Matches | Sets of positions | Proteins with at least one | Proteins with every match |
| --- | ---: | ---: | ---: | ---: |
| None | 164 | 69 | 48 of 48 | 48 of 48 |
| ≥70/100 | 80 | 31 | 24 of 48 | 21 of 48 |
| ≥80/100 | 33 | 12 | 7 of 48 | 6 of 48 |
| ≥90/100 | 18 | 4 | 2 of 48 | 1 of 48 |

The first three numerical columns regroup the same matches within a row. The last column answers a different question about all recorded matches on a protein. Switch the [instrument](https://jaygut.github.io/umbra-dark-geometry/#repeated) to all 57 and the counts change.

| Per-atom guide | Matches | Sets of positions | Proteins with at least one | Proteins with every match |
| --- | ---: | ---: | ---: | ---: |
| None | 237 | 90 | 57 of 57 | 57 of 57 |
| ≥70/100 | 150 | 49 | 32 of 57 | 27 of 57 |
| ≥80/100 | 79 | 25 | 13 of 57 | 9 of 57 |
| ≥90/100 | 19 | 5 | 3 of 57 | 1 of 57 |

For 30 of the 48 proteins, only one match was available. The two rules necessarily agree for them. The three proteins that change at 70 are all among the eight with the most matches. This illustrates how the opportunity to qualify can vary across proteins. These cutoffs have no established operating characteristics.

### Several templates can describe one set of atoms

[The Illusion of Abundance](https://jaygut.github.io/umbra-dark-geometry/#abundance) regroups matches within a protein when the complete unordered set of chain identifiers and residue numbers agrees. We ignore the template and named atom in forming that key. Among 229 proteins, 858 matches reduce to 389 sets. In the nominated subset, 237 matches reduce to **90 sets on 57 proteins**. The top eight contributed 162 matches (68.4%). The eighth had 16 and the ninth had four. There was no tie at this boundary. Different sets can still share residues.

[Follow MGYP1000218198](https://jaygut.github.io/umbra-dark-geometry/#repeated). Its 25 matches occupy six sets. Matches 211–225, from 15 templates drawn from 12 M-CSA entries, reuse exactly the same three atoms. This stronger equivalence was checked separately from the position grouping. His357 CG, Glu358 OE1 and His361 CG have scores of 93.46, 90.21 and 94.09 out of 100. The chain mean is 0.6660. Counting each match as an independent observation would exaggerate the evidence. The [sample review note](https://jaygut.github.io/umbra-dark-geometry/#review) shows what a reviewer could report.

Inside the fixed 48 at 90, the 15 matches are joined by match 226, which adds a fourth position on the same protein. Matches 668 and 669 on MGYP10075410234 account for the remaining two. On each protein one set is contained in the other. These are 18 recorded matches, four sets and two proteins. None of these three counts estimates a number of independent functions.

### Evidence can coincide without being independent

[The Convergence of Evidence](https://jaygut.github.io/umbra-dark-geometry/#convergence) shows all eight combinations of three observations. Alignment means a reported Foldseek row with best E-value ≤0.001. Local overlap means EnzyMM and Folddisco shared at least two residue positions in a match on the protein. Chain means a stored average ≥0.7167. Each row counts a mutually exclusive combination, and the columns describe overlapping groups.

| Alignment | Local overlap | Chain | Nominations |
| --- | --- | --- | ---: |
| Yes | Yes | Yes | 2 |
| Yes | Yes | No | 0 |
| Yes | No | Yes | 1 |
| Yes | No | No | 6 |
| No | Yes | Yes | 0 |
| No | Yes | No | 1 |
| No | No | Yes | 6 |
| No | No | No | 41 |
| **9 total** | **3 total** | **9 total** | **57** |

The two proteins meeting all three conditions are MGYP10002674385 and MGYP10045545159. The 90-point example above requires a chain mean strictly below 0.7167. This comparison requires a chain mean at or above it. No accession could appear in both pairs. The absence of an intersection follows from the definitions alone. If the 90-point comparison includes all 57, it gains one match, 567 on MGYP10045545159. The groups then share one protein. This is a change of eligibility.

The group of 41 includes one query with no reported row. Its E-value is missing. Of 237 matches, five on three proteins had local overlap. For MGYP10053167880 the two detectors shared positions but referred to M-CSA entries 384 and 192. Both methods draw on M-CSA, so errors may be correlated. Structural alignments may cover only part of the chain. The available summaries do not establish that the selected atoms align. Overlap among these conditions cannot validate a ranking or a molecular function.

## An audit of the control panel

The 104 representatives were selected for an active-site feature in a reviewed record and a family annotation. The labels summarize available annotations. For example, the [Q6IE06 record](https://rest.uniprot.org/uniprotkb/Q6IE06.txt) describes possible inactivity. Among 49 modeled controls, none of 130 canonical active-site features in the retained extract carried the manual experimental evidence code ECO:0000269. Other experimental evidence may exist.

| Entry family | Representatives | Modeled | With a template match | Atlas |
| --- | ---: | ---: | ---: | ---: |
| Trypsin, PF00089 | 79 | 39 | 27 | 27 |
| Carboxylesterase, PF00135 | 25 | 10 | 8 | 0 |

EnzyMM 0.5.0 used both fitted distance and residue orientation. Its [default classifier](https://github.com/RayHackett/enzymm/tree/9d1e44251f9ef2b385b7ce7ccbaeedc4d0c3192a/enzymm) can pass an unclassified case. All 94 accepted control matches and all 954 accepted pilot matches, including reused controls, had positive combined classifications. The screen also applied a separate 1.5 Å fit ceiling. The three lengths in the atlas omit orientation. [Reflecting a fourth landmark](https://jaygut.github.io/umbra-dark-geometry/#mirror) isolates the limitation of distances.

The search reported 94 matches on 35 controls. A recovery required at least one accepted match. It did not require a particular position. Pooling positions across matches covered all listed positions in 34 of these 35 proteins. Seven had fewer than three annotations. Of 28 with three annotations, 27 had all three covered.

The [Q9D6X6 comparison](https://jaygut.github.io/umbra-dark-geometry/#annotation) makes the difference visible. The search measured from His174 CG to Asp245 OD1, a gap of 71 steps and a separation of 3.8177 Å. [UniProt](https://rest.uniprot.org/uniprotkb/Q9D6X6.txt) assigns Asp239 by a PROSITE sequence rule. Its OD1 lies 14.9231 Å from His174 CG in the same prediction. Neither observation resolves the chemistry. The atlas preserves the detected Asp245, including in its repeat comparisons.

All 27 atlas proteins had PF00089 at entry. [Q03424](https://rest.uniprot.org/uniprotkb/Q03424.txt) has multiple domains and later returned a different top profile. Q6IE06 used a different template. C1IBY0 was absent at the original repeat comparison. These exceptions define three different subsets of 26.

## One nomination out of 57 without a structural return

[![The predicted backbone of MGYP100071022. The highlighted local match occurs near the beginning of the chain.](../media/nomination.jpg)](https://jaygut.github.io/umbra-dark-geometry/#exception)

[MGYP100071022](https://jaygut.github.io/umbra-dark-geometry/#match-case) is a 270-position environmental model. One detector, EnzyMM, reported a local match. Neither MMseqs2 against UniRef50 nor the Pfam-A profile search returned a hit. The separate NR search was skipped. That combination made the protein eligible for review under the recorded screen.

The archived Foldseek input included the model and the retained query copy matched it byte for byte. The completed batch returned no alignment row for this identifier. No E-value is available. Among all 229 environmental proteins with local matches, one other protein also lacked an alignment. It had both sequence and family hits and was outside the 57.

Input membership and successful batch completion cannot exclude a query-specific failure. A missing row cannot distinguish a poorly predicted structure, gaps in the search or a genuinely unfamiliar fold.

## Its place on the confidence axis

On the stored 0–1 scale, the predicted chain mean was **0.4495**. The lowest of the 49 modeled controls was 0.7167. The difference of 0.2672 is a distance on this score scale, with no interpretation as an error probability.

| Population | Members | Strictly lower | Same score | Rank from lowest |
| --- | ---: | ---: | ---: | ---: |
| Environmental models | 4,992 | 797 | 1 | 798 |
| With an accepted local match | 229 | 10 | 1 | 11 |
| Nominated for review | 57 | 9 | 1 | 10 |
| Separate modeled controls | 49 | 0 | 0 | Outside panel |

The first three rows overlap. Each tie count of one refers to the model itself. Overall, 3,200 of 4,992 environmental models scored below the reference minimum. That proportion rises to 48 of 57 among nominations. The hydrolase controls are selected examples. Their observed minimum is a descriptive landmark and was never used to decide eligibility.

The submitted model also had a predicted TM score of 0.2857. This is a model-wide prediction, separate from a comparison between two aligned structures. The sulfur atom scores in the coordinate file were 46.30, 44.91 and 43.69 on a 0–100 scale. A chain average does not calibrate a specific site.

[Locate the case in the distribution](https://jaygut.github.io/umbra-dark-geometry/#confidence-case) · [Review the manuscript analysis](https://jaygut.github.io/umbra-dark-geometry/#oneMethods)

## What did the local match cover?

Site 928 aligns three cysteine sulfur positions to a template derived from [M-CSA entry 881](https://www.ebi.ac.uk/thornton-srv/m-csa/entry/881/). In the reference, Cys318, Cys320, Cys323 and His349 participate in binding zinc. The match omits the histidine and the reference catalytic residues Asp102 and Asp280. A fitted triangle cannot establish metal occupancy, the reference reaction or a new reaction.

| Positions in the prediction | Sulfur separation |
| --- | ---: |
| 5 and 7 | 3.0684 Å |
| 5 and 10 | 3.3348 Å |
| 7 and 10 | 3.5848 Å |

The detector’s reported fit after alignment was 0.2568 Å. This is a different quantity from each separation. The middle review tier is an ordinal rule in the screen. It is not a probability of activity.

Two other environmental proteins matched the same three-position template. Both had UniRef50 hits. Their best reported Foldseek E-values were 0.303 and 4.731 × 10⁻¹². A fourth protein matched a different four-position template from entry 881 and is outside this comparison. The shared three-position pattern occurs alongside quite different search results.

## Return strength changes the count

We counted one best reported Foldseek E-value per query. Lower E-values reflect fewer chance returns of comparable strength under the search model. The limits below are **exploratory**, chosen after seeing the records. They describe sensitivity to counting rules and leave the historical nominations unchanged.

| Environmental queries | n | Any alignment | E ≤ 0.01 | E ≤ 0.001 | E ≤ 0.00001 |
| --- | ---: | ---: | ---: | ---: | ---: |
| With a local match | 229 | 227 | 113 | 96 | 71 |
| Nominated | 57 | 56 | 10 | 9 | 5 |
| Nominated below 0.7167 | 48 | 47 | 7 | 6 | 3 |
| Nominated at or above 0.7167 | 9 | 9 | 3 | 3 | 2 |
| Nominated below 0.4495 | 9 | 9 | 1 | 0 | 0 |

Every nomination below the case score had an alignment. None met the illustrative limit of 0.001. The difference between a weak alignment and an empty result deserves scrutiny before treating the single exception as biologically distinctive. Alignment spans, exact cluster membership and full historical search settings remain unresolved here. [Explore the limits](https://jaygut.github.io/umbra-dark-geometry/#strength) or read the [Foldseek paper](https://doi.org/10.1038/s41587-023-01773-0).

## Two distinct populations

The environmental pilot included 4,992 proteins and 54 reused controls. Only the environmental rows contribute to the pilot proportions. The five dated observations are overlapping prefixes of a single queue. Earlier checkpoints are reconstructed by joining the corresponding queue IDs to the completed table.

A separate panel started with 104 annotated controls. Selection left 49 with predictions. Thirty-five had accepted sites, giving **35/104** end to end and **35/49** conditional on reaching prediction. All 35 had sequence evidence and the novelty screen nominated none. Without appropriate negatives and measured environmental outcomes, the study cannot estimate precision.

The control atlas uses a further subset of 27 comparable sites. The original matched comparison fixes 26 proteins before switching predictions. A later observation makes a separate 27-protein comparison possible. The reader keeps the original cohort fixed between predictions. Removing C1IBY0 alone changed two nearest neighbors at the reference coordinates.

## A decision under uncertainty

The unmatched structural query remains unresolved. Its status gives no basis for placing it above an established catalyst. The pilot was designed to flag matches without sequence hits. An industrial team may prefer a well-characterized family. An industrial review would also need a defined reaction, performance requirements and outcomes for alternative choices. No tested ranking policy or commercial gain follows from this pilot. [See the proposed comparison](https://jaygut.github.io/umbra-dark-geometry/#test).
