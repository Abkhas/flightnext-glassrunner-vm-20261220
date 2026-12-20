// HUD + shot panels: mission atlas, refit bay, debrief grade
function showPanel(shot){
 const p=document.getElementById('panel');if(shot<2)return;p.style.display='block';
 if(shot===2)p.innerHTML=`<div class="card"><h1>KESTREL PASS ATLAS</h1>
 <p>12 valleys × 9 lights × 8 airframes × 85 sorties = <b>${sortieCount().toLocaleString()} flights</b>, each proved flyable before it can be sold.</p>
 <h2>Today's priced call</h2><ul><li>Ride the thermal: +420 FT free, 38s late, −900 CR</li>
 <li>Dive the gorge: 38s saved, hull −18%, lands 112 KT hot</li><li>Drop mail early: −6 KG, climb +210 FPM, −1,400 CR</li></ul>
 <h2>Keepers on the radio</h2><p>${KEEPERS.join(' · ')}</p>
 <table><tr><td>Gold medals banked</td><td>23,904</td></tr><tr><td>Refits proved</td><td>108</td></tr>
 <tr><td>Priced calls logged</td><td>21</td></tr><tr><td>Ice fog deadline</td><td>3:12</td></tr></table></div>`;
 if(shot===3)p.innerHTML=`<div class="card"><h1>REFIT BAY — PAY OR FLY BENT</h1>
 <table><tr><td>New ski (donor TERN grounded)</td><td>−1,850 CR</td></tr>
 <tr><td>Mend torn wing fabric</td><td>−640 CR</td></tr><tr><td>Borrow Mara's prop</td><td>leaks 0.4 KG/MIN</td></tr>
 <tr><td>Fly bent, rudder pulls left</td><td>drag +22%</td></tr>
 <tr><td>Full tank 24 KG</td><td>−960 CR</td></tr><tr><td>Mail pod, 4 sacks</td><td>+2,200 CR on landing</td></tr></table>
 <h2>Discipline</h2><p>Throttle discipline pays: best climb at 64% throttle. Every refit is priced before takeoff — no free repairs, no hidden damage.</p></div>`;
 if(shot===4)p.innerHTML=`<div class="card"><div class="grade">A−</div><h1>DEBRIEF — LANDED HOT, MAIL DRY</h1>
 <table><tr><td>Approach speed</td><td>112 KT (limit 95)</td></tr><tr><td>Thermal rings</td><td>2 of 3</td></tr>
 <tr><td>Fuel landed</td><td>17.4 KG</td></tr><tr><td>Hull</td><td>82% · ski bent</td></tr>
 <tr><td>Pay</td><td>+2,200 CR − 640 CR mend</td></tr><tr><td>Score</td><td>21,860</td></tr></table>
 <h2>Why not an A?</h2><p>The gorge dive saved 38 seconds and cost 18% hull. Ride the thermal next dawn and the same mail lands at 86 KT, on time for the fog by 11 seconds.</p></div>`;
}
function setFork(i){const f=FORKS[i%FORKS.length];
 document.querySelector('#opt1 span').innerHTML=`${f.a}<small>${f.ad}</small>`;
 document.querySelector('#opt2 span').innerHTML=`${f.b}<small>${f.bd}</small>`;}
