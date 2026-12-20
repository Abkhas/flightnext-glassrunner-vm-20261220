// GLASSRUNNER mission data: 12 valleys x 9 lights x 8 airframes x 85 sorties = 7,344 flights
const VALLEYS=['Kestrel Pass','Vardo Ice','Miren Gorge','Tallow Fen','Sable Reach','Hollowmere','Brine Steps','Copper Vale','Ninth Glacier','Osprey Cut','Lantern Shelf','Widow\'s Stair'];
const LIGHTS=['first light','dawn thermal','gold hour','noon glare','storm edge','dusk','moonrise','aurora','fog break'];
const AIRFRAMES=[['GLASSRUNNER-8',86,4210],['KESTREL TWIN',94,3980],['MOTH MAIL',72,3650],['BASALT-4',101,4400],['TERN SKI',79,3810],['COPPERJACK',88,4050],['NIGHT HERON',96,4520],['PALE OX',68,3400]];
const KEEPERS=['Mara','Old Joss','Bibi','Tomas','Wren','Ines','Pavel','Suki','Ruth','Emil','Noa','Felix'];
const FORKS=[
 {a:'RIDE THE THERMAL',ad:'+420 FT · 0 KG FUEL · 38S LATE · −900 CR',b:'DIVE THE GORGE',bd:'38S SAVED · HULL −18% · LANDS 112 KT HOT'},
 {a:'DROP MAIL EARLY',ad:'−6 KG · CLIMB +210 FPM · −1,400 CR',b:'CARRY IT HOME',bd:'STALL 58 KT · PAY +2,200 CR IF YOU LAND'},
 {a:'BORROW THE SKI',ad:'DONOR TERN GROUNDED · LEAKS 0.4 KG/MIN',b:'FLY BENT',bd:'DRAG +22% · RUDDER PULLS LEFT ALL SORTIE'}];
function sortieCount(){return VALLEYS.length*LIGHTS.length*AIRFRAMES.length*85}
function medalTable(){return {gold:23904,silver:11208,bronze:7311,refits:108,pricedCalls:21}}
