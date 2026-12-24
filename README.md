# Umbra · Dark Geometry

**Can the geometry of a few atoms help an industrial lab choose which proteins to test?**

[Open the interactive study](https://jaygut.github.io/umbra-dark-geometry/) · [Decision](https://jaygut.github.io/umbra-dark-geometry/#decision) · [Methods and preliminary results](https://jaygut.github.io/umbra-dark-geometry/#paper) · [Download the offline reader](https://github.com/jaygut/umbra-dark-geometry/raw/refs/heads/main/docs/index.html)

[![Umbra opens on the 226-position environmental record and its predicted molecular surface.](media/opening.jpg)](https://jaygut.github.io/umbra-dark-geometry/)

A process chemist has a shortlist and a fixed number of experiments. A sequence model can help survey a large collection. A folding model can supply a structure to inspect. Umbra asks what a reviewer can learn by measuring a small arrangement of atoms in that structure and looking for evidence that might change the decision.

This repository contains the **open-source viewer and its verification tools**. The worked example is a frozen research study. It includes no experimental demonstration that the proposed review improves selection.

## Three ways into the evidence

| Start with | What to look for |
| --- | --- |
| [The environmental pilot](https://jaygut.github.io/umbra-dark-geometry/#confidence) | Compare 4,992 predictions with 49 modeled controls. Follow [229 proteins with local matches](https://jaygut.github.io/umbra-dark-geometry/#landscape) into the [57 nominations](https://jaygut.github.io/umbra-dark-geometry/#frontier). |
| [The exception](https://jaygut.github.io/umbra-dark-geometry/#exception) | Inspect three sulfur atoms and ask what a search without a reported alignment can establish. [Find the model at 0.4495](https://jaygut.github.io/umbra-dark-geometry/#confidence-case). |
| [The control atlas](https://jaygut.github.io/umbra-dark-geometry/#atlas) | Follow a measured triangle into a network. Fix the comparison group before switching predictions. Try the shared matrix and select a pair to inspect. |

[![Control atlas with a full field, an enlarged neighborhood and distances in ångströms.](media/atlas.jpg)](https://jaygut.github.io/umbra-dark-geometry/#atlas)

The atlas uses 27 selected controls. The link between two points compares three local distances. It carries no claim of interaction, ancestry or shared activity. Only 11 of 26 controls in the original matched set kept their nearest neighbor in the pilot repeat.

## The result that changes the reading

Across the 57 nominations, Foldseek returned an alignment for **56**. Applying an exploratory E-value limit of 0.001 to the recorded best results leaves **9**. The [interactive comparison](https://jaygut.github.io/umbra-dark-geometry/#strength) lets you vary that limit without changing the original selection.

The one nomination with no structural return, **MGYP100071022**, had the tenth-lowest chain confidence in this group. Its match covers three positions involved in zinc binding in a reference enzyme. A weak model, limited search coverage or a genuinely unfamiliar structure could all produce an unresolved result. The record establishes neither a new fold nor a new reaction. [Inspect the evidence and limitations](notes/EVIDENCE.md).

## A commercial question that can be tested

The proposed first service is an independent review of a past industrial screen. A partner would specify one reaction, eligibility and testing capacity, then withhold the outcomes. Compare the original shortlist, a direct motif search and a review that also considers conflicting searches, missing evidence and sensitivity to prediction. Count successes per available place and measure review effort separately.

[Compare the objectives](https://jaygut.github.io/umbra-dark-geometry/#purpose) · [Read the proposed evaluation](https://jaygut.github.io/umbra-dark-geometry/#test)

A familiar enzyme can still be a useful industrial candidate. The historical screen excluded familiar matches because it sought unexplained cases. Commercial demand, performance gains and unit economics remain open questions.

## Run and verify

Save [the HTML](https://github.com/jaygut/umbra-dark-geometry/raw/refs/heads/main/docs/index.html) and open it locally. Everything needed to read the study and operate the atlas is embedded. The reference and contact links require a connection only when followed. A modern browser with JavaScript is recommended. The viewer has a fallback for devices without WebGL.

From a checkout, Python 3.10 or later is sufficient. No package installation, account, model download or compute cluster is required.

```sh
python3 -B tools/build.py --check
python3 -B tools/verify.py
```

To regenerate the single file after local edits, run `python3 -B tools/build.py`. Verification compares against the published fingerprint and should detect any change to the release inputs.

[Reader architecture](notes/READER.md) · [Verification record](notes/VERIFICATION.md) · [Release fingerprint](release.json) · [Reuse and attribution](NOTICE.md)

## Scope and citation

The [MIT License](LICENSE) applies only to the viewer and verification code. The research data, editorial content, figures, branding and scientific pipeline are outside that grant. Third-party materials retain their own terms. See [NOTICE.md](NOTICE.md) before reusing any material from the combined file.

Suggested citation for the software and visualization — *Umbra · Dark Geometry*, public research edition 6.1, 24 December 2026, [https://jaygut.github.io/umbra-dark-geometry/](https://jaygut.github.io/umbra-dark-geometry/). Cite the original sources for the underlying biology. The embedded manuscript is a working draft.
