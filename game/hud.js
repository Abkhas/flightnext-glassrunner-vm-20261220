// HUD + shot panels v2: each small-row state is its own scene with a
// headline numeral that survives the 384 shrink — atlas map, ground refit,
// landed debrief. Numbers reconcile with the cover fork exactly.
function showPanel(shot){
 const p=document.getElementById('panel');if(shot<2)return;p.style.display='block';
 if(shot===2)p.innerHTML=`<div class="card"><h1>KESTREL PASS ATLAS</h1>
 <div class="huge">7,344 FLIGHTS</div>
 <div class="map"><span><b>12</b>VALLEYS</span><span><b>9</b>LIGHTS</span><span><b>8</b>AIRFRAMES</span><span><b>85</b>SORTIES</span></div>
 <p>Every flight proved flyable before it can be sold. Today, flight 41:
 ride the thermal <b>+420 FT free, 38s late, −900 CR mail pay</b> — or dive
 the gorge, <b>31s saved, hull −18%, lands 112 KT hot</b>.</p>
 <table><tr><td>Gold medals banked</td><td>23,904</td></tr><tr><td>Refits proved</td><td>108</td></tr>
 <tr><td>Priced calls logged</td><td>21</td></tr><tr><td>Ice fog deadline</td><td>3:12</td></tr></table>
 <p>Keepers: ${KEEPERS.join(' · ')}</p></div>`;
 if(shot===3)p.innerHTML=`<div class="card"><h1>REFIT BAY — PAY OR FLY BENT</h1>
 <div class="huge">108 REFITS, ALL PRICED</div>
 <table><tr><td>New ski (donor TERN grounded)</td><td>−1,850 CR</td></tr>
 <tr><td>Mend torn wing fabric</td><td>−640 CR</td></tr><tr><td>Borrow Mara's prop</td><td>leaks 0.4 KG/MIN</td></tr>
 <tr><td>Fly bent, rudder pulls left</td><td>drag +22%</td></tr>
 <tr><td>Full tank 24 KG</td><td>−960 CR</td></tr><tr><td>Mail pod, 4 sacks</td><td>+2,200 CR on landing</td></tr></table>
 <p>Best climb at <b>64% throttle</b>. No free repairs, no hidden damage —
 every price is on the board before takeoff.</p></div>`;
 if(shot===4)p.innerHTML=`<div class="card"><div class="grade">A−</div><h1>DEBRIEF — LANDED HOT, MAIL DRY</h1>
 <div class="huge">112 KT · HULL 82%</div>
 <table><tr><td>Approach speed</td><td>112 KT (limit 95)</td></tr><tr><td>Thermal rings</td><td>2 of 3</td></tr>
 <tr><td>Fuel landed</td><td>17.4 KG</td></tr><tr><td>Time saved in the gorge</td><td>31s</td></tr>
 <tr><td>Pay</td><td>+2,200 CR − 640 CR mend</td></tr><tr><td>Score</td><td>21,860</td></tr></table>
 <p>The gorge dive saved 31 seconds and cost 18% hull. Ride the thermal
 next dawn: same mail, <b>86 KT</b>, 11 seconds ahead of the fog.</p></div>`;
}
function setFork(i){const f=FORKS[i%FORKS.length];
 document.querySelector('#opt1 span').innerHTML=`${f.a}<small>${f.ad}</small>`;
 document.querySelector('#opt2 span').innerHTML=`${f.b}<small>${f.bd}</small>`;}
