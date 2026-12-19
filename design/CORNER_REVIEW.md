# Farm Rover V3: corner unit review

The corner unit (leg, wheel, drive and steering head) carries every load and all the drive torque, so it was reviewed part by part: what each part does, how it moves, and what force and torque it carries. It was also simulated in Solid Edge and compared with robots on the market. The review found 7 faults in the earlier design; all fixes below are in the model.

**How it was checked**, with 4 methods that don't depend on each other:

1. **91 design checks** ([DESIGN_CHECKS.md](DESIGN_CHECKS.md)), now with the corner's load cases. All pass at tracks 0.90, 1.26 and 1.50 m.
2. **A joint audit of the whole model**, run with the checks. It tests every pair of parts: does each part touch what holds it, does anything pass through anything, does every turning part clear what stands still.
3. **A plate finite-element solver**, written for this project, for the plate that carries the wheel. Before use, it was checked against the textbook clamped-plate result (within 2 %).
4. **A motion study in Solid Edge.** Solid Edge itself turned the wheel, slid the drive cradle and steered the front corner, and checked every step with its own interference checker on the exact solids.

## 1. What was wrong with the old corner

| # | Fault | How bad | Found by |
|---|---|---|---|
| 1 | **The foot plate carrying the wheel would have bent.** The 25 mm stub axle was welded through an 8 mm plate that was held only along one 40 mm strip, on the single leg tube 125 mm away | **About 445 MPa** on a 2.5 × bump. Mild steel yields at 250 MPa. It bends on the first hard bump; under everyday loads (about 180 MPa) the weld cracks | Plate finite elements |
| 2 | **The gearbox output was overloaded.** The 14T sprocket sat on the gearbox shaft, so the full chain pull hit the gearbox's output bearings | 1,616 N at the grip limit and 2,430 N at the current limit. The maker's limit is **1,020 N** (Leadshine PLF090 drawing). The 2,000 N in the old checks was an assumption, and it was wrong | Datasheet |
| 3 | **The kingpin-to-crown weld was too weak.** The 30 mm kingpin was welded only on the top face of a 10 mm crown plate | 170 MPa in the weld at 0.5 g sideways, against a 110 MPa limit | New check |
| 4 | **The hub needed a special wheel.** The hub ran through the wheel's centre to a bearing 30 mm beyond the tyre centre | Needed a 70 mm rim centre hole. Standard 4-stud rims have 60 or 67 mm, so a bought wheel would not fit | New check |
| 5 | **The leg twisted.** One tube 125 mm behind the axle line: every wheel load also twisted it | 131 MPa bending + twist; 78 MPa from the brake force alone | Checks |
| 6 | **Parts held by words only** across the rover: the chain tensioner bracket, the leg skids, the bumper and its switches, the horn, the wheel chocks, the beacon, the lift actuator motor, the stowed drawbar, the mast fittings, the power-box parts (a plate floating 3.5 mm above the box floor) | 21 parts touched nothing; 54 more were not connected back to the frame | Joint audit |
| 7 | **Solids running through each other**: the chain cover through the hub, the steering motor through its own plate, the angle sensor through its cover, the E-stop buttons into their boxes, the guard standoffs in the lift arm's swing | 55 clashes | Joint audit |

## 2. The new corner unit

![Corner, cover off](../docs/img/corner_open.jpg)

**The load path, from the ground up:** tyre → rim → hub flange → hub → 2 bearings → spindle → leg plate → 2 uprights → pad → beam.

**The drive path:** motor → brake → gearbox → key → pinion sleeve on its own 2 bearings → 14T → chain → 42T → sprocket flange → hub.

| Part | Its job | How it moves | Worst load and result |
|---|---|---|---|
| **2 uprights**, SHS 40 × 40 × 3, 250 mm apart | Carry the wheel up to the beam; the chain runs between them, so the leg is also the chain case | Fixed | 68 MPa at 0.5 g sideways (limit 167). Brake force: 4 MPa, because the 2 uprights work as a frame. Crush tubes at the bolt holes |
| **Leg plate**, 10 mm, welded full height to both uprights and to the skid | Carries the spindle | Fixed | **107 MPa** round the collar, by plate finite elements (limit 167). The old foot plate: 445 MPa |
| **Spindle**, EN8, one turned part | The wheel's fixed axle. Its 60 mm collar sits flat on the plate; its own shoulder takes the nut's clamp, so no clamp load passes through a weld | Fixed | 146 MPa at the plate (32 mm), 234 MPa at the bearing shoulder (25 mm). Limit 310. Weld round the collar: 39 MPa |
| **Hub**, turned from mild steel bar (not cast iron, because it is welded) | Carries the wheel and the 42T sprocket on 2 × 6205 | Turns | Bearings: worst P0 3.9 kN against 7.8 kN; life about 306,000 h. Both bearings now sit inboard of the wheel's mounting face |
| **Wheel** | Standard 4-stud steel rim, 60 mm centre hole | Turns | Only the 52 mm grease cap passes through the centre hole |
| **Drive cradle**: 2 plates sandwiching the uprights, 2 webs, a top strip | Carries the gearbox, motor and brake; slides up the uprights to tension the chain | Slides ±15 mm | A jack screw sets it; 4 × M10 lock it. Clamp friction 39 kN against a 2.4 kN chain pull. Travel 15 mm against 13.7 mm needed for 3 % chain stretch |
| **Pinion sleeve** + 61906 + UCFL204 | Carries the 14T sprocket on its own 2 bearings, one each side. The gearbox shaft only turns it, through a key in a loose bore | Turns | Gearbox side load: **0 N** (was 1,616 N). Bearings: 1.7 kN against 4.5 kN; life 63,000 h. Key: 72 MPa |
| **Gearbox** PLF090 25:1, **motor**, **brake** | Drive; the brake holds with no power | Turns | Its spigot locates it in an 80 mm bore in the cradle plate |
| **Chain**: 428H, 72 links (even, so no half link) | 3:1 down the leg | Runs | 2,430 N at the current limit, against 3,333 N. 156° wrap on the 14T. Clears every part 10.5 mm or more |
| **Outer cover** + rubber lip ring | Closes the chain case | Fixed | The lip rubs on the hub. The cradle's rubber skirts cover the gap above it |
| **Kingpin** 35 mm (was 30), through the crown and a 60 mm boss | Steering axis, over the tyre centre | Turns ±90° | 120 MPa (limit 310). Boss weld 43 MPa. A circlip keeps the corner from dropping out when its wheel hangs free |
| **2 × UCF207** (were UCF206), on a 60 × 60 head stub | Kingpin bearings | Fixed | 3.1 kN at 0.5 g sideways, against 7.7 kN. The 12 mm bottom plate is tapped, so no nuts sit under the beam |

![Section through the axle and pinion](../docs/img/corner_section.jpg)
![Section through the steering head](../docs/img/steer_section.jpg)

## 3. The simulations

**Joint audit** (Blender, all 710 parts): 0 parts floating, 0 cut off from the frame, 0 clashes. Each wheel was turned through a full circle: the closest it comes to anything fixed is 4 mm (grease cap to axle nut). Bolts, pins and shafts may pass through plates, because holes are not cut in the model.

**Plate finite elements** (Mindlin plate, 4-node elements):

| Plate | Worst stress round the spindle collar |
|---|---|
| Old foot plate, 8 mm, held on one side | **about 445 MPa: fails** |
| New leg plate, 8 mm, held both sides | 152 MPa |
| **New leg plate, 10 mm (built)** | **98–107 MPa** |
| New leg plate, 12 mm | 68 MPa |

**Solid Edge motion study.** Solid Edge moved the parts and checked every step on its exact solids: 3,324 checks in 159 s.

| Motion | Steps | New collisions | Sanity test (must collide) |
|---|---|---|---|
| Rear wheel turns a full circle | 23 | none | wheel pushed 30 mm into the leg: 27 collisions found |
| Drive cradle slides through its chain-tension travel | 6 | none | cradle pushed 40 mm down: 15 found |
| Front corner steers from −90° to +90° | 19 | none | corner pushed 50 mm up: 22 found |

**Solid Edge also caught a fault the mesh model missed.** It refused to build the new pinion sleeve: the gearbox-shaft bore ended exactly where the bearing journal started, leaving zero wall. Fixed: 7 mm of solid metal now sits between them.

**Solid Edge stress analysis.** A linear static study of the leg plate (2.5 × the heaviest wheel load, 3,890 N on the spindle end) is set up as the next cross-check of the plate finite-element result. It has not been run yet.

## 4. Compared with robots on the market

| Robot | Wheel drive | Brake | Weight / payload | What we take from it |
|---|---|---|---|---|
| **farm-ng / Bonsai Amiga** | A motor with a 1:30 reduction in each wheel, 250 W, about 44 V; skid steer. Track set by sliding clamped forks on crossbars | **None**: with power off the wheels roll freely, and the maker says to chock on slopes | about 150 kg / 450 kg | Our clamp-and-pin track is the same idea. **Our spring brakes are a real advantage** |
| **Saga Thorvald** | 4WD/4WS modules on a frame; can run as 2-wheel differential | n/a | 180 kg / 250 kg | Identical bolt-on corner modules, as ours |
| **Naïo Oz** | Small electric weeder, 47–62 cm wide, GNSS RTK | n/a | 150 kg; about 1,000 m²/h, up to 8 h | Narrow in-row tool carrier: different job (it weeds between rows; ours straddles 4) |
| **FarmDroid FD20** | 2 × 400 W motors; 1,560 W of solar panels; works at walking pace or slower | n/a | 900 kg; up to 950 m/h; 3 m wide | Solar roof and slow, all-day work |
| **Pelonis AgroWheel** | A bought in-wheel drive, up to 200 Nm peak | n/a | n/a | An option for a V4 (see idea 6) |
| **Indian**: FarmRobo iMog (90 Ah LFP, radio control), AgMove Guardian rover, Gardro (₹30,000 weed-detecting robot) | Battery rovers for spraying, intercultivation and scouting | n/a | n/a | No one sells a 30 cm-row straddle weeder at this size: the gap this design aims at |

**The main design choice compared.** Most small robots put the motor in or right at the wheel, with no chain. That means fewer parts, but the motor sits low in the mud and the wheel unit gets wider. In 30 cm groundnut rows our wheel unit is 16 cm wide low down, and the motor sits 44 cm up, above the crop. For this crop, our layout is the right one.

## 5. Ideas, research level and beyond (best value first)

1. **Make the rover measure its own field.** Each controller's current is the wheel torque (calibrated on a torque arm), and the 4 wheel speeds against the ground speed give slip. Log both and the rover becomes a traction test rig: real draft per sweep instead of the ×1.7 estimate, and a traction curve for the actual soil. Everything else is sized on that number.
2. **Electronic draft control, as on a tractor.** Ferguson's hydraulic hitch held the plough's pull steady by raising or lowering it. We can do the same with motor current and the lift actuator: when the pull or the slip rises, lift the sweeps 1 cm. Even depth, no wheel spin, no new parts, just software.
3. **Slip-aware traction.** With 4 independent wheels and an IMU, catch a slipping wheel within a tenth of a second and give its torque to the others. Thorvald-class research robots do this.
4. **A solar roof.** 2 × 200 W panels on the top rack (it carries 100 kg) give about 1.6–2 kWh a day in Indian sun, about 1 extra hour of weeding, and shade for the battery. FarmDroid works mostly on solar.
5. **A folded sheet-metal leg.** A laser-cut, press-braked 3 mm box (chain inside) in place of 2 tubes, a plate and a cover: about 4 kg lighter per corner, stiffer, fewer welds. Laser cutting is cheap in India now. That would give the mass margin back (see section 6).
6. **An in-wheel drive for a V4.** A bought gear-hub drive (AgroWheel-class, 200 Nm peak) would delete the chain, cradle and pinion: about 10 parts per corner. It only wins if one fits inside the 8 in rim, is no wider than about 110 mm, and gives 140 Nm or more continuous. Watch the market.
7. **Design for fatigue from real data.** Put a phone (it has an accelerometer) on a leg during test drives, count the bumps, and check the 2 weld details that matter (collar and kingpin boss) for a 10-year life.
8. **Sell the corner unit.** If it works, a bolt-on, braked, chain-down drive corner for 30 cm rows is a product in itself, for other builders and for carts.
9. **Bold ones:**
   - **Bullock mode:** an eye on the drawbar so a pair of bullocks (70–100 kgf) can tow it home with the chains off (it needs 36 kgf).
   - **Inch-worming through mud:** NASA's test rovers crawl through soft soil by moving their wheels one at a time. With a sliding front beam, ours could too.
   - **A laser or electric weeding head** on the mid toolbar, once the camera can see the weeds.

## 6. What it cost, and what is still open

- **Cost:** about ₹2.82–4.92 lakh in total (est.), up about ₹7–20k for the extra bearings, steel and lathe work. See [COST_ESTIMATE.md](COST_ESTIMATE.md).
- **Mass: 455 kg, right at the limit.** Above 456 kg the motors can no longer pull as hard as the tyres grip on soft soil. To get there the design trimmed the crowns (290 → 160 mm wide), the pads (10 → 8 mm), the cradle plate (11 → 8 mm), the uprights (4 → 3 mm wall) and the top rack (SHS 30 × 30 × 2.5). Idea 5 (a folded sheet-metal leg) would give real margin back. Don't add fixed ballast.
- **Confirm before buying:**
  - the 25:1 PLF090's output shaft (20 × 40 mm with a 6 mm key) and its 80 mm spigot: the sleeve and cradle plate are made to fit them;
  - the tyre's load rating at the working pressure: a rear wheel carries up to about 183 kg with an 80 kg tool;
  - the rim's centre hole (60 mm or more) and its stud pattern.
- **Not calculated:** fatigue life (the checks are static, with a 2.5 × bump factor), the weld-toe peak stress, and the Thorvald paper's drive details (not available).

## Sources

- [farm-ng Amiga mechanics](https://amiga.farm-ng.com/docs/hardware/mechanics), [electronics](https://amiga.farm-ng.com/docs/hardware/electronics), [Bonsai Amiga Max sheet](https://bonsairobotics.ai/wp-content/uploads/2025/10/Amiga-Max_10.25.pdf)
- [Saga Robotics Thorvald](https://www.agriculture-xprt.com/products/autonomous-modular-agriculture-robot-721242)
- [Naïo Oz](https://www.naio-technologies.com/en/oz-robot/)
- [FarmDroid FD20 factsheet](https://hemp.cals.cornell.edu/files/2023/09/Factsheet-FD20-USA_web.pdf), [FD20 manual excerpt](https://manualshive.com/en/manual/farmdroid/fd20/545267?page=24)
- [Pelonis AgroWheel](https://www.pelonistechnologies.com/products/motion-control/agrowheel-drive)
- [Leadshine PLF090 drawing (Ocean Controls)](https://oceancontrols.com.au/files/datasheet/lea/MOG-002.pdf)
- [FarmRobo iMog](https://futurefarming.com/tech-in-focus/autonomous-semi-autosteering-systems/farmrobo-imog-autonomous-multipurpose-robot-designed-for-small-scale-farming-operations), [AgMove Robotics](https://yourstory.com/2026/08/agmove-robotics-farm-rovers), [Gardro](https://cdn.tractornews.in/news/gardro-an-affordable-weed-detecting-robot-offers-help-to-kerala-farmers)
- [Trailer wheel 4.80/4.00-8, 4 × 100 PCD, 60 centre](https://trailertek.com/4-80-4-00-8-4-on-100mm-pcd-wheel-assembly)
