<section id="frontier" data-label="The Novelty Frontier" class="pilotVI">
<div class="tag">The Novelty Frontier &nbsp; / &nbsp; Search evidence <button class="note" data-ev="pilot">Evidence ↗</button></div>
<h2>The pilot was looking for unexplained matches</h2>
<p class="thread depth">The screen set aside any protein with a UniRef50 sequence hit or a Pfam-A family hit, even if the hit might lie far from the matched atoms. Neither search returned a hit for <b>57 of 229</b> proteins. We call these 57 nominations. When Foldseek compared their structures with known examples, it returned an alignment for <b>56 of the 57</b>.</p><p class="thread onlyShort">Neither sequence search returned a hit for 57. Foldseek returned structural alignments for 56 of them.</p>
<div class="screen">
<div class="toolsVI"><button data-filter6="0">All 229</button><button data-filter6="1">Trace the 57</button><button data-filter6="2">Confidence</button></div>
<canvas id="flow6" tabindex="0" aria-label="Search outcomes, one thread per protein. Tap or use left and right arrows to follow a protein."></canvas>
<small id="flowKey"></small>
<div class="toolsVI"><label>Follow <select id="trace6"></select></label><a href="#landscape" data-to6="pick6">Return to these atoms ↑</a></div>
<div id="track6" role="status"></div>
</div>
<div class="print" id="flowStill"><table><tr><th>Sequence searches</th><th>Proteins</th><th>Below 0.7167</th><th>Foldseek result</th></tr><tr><td>Both hit</td><td>35</td><td>13</td><td>34</td></tr><tr><td>UniRef50 only</td><td>136</td><td>53</td><td>136</td></tr><tr><td>Pfam only</td><td>1</td><td>1</td><td>1</td></tr><tr><td>Neither hit</td><td>57</td><td>48</td><td>56</td></tr></table></div>
<p class="depth">A reported alignment may cover only part of a protein. Do the aligned regions include the matched atoms? The retained summaries cannot tell us.</p>
<small>We searched sequences in UniRef50 and families in Pfam-A. The planned NR search was skipped. Foldseek compared our models with representatives from the Protein Data Bank. An alignment alone cannot establish that the same atoms do the same job.</small>
<details><summary>How to read a missing hit</summary>
<p>All 229 proteins with a local match were searched against both sequence resources. Of the 172 with a hit, 136 had only a UniRef50 hit, one had only a Pfam hit and 35 had both. A hit anywhere could exclude the entire protein. Alignment coverage and correspondence to the selected site were unavailable.</p>
<p>The remaining 4,763 models were never submitted to these searches. Their records cannot count as negative results. Across the 229, Foldseek reported 227 hits to cluster representatives. The matched cluster members were unresolved. The logs do not establish every database release. No direct test against NR or UniRef90 took place.</p>
<a href="#pilotMethods">Read the measurement rules ↗</a>
</details>
<div id="strength"><button type="button" class="screen" id="alignBridge7" data-revisit7="align" hidden>Return to evidence overlap ↓</button>
<div class="tag">Exploratory analysis &nbsp; / &nbsp; 57 nominations</div>
<h3>How much evidence did the search return?</h3>
<p>The best alignments for those 56 proteins vary widely in strength. At a limit of 0.001 for the reported E-value, <b>9 of 57</b> nominations retain an alignment. Another 47 have a weaker result. The search returned no alignment for one.</p>
<small>A lower E-value means fewer results this good are expected by chance in that search. The limits below are illustrative choices made after the run. They never change the original nominations. <a href="#ref-FS">[FS]</a></small>
<div class="screen">
<div class="toolsVI" id="sieveControls" role="group" aria-label="Filter recorded best Foldseek E-values"><button data-elimit="0">Any return</button><button data-elimit="1">≤ 0.01</button><button data-elimit="2">≤ 0.001</button><button data-elimit="3">≤ 0.00001</button></div>
<div id="sieveFigure"><div><strong id="retainCount">9 / 57</strong><small id="retainText" role="status"></small>
<div id="within61">The model with no hit scored 0.4495. <span id="belowCase">None of the 9 lower-scoring models meet this limit.</span></div></div>
<div><div class="tag">Chain-mean pLDDT &nbsp; / &nbsp; 0–1</div><canvas id="sieve" role="img" tabindex="0" aria-describedby="sievePick" aria-label="Nominations grouped by best Foldseek result on a common axis of model confidence."></canvas></div></div>
<div id="sieveNav"><button data-traverse="-1" aria-label="Previous nomination in confidence order">←</button><button data-traverse="1" aria-label="Next nomination in confidence order">→</button><output id="sievePick" aria-live="polite"></output><button id="inspectNominee">View selected atoms ↑</button></div>
<small>Each mark is one nomination. Select a mark or use the arrows to move through the models by confidence. The white ring follows your selection. The amber mark has no E-value. The blue line marks the lowest control score.</small></div>
<table class="print"><tr><th>Any return</th><th>≤ 0.01</th><th>≤ 0.001</th><th>≤ 0.00001</th></tr><tr><td>56 / 57</td><td>10 / 57</td><td>9 / 57</td><td>5 / 57</td></tr></table><div class="print">All nine nominations below 0.4495 had a reported alignment. None met the illustrative E-value limit of 0.001.</div>
</div>
<div class="actions screen"><a href="#hidden-confidence" class="go">Look inside the 48 ↓</a><button id="followOne">Select the no-return case ↓</button><button id="returnGap6">Locate the 57 on the confidence axis ↑</button></div>
</section>
