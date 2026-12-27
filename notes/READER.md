# Inside the reader

## Build boundary

The viewer consumes a fixed display dataset. The build command embeds that dataset, the scene markup, reader code, images, type and notices into one document. There is no package manager, runtime server, analytics library or external model call.

```sh
python3 -B tools/build.py --check
python3 -B tools/verify.py
```

The first command assembles the reader in memory and compares bytes with [docs/index.html](../docs/index.html). The second compares every input to [release.json](../release.json) and checks selected results independently of the browser's calculations. To experiment in your own copy, edit the relevant viewer file, run `python3 -B tools/build.py` and open the resulting HTML. Keep the published manifest unchanged when comparing against the release.

The loader accepts local paths from [content/reader.in](../content/reader.in) and its included fragments. It uses literal UTF-8 insertion, base64 for binary files and HTML escaping for license notices. Inputs must remain under the intended project directories. There is no template evaluation or command execution. The JavaScript executes in document order and shares a coordinate system and selection state. No personal data entry is required.

## Where to look

| Directory or file | Responsibility |
| --- | --- |
| [content/journey](../content/journey) | Twenty-four narrative scenes. The stage archive is nested inside the pipeline scene. |
| [content/paper.inc](../content/paper.inc) | Working draft, five main figures and bibliography. |
| [viewer/js/molecules.js](../viewer/js/molecules.js) | Model transforms, surface rendering, cutaways, projection and the non-WebGL fallback. |
| [viewer/js/atlas.js](../viewer/js/atlas.js) | Neighbor ordering, guide, graph, pair and matrix views. |
| [viewer/js/scale-transitions.js](../viewer/js/scale-transitions.js) | Camera and atom-to-point transitions, plus the queue checkpoint selector. |
| [viewer/js/confidence.js](../viewer/js/confidence.js) | Strict counts, tie handling, mark placement and empirical cumulative fractions. |
| [viewer/js/environmental-panel.js](../viewer/js/environmental-panel.js) | Selection across the 229 records, local geometry and search outcomes. |
| [viewer/js/nomination.js](../viewer/js/nomination.js) | Search sensitivity, the single unmatched nomination and the two-objective review. |
| [viewer/js/linked-evidence.js](../viewer/js/linked-evidence.js) | Model scores, grouping by position set and overlapping evidence. |
| [viewer/js/review.js](../viewer/js/review.js) | Sequence markers, counting units, saved notes and navigation history. |
| [viewer/js/campaign.js](../viewer/js/campaign.js) | Anonymous coverage counts, three campaign views and the repeat-count controls. |
| [viewer/js/navigation.js](../viewer/js/navigation.js) | Scene links, routes, dialogs and print transitions. |
| [materials](../materials) | Display data, fonts, renderings and appearance settings, outside the software license. |

## Reading the compact data

The [coverage file](../materials/data/coverage.json) contains aggregate counts only. Each amine pair gives the number of records followed by the number of enzymes with that many records. The repeat arrays give proteins, matches, distinct observations and repeats. The campaign and the environmental study are separate populations. No identifier joins them.

The nine environmental and control display files below are in [materials/data](../materials/data). Join these by accession. Array positions are zero-based unless a stored field explicitly names a one-based sequence or queue position.

- **panels.json** holds the queue and control panel. Queue rows contain accession, length, disorder, cell number, chain mean and a join flag. The completed queue is authoritative for the final view. Historical counts and auxiliary summaries must be interpreted at their own cut. For the atlas, `sites[id].xyz` stores three selected points per run. A point contains x, y, z in ångströms and an atom score. The three run positions are reference, earlier and pilot repeat. The original missing entry stays null in this matched comparison.
- **confidence.json** holds sorted reference and environmental pairs in `R` and `E`. Divide the integer scores by 10,000. Each `first` value gives the earliest displayed checkpoint containing the corresponding environmental ID. Checkpoint sizes include controls before exclusions. The chart reports the fraction with score strictly less than the movable line and gives ties separately.
- **matches.json** contains the 229 proteins in ascending chain confidence. The fields `id`, `slot`, `q`, `u`, `p`, `g`, `sets` and `calls` give accession, one-based queue position, integer chain mean, UniRef50 result, Pfam result, structural target, distinct residue-set count and local matches. The two sequence searches were performed for these records. The skipped NR search is separate.
- Each local match holds a site index, M-CSA entry, detector count, atom array and template key. An atom holds its residue label, atom name and x, y, z coordinates. One residue set can produce multiple template matches. Detector agreement does not imply experimental replication.
- **nomination.json** stores the selected chain trace, three side-chain excerpts, three comparable triangles and the best reported E-values in the exact row order of `matches.json`. A null is a missing alignment. It must never be interpreted as an E-value of zero.
- **local-confidence.json** joins the 57 nominations by accession and site index. Each `scores` array follows the named atoms in that match, with no scale conversion needed for the stored scores out of 100. The sparse `second` map records the second detector’s reference entry and number of overlapping positions. Missing keys denote no recorded overlap support in the accepted match.
- **control-annotations.json** contains the 27 atlas accessions and their canonical active-site positions, a coordinate for the alternative aspartate in Q9D6X6 and counts from the entry panel. The alternative is confined to the annotation comparison.
- **backbone.json** contains three 297-position traces of the control P00776. **comparisons.json** holds family, repeat and reflection comparisons. **surfaces.json** contains six compressed display meshes. The meshes are for visualization. The rulers use the stored coordinates.

## Operating the instruments

**The industrial case.** [Open the campaign](https://jaygut.github.io/umbra-dark-geometry/#campaign). Compare First screen, Follow-up and Missing outcomes. Drag or focus the figure and use the arrow keys to turn it. Home restores the view. Position, angle and depth organize anonymous counts and have no chemical interpretation. The text under the figure gives the totals and the attribution.

**One chain, two views.** [Follow a position](https://jaygut.github.io/umbra-dark-geometry/#principles) on the sequence of MGYP10047409324 to its alpha carbon on the predicted backbone. The drawing uses a fixed orthographic projection of the coordinates, one scale for both directions and depth shading. X at 76, 160 and 190 denotes an unknown residue identity. The separate example uses only the selected atoms on MGYP1000218198.

**Confidence.** Choose a time and subgroup, then move the line with a pointer or arrow keys. The subgroup views return to the complete queue. Switch to cumulative fractions to compare groups of unequal size.

**Search results.** Tap a nomination or use the arrows. Home on the search-strength plot returns to the unmatched case. A different E-value limit changes only the exploratory count. Select **View selected atoms** to inspect the same accession in the environmental panel.

**Linked views.** Follow the same nomination and match across the three exploratory scenes. The record and match selectors provide a keyboard alternative to the plotted marks. Changing an atom guide or highlighting an intersection preserves the selection even when the chosen protein falls outside the count. A model from outside the 57 remains identified as outside that group. Opening [the count view](https://jaygut.github.io/umbra-dark-geometry/#repeated) directly starts on MGYP1000218198, match 211. Following links within the reader preserves manual selections. Use **Select the triangle** to return explicitly to the example. The scope and atom guide control which matches appear. The every-match option in the local view is a separate protein-level question. Use the arrow keys on the charts or follow a selected set into the 3D view.

**Reading copies.** The overlap view and [partner review](https://jaygut.github.io/umbra-dark-geometry/#review) save a plain-text note for the selected match. It records the guide, starting group, counting unit, flagged conditions and the separate at-least-one or every-match rule. The fixed sample always reports match 211, the 48-protein group at 90, all three overlap conditions and the 15 repeated matches. Check the second line of the note for **Fixed sample** or **Selected review**. The Methods route can save the complete manuscript, with text equivalents of the five figures, sources and notices. These files are generated in the browser.

**Atlas.** Follow the guide from an individual control to the full field. In Explore, choose a pair, pin it and switch runs. The distance is the root mean square difference between corresponding side lengths. Rotating the view cannot change a rank. The counterfactual deliberately drops a side. The original matched group leaves out C1IBY0, whose repeat appeared later. To isolate the effect of changing predictions, compare the reference and pilot runs on those same 26 controls. Compare 27 with 26 at the reference coordinates to see the effect of eligibility alone.

**Navigation.** The scene menu links to the opening, worked example, control atlas and review. Within the current document, Back and Forward can restore a prior view, including manual choices. A fresh link restores the named scene at its initial selection. The file needs no account or persistent local storage.

**Reading and print.** Use Journey, Decision or Methods. Print the route you want. Static figures replace the interactive controls. In the Chromium PDF proofs, citations link to the bibliography for the printed route. References to figures in a different route remain as text. Return to the reader for interactive stage details. The single colophon follows the sources. A browser with WebGL disabled still supplies traces and numeric inspection. The reader honors reduced motion and offers keyboard controls. Physical devices, assistive tools and print engines may differ from the tested configurations.
