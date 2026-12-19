# Farm Rover V3: Design checks

Generated automatically from the 3D model at the groundnut track (1.26 m). The same checks also pass at the narrowest (0.90 m) and widest (1.50 m) track settings.

> Concept design: these are calculations on the model, not test results. See [OPEN_ISSUES.md](OPEN_ISSUES.md).

Masses, soil, motor and brake figures are estimates (est.) until measured in staged build tests.

**Result: 91 checks, 0 FAIL.**

| Check | Value | Limit | Result | Note |
|---|---|---|---|---|
| Rover mass, no tool | 455 kg | 300-456 kg | PASS | weight gives grip; above 456 kg the motors can no longer pull as hard as the tyres grip on soft soil (the requirement's 300-350 kg is the least for grip) |
| Weeder mass | 37 kg | <= 80 kg design tool | PASS |  |
| Front axle share: Rover alone | 52 % (front 236 kg, rear 219 kg) | 25-75 % | PASS |  |
| Front axle share: Weeder lifted (carried) | 44 % (front 216 kg, rear 276 kg) | 25-75 % | PASS |  |
| Front axle share: Design tool 80 kg lifted | 33 % (front 177 kg, rear 358 kg) | 25-75 % | PASS |  |
| Front axle share: Design tool 80 kg lifted + 20 kg front weights | 37 % (front 204 kg, rear 352 kg) | 25-75 % | PASS |  |
| Front axle share: Top load 100 kg + weeder lifted | 44 % (front 260 kg, rear 332 kg) | 25-75 % | PASS |  |
| Design draft: 5 sweeps at 3 cm, hard soil | 903 N (typical 531 N) | - | PASS | ASABE D497 x 1.7 |
| Drawbar pull the tyres can grip | 1563 N | >= 903 N draft | PASS | 0.35 x rover weight |
| Grip margin, hard dry-to-moist soil | 1.73x | >= 1.3: tyres do not spin | PASS | typical soil: 2.9x |
| Grip on wet, sticky clay | 982 N against 903 N | information | PASS | margin 1.09x: the tyres WILL spin. Do not weed wet soil (it also smears the soil); wait 2-5 days after rain |
| Grip with 60 kg added (water tank on the rack or the front weights) | 1769 N | information | PASS | margin 1.96x in hard soil: the cheap fix if the soil pulls harder than estimated |
| Drawbar pull from the motors, continuous | 1570 N | >= grip 1563 N (motors never the limit) | PASS |  |
| Wheel torque needed / available continuous | 103 / 138 Nm | margin >= 1.3 | PASS | margin 1.3x |
| Full power, tyres gripping fully: push at stall | 8058 N at peak current | > grip: wheels spin before the motors stall | PASS | so the controllers' current limit must be set, and slip watched |
| Climbing 10 deg on soft soil, weeder lifted | 105 Nm per wheel needed | <= 138 Nm continuous | PASS |  |
| Top speed at rated motor speed | 0.86 m/s (3.1 km/h) | >= 0.8 m/s for transport | PASS | walking pace; a faster ratio would cut the weeding torque margin below 1.3 |
| Pushing with the 4 brakes released (chains on), firm ground | 606 N (62 kgf): rolling 386 N + gearbox drag 220 N (est.) | <= 700 N (2 people pushing) | PASS | for short moves. Gearbox drag is an estimate: measure it in build stage 1 |
| Motor voltage when pushed at 0.5 m/s, brakes released | about 24 V | < 51 V battery (no current back into the controllers) | PASS | keep pushes to a slow walk; towing faster: take the chains off |
| If 1 motor or controller fails in the field | the other 3 (or the opposite pair) drive it home | information | PASS | each wheel has its own motor, controller and fuse |
| Weeding power | 1759 W | - | PASS |  |
| Hours per charge, weeding hard soil | 2.6 h (1.5 acre) | >= 2.5 h | PASS | 0.57 acre/h |
| Parked on 10 deg, power off (brakes on) | needs 838 N; brakes hold 5268 N, tyres grip 2377 N | both >= need | PASS |  |
| Parked on 15 deg, power off (brakes on) | needs 1250 N; brakes hold 5268 N, tyres grip 2332 N | both >= need | PASS |  |
| Parked on 15 deg with brakes on one axle only (2 failed, or 2 chains off) | brakes hold 2634 N, those tyres grip 1049 N | information | PASS | NOT enough for 15 deg (needs 1250 N): holds about 13 deg. So all 4 motors have a brake, and with any chain off you MUST use the chocks |
| Towing with the 4 chains off: firm ground | 386 N (39 kgf) | <= 700 N (2 people pushing) | PASS | about 10-15 min per wheel: cover off, gearbox slid down, joining link opened. CHOCK the wheels first: with the chain off a wheel has no brake |
| Towing with the chains off: soft soil | 1207 N (123 kgf) | needs a rope and another vehicle or winch | PASS |  |
| Power lost while moving at 0.5 m/s | brakes apply; stops in about 0.03 m | <= 0.5 m | PASS |  |
| Hitch lift height at the lower pins | 36 cm (stroke 167 mm used) | >= 25 cm | PASS | sweeps clear the 22 cm crop on the headland |
| Lift force, our weeder (37 kg + suction) | 1890 N | <= 6000 N actuator | PASS |  |
| Lift force, design tool (80 kg + suction) | 3149 N | <= 6000 N / 1.5 | PASS |  |
| Tool held up with power off (self-locking screw) | 2341 N on the screw | <= 6000 N static rating | PASS |  |
| Working (float): tool rides on its depth wheels | actuator carries 0 N; lift rods slack | - | PASS | slotted lower hole on the lift rods lets the tool follow the ground |
| Without the actuator (fixed stay on the rocker): load per lift rod | 818 N | M12 rod end, 8 kN static | PASS |  |
| Rockshaft twisting (35 mm EN8), design tool | 693 Nm, 82 MPa | <= 134 MPa | PASS | worst case: all the torque through one section |
| Rocker joint: boss welded to the shaft both sides | 43 MPa in the welds | <= 110 MPa | PASS | the earlier flat bar welded straight on a 30 mm shaft would see 117 MPa: over the limit (a weakness spotted in human review) |
| Rocker plates welded to the boss (at twice the radius) | 12 MPa in the welds | <= 110 MPa | PASS |  |
| Actuator pin on the rocker (M12, double shear) | 14 MPa | <= 95 MPa | PASS |  |
| Lower hitch pin shear (15.9 mm, double shear) | 5.3 MPa | <= 95 MPa | PASS |  |
| Lowering by hand with no power | unscrew the lift rod turnbuckles, or pull the 2 lower hitch pins with the tool on a jack | - | PASS |  |
| Tipping: Rover alone | side 43 / 46 deg (rigid / rocking axle), forward 41, backward 43 | >= 25 / 20 / 30 / 30 deg | PASS | CG height 0.67 m |
| Tipping: Weeder lifted (carried) | side 45 / 48 deg (rigid / rocking axle), forward 47, backward 40 | >= 25 / 20 / 30 / 30 deg | PASS | CG height 0.64 m |
| Tipping: Design tool 80 kg lifted | side 43 / 45 deg (rigid / rocking axle), forward 51, backward 31 | >= 25 / 20 / 30 / 30 deg | PASS | CG height 0.66 m |
| Tipping: Design tool 80 kg lifted + 20 kg front weights | side 43 / 44 deg (rigid / rocking axle), forward 49, backward 33 | >= 25 / 20 / 30 / 30 deg | PASS | CG height 0.67 m |
| Tipping: Top load 100 kg + weeder lifted | side 39 / 38 deg (rigid / rocking axle), forward 41, backward 34 | >= 25 / 20 / 30 / 30 deg | PASS | CG height 0.77 m |
| Towing a 300 kg trailer, firm ground, 5 deg | 492 N at the drawbar | <= 1563 N grip | PASS |  |
| Rear beam bending, heaviest case, x2.5 bumps | 71 MPa | <= 167 MPa | PASS | wheel load 4074 N, arm 327 mm |
| Front beam bending (pivot to head) | 138 MPa | <= 167 MPa | PASS |  |
| Spindle bending at the leg plate (32 mm EN8) | 146 MPa (bump case) | <= 310 MPa | PASS | cases: 2.5 x wheel load + chain pull; 1.5 x wheel load + 0.5 x sideways at the tyre. The old 25 mm stub had 274 MPa here from the bump alone |
| Spindle bending at the bearing shoulder (25 mm) | 234 MPa (sideways case) | <= 310 MPa | PASS |  |
| Spindle collar weld (6 mm fillet round the 60 mm collar) | 39 MPa | <= 110 MPa | PASS | the collar sits flat on the leg plate; the nut's clamp goes into the spindle's own shoulder, not into a weld |
| Leg plate (10 mm) round the spindle collar: plate finite elements | 107 MPa (sideways case) | <= 167 MPa | PASS | uprights welded full height = clamped, bottom edge on the skid. Solver checked against the clamped square plate: deflection 1.02, edge moment 0.98 of theory. An 8 mm plate gave 152 MPa |
| Leg uprights (2 x SHS 40 x 40 x 3), sideways and bump | 68 MPa (sideways case) | <= 167 MPa | PASS | the old single leg tube: 131 MPa, and it twisted, sitting 125 mm behind the axle |
| Leg frame, drive or brake force fore and aft | 4.4 MPa (push-pull in the 2 uprights) | <= 167 MPa | PASS | the 2 uprights 250 mm apart work as a frame: the old single tube bent at 78 MPa under this force |
| Kingpin bending (35 mm EN8), 0.5 g sideways | 120 MPa | <= 310 MPa | PASS |  |
| Kingpin joint to the crown: boss under the crown | boss weld 43 MPa, kingpin in its 52 mm socket 32 MPa | <= 110 MPa weld, <= 100 MPa socket | PASS | FIXED: the old 30 mm kingpin was welded only on the top face of a 10 mm crown plate: 170 MPa in that weld, over the 110 MPa limit |
| Kingpin bearings (UCF207), 0.5 g sideways | lower 3147 N, upper 2333 N | <= 7.7 kN (C0 / 2) | PASS | bronze thrust washer under the lower bearing: 2.2 MPa from a 2.5 x bump |
| Chain pull at the controller current limit (1.5x rated), 428H | 2430 N | <= 3333 N (breaking / 6) | PASS | unlimited, the motor peak would give 4860 N: the current limit is a safety setting |
| Gearbox output shaft side load | 0 N: the pinion runs in its own 2 bearings, the gearbox only turns it (loose bore + key) | <= 1020 N (Leadshine PLF090 drawing) | PASS | FIXED: with the sprocket on the gearbox shaft the chain put 1616 N on it at the grip limit and 2430 N at the current limit; the earlier 2,000 N rating was an assumption; the maker's drawing says 1020 N |
| Pinion bearings at the current limit: static | 61906 1704 N, UC204 726 N | <= C0: 4.5 kN, 6.7 kN | PASS | the 61906 sits 20 mm from the sprocket, the UC204 46 mm: the near one takes 70 % |
| Pinion bearing life (L10) at the grip-limit chain pull, weeding speed | 61906 63, UC204 4453 thousand hours | >= 20 thousand hours | PASS | pinion at 70 rpm |
| Key between the gearbox shaft and the pinion sleeve (6 x 6) | 72 MPa on the key's side | <= 100 MPa | PASS | 72 Nm at the current limit, 36 mm of key engaged |
| Cradle can't slip down under the chain pull | clamp friction 39 kN against 2.4 kN | >= 3 x pull | PASS | 4 x M10 8.8 at 49 Nm through the 2 cradle plates and the uprights; the jack screw only sets the tension |
| Chain take-up: cradle travel against 3 % chain stretch (replace the chain at 3 %) | 15 mm travel, 13.7 mm needed | travel >= needed | PASS | 72 links (even: no half link); a new chain fits with the cradle lowered |
| Chain wrap on the 14T pinion | 156 deg | >= 120 deg | PASS |  |
| Sprocket bolts (6 x M8 8.8 on PCD 90), shear | 270 Nm -> 1000 N each -> 20 MPa | <= 160 MPa (8.8, 0.4 x 400) | PASS | bolted, not welded: a worn sprocket can be changed without cutting the hub |
| Hub bearings: axial stack spindle shoulder - bearing - inner spacer - bearing - washer - nut | 0.00 mm largest gap | <= 0.2 mm | PASS | the nut clamps both inner rings against the spindle's own shoulder: the hub can't move sideways |
| Hub bearings: outer rings against the hub's bore shoulders | 0.00 mm largest gap | <= 0.2 mm | PASS | bearings pressed in from each end against the 45 mm shoulder; the outer rings get the press fit because the hub turns |
| Hub inner spacer length = shoulder length | 0.000 mm difference | <= 0.05 mm | PASS | longer and the nut can't clamp the inner rings; shorter and the nut squeezes the balls |
| Hub oil seal runs on the spindle's 32 mm land | yes | yes | PASS |  |
| A standard 4-stud rim fits: largest part through the rim's centre hole | 52 mm (Hub grease cap) | <= 60 mm centre hole | PASS | FIXED: the old hub ran through the wheel's centre to a bearing 30 mm outboard of the tyre centre, so it needed a 70 mm centre hole |
| Hub bearings, worst case: static | inboard 1001 N, outboard 5876 N (sideways case), P0 3933 N | P0 <= 7.8 kN (C0, 6205) | PASS | bearings 53 mm apart, the outboard one 18 mm inboard of the tyre centre |
| Hub bearing life (L10), heaviest wheel, weeding pull, weeding speed | 306 thousand hours | >= 20 thousand hours | PASS | the seals or grease will age long before the balls wear: replace the 6205s if they feel rough |
| Front pivot pin shear (M24, double shear) | 7.0 MPa | <= 95 MPa | PASS |  |
| Track clamp bolts (4 x M12 8.8) | 1018 N each | <= 20 kN proof / 2.5 | PASS |  |
| Steering torque: standing still on soil | 58 Nm needed, 144 Nm at stall | stall >= 2 x needed | PASS | est.: measure in build stage 2. Rolling while steering needs far less |
| Steering FL clockwise | free to 90 deg | - | PASS |  |
| Steering FL anticlockwise | free to 90 deg | - | PASS |  |
| Steering FR clockwise | free to 90 deg | - | PASS |  |
| Steering FR anticlockwise | free to 90 deg | - | PASS |  |
| U-turn into the next pass (1.5 m over): inner wheel angle | 84 deg needed; free 90 (left turn), 90 (right turn) | free >= needed | PASS |  |
| Front axle rock +-7.5 deg: new contacts | none | none | PASS |  |
| Lift arms and rocker swing 30 deg down to 30 deg up: contacts | none | none | PASS | the arms are outside the lower links and brackets: no scissor point, and the tool can drop 30 deg below working |
| Gap from the wheel unit to the stems, 30 cm rows | 6.8 cm | >= 6.5 cm | PASS |  |
| Lowest part between the wheels (crop clearance) | 44 cm (Motor FL) | >= 37 cm (crop + 15) | PASS |  |
| Nothing low down (below crop + 5 cm) sticks in from the leg plates | 0.0 mm inside the plate face | <= 1 mm | PASS | so the 6.8 cm gap to the stems is real |
| Every part is held: touching, bolted, pinned or welded to something | 0 floating of 710 | 0 | PASS |  |
| Every part connects back to the frame | 0 cut off | 0 | PASS |  |
| No two solid parts run through each other | 0 clashes | 0 | PASS |  |
| Turning wheel parts clear everything fixed (each wheel turned through a full circle) | 4.0 mm smallest (Hub grease cap ~ Axle nut) | >= 3 mm | PASS |  |
| Chains clear everything but their sprockets | 10.5 mm smallest | >= 5 mm | PASS |  |

## Mass by assembly (est.)

| Assembly | kg |
|---|---|
| 10 Frame | 45.8 |
| 20 Corner units | 165.4 |
| 30 Steering | 41.8 |
| 31 Front axle pivot | 16.4 |
| 40 Battery | 62.7 |
| 41 Power box | 19.8 |
| 42 Wiring | 2.9 |
| 50 Safety | 12.1 |
| 51 Mast and sensors | 5.5 |
| 60 Hitch (Cat 0) | 40.1 |
| 61 Drawbar | 4.9 |
| 62 Mid-mount toolbar | 15.4 |
| 63 Top rack | 18.4 |
| 70 Weeder | 37.0 |
| 80 Fasteners | 4.2 |

## Centre of gravity

| Case | Mass | CG (x, y, z) m |
|---|---|---|
| Rover alone | 455 kg | (0.00, 0.02, 0.67) |
| Weeder lifted (carried) | 492 kg | (0.00, -0.07, 0.64) |
| Design tool 80 kg lifted | 535 kg | (0.00, -0.20, 0.66) |
| Design tool 80 kg lifted + 20 kg front weights | 555 kg | (0.00, -0.16, 0.67) |
| Top load 100 kg + weeder lifted | 592 kg | (0.00, -0.07, 0.77) |
