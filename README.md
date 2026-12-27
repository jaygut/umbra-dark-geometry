# Umbra · Dark Geometry

**Computational bioprospecting for industrial enzymes** &nbsp; · &nbsp; Research prototype &nbsp; · &nbsp; IX

[The industrial case](https://jaygut.github.io/umbra-dark-geometry/#campaign) · [Follow one protein](https://jaygut.github.io/umbra-dark-geometry/#opening) · [Decision for a partner](https://jaygut.github.io/umbra-dark-geometry/#decision) · [Control atlas](https://jaygut.github.io/umbra-dark-geometry/#atlas) · [Methods and preliminary results](https://jaygut.github.io/umbra-dark-geometry/#paper) · [Offline HTML](https://github.com/jaygut/umbra-dark-geometry/releases/download/v9.0.0/Umbra.html)

[![An environmental record with 226 positions and its predicted molecular surface. The geometric search found no accepted match on this model.](media/ix-opening.png)](https://jaygut.github.io/umbra-dark-geometry/#opening)

## Would you pay to change an enzyme shortlist?

A biocatalysis team has a fixed testing budget. Could a different shortlist have delivered more useful results? Start with a completed campaign. Identify the choices that would change, then check whether those alternatives have comparable measurements.

[![In the second stage, 100 strands carry 18,416 records. The open rings represent 75 enzymes with no follow-up records.](media/ix-campaign.png)](https://jaygut.github.io/umbra-dark-geometry/#campaign)

In a [published campaign](https://data.mendeley.com/datasets/jn4sfsrz8x/2), 175 enzymes appear in the first screen. The same 100 appear in both follow-up tables. The remaining 75 could change the comparison, yet the later tables tell us nothing about how they would have performed. [Turn the figure and inspect the gaps](https://jaygut.github.io/umbra-dark-geometry/#campaign).

An independent review could tell a team whether its records support a buying decision and where a different conclusion remains possible. Umbra has yet to demonstrate savings, a better shortlist or customer demand. In a [separate retrospective analysis](https://jaygut.github.io/umbra-dark-geometry/#geometry9), adding the tested geometric information lowered average success in all three comparisons.

## Which of nature’s molecular solutions are worth testing?

DNA from a microbial community can reveal far more proteins than a laboratory can test. An industrial chemist wants an enzyme that makes the right product fast enough under the conditions of a particular process. Umbra lets a reviewer trace a reported match back to the atoms behind it, then check whether other results add evidence or describe the same observation again.

Evolution gives us a reason to look at small regions of a protein. Amino acids far apart along the chain can come together at an enzyme’s active site, where a reaction takes place. [Related enzymes can retain a chemical step](https://pubmed.ncbi.nlm.nih.gov/15581566/) even as the overall reaction changes. [Similar arrangements also recur across enzyme families](https://pubmed.ncbi.nlm.nih.gov/37652131/). A template records selected atoms at a known site. Resemblance alone cannot establish ancestry, convergence or activity.

[![The same environmental model, its sequence and the projection of its backbone. The selected position is an unknown residue.](media/principles.jpg)](https://jaygut.github.io/umbra-dark-geometry/#principles)

### Where Umbra fits

[Genome language models](https://doi.org/10.1038/s41586-026-10176-5) can interpret DNA in context. [Protein language models](https://pubmed.ncbi.nlm.nih.gov/39818825/) can connect sequences with structural features. Evo 2 and ESM3 illustrate the wider field. Neither ran in this study.

The pilot used ESM C representations to sample proteins and ESMFold2.1 to predict coordinates. [EnzyMM](https://www.ebi.ac.uk/thornton-srv/m-csa/enzymm-documentation/) already finds and displays local matches. Folddisco supplied overlapping positional evidence in some cases. Umbra brings the recorded measurements, reused positions, confidence scores and conflicting results together for review. Its incremental value over those tools is an open question.

The long-term aim is to turn molecular diversity represented in environmental DNA into hypotheses an enzyme team can inspect. This retrospective example uses a selected sample of sequences. It measures neither ecological diversity nor the effect of habitat. It includes no validated ranking model or industrial assay outcomes.

## Two records, two different answers

The [opening protein](https://jaygut.github.io/umbra-dark-geometry/#principles), **MGYP10047409324**, has a predicted structure and no accepted geometric match. The screen stopped there. It never reached the subsequent sequence and structural searches.

On a [different protein](https://jaygut.github.io/umbra-dark-geometry/#example), **MGYP1000218198**, 15 of 25 matches use the very same three atoms. Each template may suggest a different interpretation. A chemist could examine the triangle once and retain the alternatives in a [review note](https://jaygut.github.io/umbra-dark-geometry/#review).

[![At an atom score guide of 90, eighteen matches connect to four sets of positions and two proteins. The fifteen matches on one triangle are visible on the left.](media/repetition.jpg)](https://jaygut.github.io/umbra-dark-geometry/#repeated)

[Inspect repeated observations](https://jaygut.github.io/umbra-dark-geometry/#effort9) across 57 proteins. The 237 reported matches contain 90 distinct combinations of recorded atom fields. Eight proteins account for 132 of the 147 repeats. A team may already group them. A reduction in review time remains to be measured.

### Count the evidence three ways

The [discovery screen](https://jaygut.github.io/umbra-dark-geometry/#landscape) found local matches on 229 of 4,992 environmental predictions. Neither UniRef50 nor Pfam-A returned a hit for [57 of those 229](https://jaygut.github.io/umbra-dark-geometry/#frontier). These were the nominations. NR was skipped. All three comparisons below are exploratory readings of this same pilot.

| Interactive view | What the records show | What a reviewer should check |
| --- | --- | --- |
| [The Hidden Confidence Gap](https://jaygut.github.io/umbra-dark-geometry/#hidden-confidence) | Of 57 nominations, 48 had a chain mean below 0.7167, the lowest among 49 modeled controls. In 24 of 48, at least one match had every selected atom at or above 70/100. | The answer depends on the guide, the number of matches and whether every match must qualify. A model score cannot measure error in a particular distance. |
| [The Illusion of Abundance](https://jaygut.github.io/umbra-dark-geometry/#repeated) | At 90/100 in those same 48, **18 matches occupy four position sets on two proteins**. Across all 57 with no atom guide, the counts are 237, 90 and 57. | Change the unit while keeping the same observations. A single set can serve multiple templates, and distinct sets can overlap. |
| [The Convergence of Evidence](https://jaygut.github.io/umbra-dark-geometry/#convergence) | Nine of 57 had a reported Foldseek E-value ≤0.001. Three had local overlap between two detectors. Two met both conditions and had chain mean ≥0.7167. | These two proteins must differ from the previous two because the chain criteria are opposite. The local methods share annotations. The alignment may miss the site. |

The [single nomination without a reported structural alignment](https://jaygut.github.io/umbra-dark-geometry/#exception) had a mean of 0.4495 and scores of 43.69–46.30/100 on the three selected sulfur atoms. A partial match and a missing return leave its function and novelty unresolved. [Inspect the counting rules and exact denominators](notes/EVIDENCE.md).

### Challenge the measurement

[![A field of 27 control sites with a calibrated magnification of the dense group.](media/atlas.jpg)](https://jaygut.github.io/umbra-dark-geometry/#atlas)

In the separate [control atlas](https://jaygut.github.io/umbra-dark-geometry/#atlas), each point encodes three lengths. Changing [which aspartate is measured](https://jaygut.github.io/umbra-dark-geometry/#annotation) changes one separation from 3.8177 to 14.9231 Å in the same model. Holding positions fixed, just eight of 26 sites kept their nearest geometric neighbor across three predictions. The environmental pilot has no equivalent repeat estimate.

## What could a partner commission?

[![A direct search and a sample evidence review of the same protein, with a separate downloadable note for the live selection.](media/review.jpg)](https://jaygut.github.io/umbra-dark-geometry/#review)

A biocatalysis lead could start with one past shortlist and comparable measurements for the alternatives. A familiar enzyme family excluded by a novelty screen might suit an industrial process. The question is whether the review changes which proteins meet the partner’s rate and selectivity requirements at the same experimental capacity.

The proposed first investment would cover permission checks, reproducible import of dated evidence and an [independent comparison](https://jaygut.github.io/umbra-dark-geometry/#comparison8). The partner would receive the actual historical list, a prespecified direct-search list, the same search with review, and a record of why choices changed. Keep outcomes and historical choices from the alternative reviewers until their lists are locked. If the available data require today’s tools, describe the exercise as a feasibility test.

Report substitutions, review effort and successful choices separately. Without outcomes for replacements only changes and effort can be assessed. If direct search does just as well for the same or less work, [stop there](https://jaygut.github.io/umbra-dark-geometry/#investment8). A repeatable software business would require evidence across independent partners and a separate test of demand. Stage timers cannot establish a return on investment.

[Discuss a suitable decision with Jay](https://jaygut.github.io/umbra-dark-geometry/#credits) using only the kind of decision and the testing constraint. Keep sequences, assay results and other confidential details private.

## Run and verify

Save [Umbra.html](https://github.com/jaygut/umbra-dark-geometry/releases/download/v9.0.0/Umbra.html) and open it in a modern browser with JavaScript. The study, atlas, manuscript and fonts are embedded. The reader supports keyboard navigation, reduced motion, a WebGL fallback and printing by route. Following an external reference requires a connection.

From a checkout at this version, Python 3.10 or later is sufficient. No package installation, account, model download or compute cluster is required.

```sh
python3 -B tools/build.py --check
python3 -B tools/verify.py
```

To regenerate the single file after editing a local copy, run `python3 -B tools/build.py`. Verification compares against the published fingerprint.

[Reader architecture](notes/READER.md) · [Verification record](notes/VERIFICATION.md) · [Release fingerprint](release.json) · [Reuse and attribution](NOTICE.md) · [Previous release](https://github.com/jaygut/umbra-dark-geometry/releases/tag/v8.0.0)

## Scope and citation

The [MIT License](LICENSE) applies only to the viewer and verification code. The research data, editorial content, figures, branding and scientific pipeline are outside that grant. Third-party materials retain their own terms. See [NOTICE.md](NOTICE.md) before reusing materials from the combined file.

The campaign counts and interactive illustration are Umbra’s transformations of [Joerg Schrittwieser’s dataset, v2](https://data.mendeley.com/datasets/jn4sfsrz8x/2) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The academic comparison uses a different historical study. See the [evidence notes](notes/EVIDENCE.md) for scope and limitations.

Suggested software citation — *Umbra · Dark Geometry*, public research edition [9.0.0](https://github.com/jaygut/umbra-dark-geometry/releases/tag/v9.0.0), 27 December 2026. Cite the original sources for the underlying biology. The embedded manuscript is a working draft.
