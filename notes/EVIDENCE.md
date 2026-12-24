# Reading the evidence

**Study cut** · 24 December 2026 at 08:12:20 UTC−5. The underlying pilot outputs were checked again against the archive between 09:23 and 09:28 UTC−5. This is a frozen analysis. No new prediction or search was run for this edition.

## One nomination out of 57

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
| Separate modeled positive controls | 49 | 0 | 0 | Outside panel |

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

A separate positive panel started with 104 proteins. Selection left 49 with predictions. Thirty-five had accepted sites, giving **35/104** end to end and **35/49** conditional on reaching prediction. All 35 had sequence evidence and the novelty screen nominated none. Without appropriate negatives and measured environmental outcomes, the study cannot estimate precision.

The control atlas uses a further subset of 27 comparable sites. The original matched comparison fixes 26 proteins before switching predictions. A later observation makes a separate 27-protein comparison possible. The reader preserves the original cohort so an eligibility change cannot silently masquerade as a prediction effect.

## A decision under uncertainty

For this record, an unresolved search warrants review. It does not establish a novel enzyme or justify ranking it above a proven alternative. An industrial review would also need a defined reaction, performance requirements and outcomes for alternative choices. No tested ranking policy or commercial gain follows from this pilot. [See the proposed comparison](https://jaygut.github.io/umbra-dark-geometry/#test).
