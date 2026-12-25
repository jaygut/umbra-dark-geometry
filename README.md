# Umbra · Dark Geometry

**A process chemist can test one more protein. What evidence would change the shortlist?**

[Open the interactive study](https://jaygut.github.io/umbra-dark-geometry/) · [Decision](https://jaygut.github.io/umbra-dark-geometry/#decision) · [Methods and preliminary results](https://jaygut.github.io/umbra-dark-geometry/#paper) · [Download the offline reader](https://github.com/jaygut/umbra-dark-geometry/releases/download/v7.0.0/Umbra.html)

[![The opening environmental protein, its predicted molecular surface and 226 positions. The search found no local match here.](media/opening.jpg)](https://jaygut.github.io/umbra-dark-geometry/)

Umbra is a prototype for industrial enzyme discovery. It lets a scientist inspect why a protein appeared on a list, down to the atoms that matched a known site. In this study, **15 matches on one protein used the same three atoms**. A reviewer could examine that dependence before assigning a scarce experimental slot.

Genomic and protein language models can help interpret sequences. Structure predictors supply coordinates. Our pilot used ESM C and ESMFold2.1. Umbra brings together local geometry, the confidence reported by the predictor and results from other searches. The question is whether that review improves decisions beyond a direct motif search or the team's current process.

This repository contains the **open-source viewer and verification code** with an offline research example. The screen has no measured industrial outcomes.

## Follow one record through three new views

[![The same three positions account for 15 matches on MGYP1000218198. Across 57 proteins, 237 matches reduce to 90 sets.](media/repetition.jpg)](https://jaygut.github.io/umbra-dark-geometry/#repeated)

[Start at the 15 matches](https://jaygut.github.io/umbra-dark-geometry/#repeated). Use **See atom scores** and return to the full distribution. The selection follows you. Each row below uses the same completed pilot, with the counting unit shown explicitly.

| View | Observation | Interpretation |
| --- | --- | --- |
| [The Hidden Confidence Gap](https://jaygut.github.io/umbra-dark-geometry/#hidden-confidence) | Of 57 nominations, 48 fell below the lowest mean confidence of 49 modeled controls. In 24 of those 48, all selected atoms in at least one match scored ≥70/100. | A chain average can conceal stronger local scores. The comparison is sensitive to the guide and the number of opportunities to qualify. |
| [The Illusion of Abundance](https://jaygut.github.io/umbra-dark-geometry/#abundance) | 237 matches reduce to 90 distinct position sets on 57 proteins. Eight proteins account for 162 matches. | Several templates can reuse the same coordinates. Even distinct sets may overlap. |
| [The Convergence of Evidence](https://jaygut.github.io/umbra-dark-geometry/#convergence) | Nine proteins had a reported alignment E-value ≤0.001, three had local overlap between two detectors, and two met both conditions and the chain guide. | Methods can share evidence. An alignment may miss the local site. |

All three comparisons are exploratory. A model score cannot establish distance accuracy, and a match does not demonstrate activity. [See definitions, sensitivities and the complete overlap table](notes/EVIDENCE.md).

## From a predicted fold to a testable claim

The [environmental pilot](https://jaygut.github.io/umbra-dark-geometry/#confidence) produced 4,992 predictions. [229 had local matches](https://jaygut.github.io/umbra-dark-geometry/#landscape). For [57 of those](https://jaygut.github.io/umbra-dark-geometry/#frontier), neither of two completed sequence searches returned a hit. The screen nominated those 57 for review. NR was skipped.

Only [MGYP100071022](https://jaygut.github.io/umbra-dark-geometry/#exception) had no reported Foldseek alignment among the 57. Its [chain mean of 0.4495](https://jaygut.github.io/umbra-dark-geometry/#confidence-case) ranked tenth from the bottom in that group. The match covers part of a zinc-binding pattern. Model uncertainty, search limitations and an unfamiliar structure could all explain a missing return. The evidence cannot distinguish them.

[![The separate control atlas and linked magnified view of predicted site geometry.](media/atlas.jpg)](https://jaygut.github.io/umbra-dark-geometry/#atlas)

The [atlas](https://jaygut.github.io/umbra-dark-geometry/#atlas) uses 27 annotated controls, separate from the environmental sample. Each point encodes three lengths. A change in [which aspartate is measured](https://jaygut.github.io/umbra-dark-geometry/#annotation) changes one length from 3.8177 to 14.9231 Å in the same prediction. With positions fixed, just eight of 26 comparable sites retained their nearest geometric neighbor across three predictions.

## What could an industrial team buy?

[![A proposed blinded comparison and the measured example of 15 matches using one triangle.](media/review.jpg)](https://jaygut.github.io/umbra-dark-geometry/#review)

The proposed first service is an independent review of an existing shortlist. A process team would define one reaction, its success criteria and the number of places available. A reviewer would deliver three equal-capacity lists and the evidence for each change. [Inspect an example and save its review note](https://jaygut.github.io/umbra-dark-geometry/#review).

Compare current practice, direct motif search, and that same search with a review of redundancy, uncertainty and conflicting results. Secure use rights and freeze the decision rule before revealing outcomes. An unchanged list can still take less time to review. Only comparable outcomes for alternative choices can establish whether substitutions improve yield. [Compare the objectives](https://jaygut.github.io/umbra-dark-geometry/#purpose) or [read the proposed evaluation](https://jaygut.github.io/umbra-dark-geometry/#test). Demand, performance gains and unit economics remain unmeasured.

## Run and verify

Save [Umbra.html](https://github.com/jaygut/umbra-dark-geometry/releases/download/v7.0.0/Umbra.html) and open it in a modern browser with JavaScript. The study, atlas, manuscript and fonts are embedded. The reader supports keyboard navigation, reduced motion, a WebGL fallback and printing by route. Following an external reference requires a connection.

From a checkout at this version, Python 3.10 or later is sufficient. No package installation, account, model download or compute cluster is required.

```sh
python3 -B tools/build.py --check
python3 -B tools/verify.py
```

To regenerate the single file after editing a local copy, run `python3 -B tools/build.py`. Verification compares against the published fingerprint.

[Reader architecture](notes/READER.md) · [Verification record](notes/VERIFICATION.md) · [Release fingerprint](release.json) · [Reuse and attribution](NOTICE.md) · [Previous release](https://github.com/jaygut/umbra-dark-geometry/releases/tag/v6.1.0)

## Scope and citation

The [MIT License](LICENSE) applies only to the viewer and verification code. The research data, editorial content, figures, branding and scientific pipeline are outside that grant. Third-party materials retain their own terms. See [NOTICE.md](NOTICE.md) before reusing materials from the combined file.

Suggested software citation — *Umbra · Dark Geometry*, public research edition [7.0.0](https://github.com/jaygut/umbra-dark-geometry/releases/tag/v7.0.0), 25 December 2026. Cite the original sources for the underlying biology. The embedded manuscript is a working draft.
