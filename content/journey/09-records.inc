<section id="records" data-label="Two records, two outcomes" class="long">
<div class="tag">Reading the evidence &nbsp; / &nbsp; Two separate cohorts</div>
<h2>A familiar enzyme can also drop out</h2>
<p>The cysteine example qualified because neither completed sequence search returned a hit. Our first model never reached those searches. Compare it with P00776, an annotated control with an accepted match and a hit in each search.</p>
<div class="parallelV">
<div><b>Environmental DNA</b><a href="#pilot-example">MGYP10047409324 ↗</a></div><div><b>Known enzyme</b><a href="#inside">P00776 ↗</a></div>
<div>Sequence models encode 1,282,443 environmental proteins. Adding 66 controls gives 1,282,509 vectors in 4,096 index cells.</div><div>Of 104 annotated controls, 66 passed the first filters. The screen retained 59 sequence vectors and queued 49 after the length check.</div>
<div><a href="#queue">Cell 0 · queue slot 47</a><br>We find the same ID and length in the table of predictions. The queue held 4,992 environmental records and 54 controls.</div><div><a href="#inside">Chain A · 297 positions</a><br>Of 49 predictions in the reference panel, 35 had a geometric match. For this one, site 24 matched template 387.</div>
<div><b>Prediction · 226 positions</b>The model scored 0.7447. It had no accepted local match, so the sequence and structural searches never ran for this protein.</div><div><b>Excluded by sequence evidence</b>Both the family search and the sequence search found matches. Either hit disqualified the protein, whatever part of the sequence it covered.</div>
</div>
<p>Learned models supplied sequence representations and predicted coordinates. A separate geometric search compared sites, and explicit rules decided which matches to set aside.</p>
<a href="#scales">Follow the counts through the pipeline ↓</a> · <a href="#fig1">Study cohorts</a></section>