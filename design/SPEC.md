# Farm Rover V3: Specification

> **Status: concept design.** Nothing here has been built or tested. Figures marked **est.** are engineering estimates that the staged build tests would have to confirm. See [OPEN_ISSUES.md](OPEN_ISSUES.md).

![Farm Rover V3 in groundnut rows](../docs/img/hero.jpg)

## What it is

A 4-wheel-drive electric field rover that straddles crop rows and carries tools on a standard hitch. Its first job is weeding groundnut, 5 lines per pass. It is designed to be driven by remote control first, with the sensors, mounts and power in place for a computer to drive it later (see [IDEAS.md](IDEAS.md)).

## Main figures

| Item | Value |
|---|---|
| Size | 2.46 m long with the weeder, 1.36 m wide over the tyres at the groundnut setting, 1.25 m to the rack top (mast 1.75 m, lifts out) |
| Weight | Rover about 455 kg, weeder about 37 kg (est.). That is the most the motors can use on soft soil, so no fixed ballast is added |
| Track | Adjustable 0.90–1.50 m in 50 mm steps; 1.26 m for groundnut in 30 cm rows |
| Wheelbase | 1.20 m |
| Crop clearance | 44 cm under the motors; 6.8 cm from the wheel units to the stems in 30 cm rows |
| Tyres | 4.00-8 lug (power weeder type), about 41 cm tall |
| Drive | 4 × 48 V 660 W brushless motors, each with a 25:1 planetary gearbox and a 14/42 tooth 428H chain: 75:1 overall |
| Wheel torque | 138 Nm continuous at each wheel; weeding hard soil needs about 103 Nm |
| Pull | Tyres grip about 1,560 N; the weeder needs about 903 N in hard soil (est.): margin 1.7 ×. Not for wet clay |
| Speed | 0.5 m/s weeding, 0.86 m/s (3.1 km/h) top speed |
| Brakes | Spring-applied, on every drive motor: on whenever power is off |
| Freeing a wheel | No free-wheel clutch: the sprocket bolts to the hub. Short pushes: release the brakes (lockable levers). Long tow: take that wheel's chain off |
| Steering | Front wheels, each on its own kingpin, turned through a 4:1 chain by a sealed 24 V worm gearmotor (wiper type), 90° each way, self-locking. U-turns straight into the next pass |
| Front axle | Rocks ±8° on a centre pin, so all 4 wheels stay on the ground |
| Battery | 51.2 V 100 Ah LiFePO4: about 2.6 h of weeding, about 1.5 acres per charge (est.) |
| Charging | Off-board 58.4 V 20 A charger: full in about 5.5 h. About 1.5 charges a day, so about 2.3 acres of weeding a day (est.) |
| Hitch | Category 0, 3-point, with ball-joint ends on all 3 links, check chains and a levelling screw: 15.9 mm pins, 508 mm lower spread. Lifts 36 cm with a 24 V 6,000 N self-locking actuator. Design tool weight 80 kg |
| Other tool mounts | 50 mm drawbar receiver, mid-mount toolbar between the axles, top rack with holes every 50 mm (100 kg) |
| Safety | 3 emergency stops, front bumper switch, radio cut-off, key isolator, main fuse, beacon, horn |
| Controllers | 4 e-bike sine-wave controllers for the drive (speed held per wheel from Hall pulses), 2 H-bridge drivers for the steering |
| Weather | Rain hoods on the motors, closed chain cases with skids, covered steering chains, roof sheet, fan-cooled IP65 power box |
| Ready for autonomy | Hall speed feedback from every wheel, steering angle sensors, mast with GPS plate and camera bar, spare space and 12 V in the power box, 48 V and 12 V implement sockets |

## Why it is built this way

| Choice | Reason |
|---|---|
| 4 identical bolt-on corner units | One spare fits any corner; one unit can be built and tested alone before buying four |
| Fixed spindle, hub on 2 bearings, sprocket bolted to the hub | Narrow enough for 30 cm rows. Standard wheel-hub layout (as on a motorcycle wheel): outer rings pressed against a shoulder in the hub bore, inner rings clamped with a spacer by a castle nut, oil seal and grease cap. Both bearings sit inboard of the wheel's mounting face, so a standard 4-stud rim fits |
| Leg = 2 uprights either side of the chain, a 10 mm leg plate carrying the spindle | The leg is also the chain case. It is symmetric about the axle, so the wheel load does not twist it. See [CORNER_REVIEW.md](CORNER_REVIEW.md): the earlier single-tube foot plate would have bent (about 445 MPa) |
| Motor, gearbox and brake on a cradle that slides up the uprights | Above the crop and the mud. A jack screw tensions the chain; 4 bolts lock it |
| Pinion on its own 2 bearings; the gearbox only turns it | The chain pull (up to 2.4 kN) would overload the gearbox's output bearing (1,020 N on the maker's drawing) |
| One motor per wheel | A slipping wheel does not take the pull away from the others, as an open differential would |
| Planetary gearbox, not worm, on the drive | About 78 % efficient against about 60 %: more hours per charge |
| Worm gearmotor on the steering | Holds the wheel angle with no power; one cheap sealed unit replaces a motor, a gearbox and a controller |
| Spring-applied brakes | Safe on a slope with a dead battery; planetary drives roll freely otherwise |
| Clamp-and-pin track adjustment | Changes crop in minutes with 2 spanners; no telescoping parts to rust solid |
| Category 0 hitch | Bought garden-tractor tools fit, and home-made tools are built to one standard |
| Self-locking lift actuator | Holds the tool up with the power off; no hydraulics to leak |
| Battery and power box between the axles | Loads both axles (52 % front, 48 % rear when empty), so no dead ballast is needed |
| Controller current limit at 1.5 × rated | Protects the chains and gearboxes; the motors could otherwise push 2 × more than the tyres can grip |

## Gallery

| | |
|---|---|
| ![Front quarter](../docs/img/front_quarter.jpg) | ![Side](../docs/img/side.jpg) |
| Front quarter, in groundnut rows | Side view |
| ![Corner unit](../docs/img/corner_unit.jpg) | ![Section through the corner unit](../docs/img/corner_section.jpg) |
| Corner unit: motor, gearbox and brake above the crop | Section through the axle and pinion |
| ![Steering](../docs/img/steering.jpg) | ![Category 0 hitch](../docs/img/hitch.jpg) |
| Front wheels steered for the U-turn (88° and 44°) | Category 0 three-point hitch with the weeder |

## Related documents

- [REQUIREMENTS.md](REQUIREMENTS.md): what the rover must do, with numbers
- [DESIGN_DECISIONS.md](DESIGN_DECISIONS.md): the drive, steering and tyre options compared
- [DESIGN_CHECKS.md](DESIGN_CHECKS.md): the 91 design checks and their results
- [CORNER_REVIEW.md](CORNER_REVIEW.md): the corner unit reviewed part by part
- [COST_ESTIMATE.md](COST_ESTIMATE.md): the estimated cost
- [IDEAS.md](IDEAS.md): what the platform could do next
- [OPEN_ISSUES.md](OPEN_ISSUES.md): what is not proven
