# Farm Rover V3: Requirements

What V3 must do, with numbers. Figures marked **est.** are estimates until measured.

## 1. Purpose

A small electric field rover that pulls and carries tools between and over crop rows. First job: weeding row crops in 30 cm rows. It must accept other tools later without changes to the rover. It is driven by remote control first, and by its own computer later.

## 2. Field and crop

| Item | Requirement | Why |
|---|---|---|
| First crop | A low row crop in rows 30 cm apart, weeded up to day 45 | Common on small farms, where weeding is still done by hand or by bullock |
| Other crops | Rows from 30 to 90 cm: maize, cotton, chilli, onion, pulses | One machine for several crops: adjustable track |
| Track (tyre centre to tyre centre) | Adjustable 0.90 to 1.50 m in 50 mm steps | Straddles several rows at once |
| Crop under the frame | At least 55 cm clear under the frame between the wheels | The first crop is about 22 cm tall; taller crops later |
| Gap from wheel unit to stems | At least 6.5 cm each side in 30 cm rows | Wheels run in the gaps without touching plants |
| Soil | Black clay, tilled; worked 2–5 days after rain | Typical black-soil fields in central and southern India |
| Slope | Works on 10°; holds parked on 15° with power off | Safety on uneven land |
| Headland | Turn straight into the next pass | Headlands are often cross-sown, so space is short and skid turns damage plants |

## 3. Performance

| Item | Requirement | Basis |
|---|---|---|
| Working speed | 0.5 m/s (1.8 km/h); transport faster | Weeding quality at walking pace |
| Drawbar pull, continuous | **900 N** (5 sweeps, 3 cm deep, hard soil) | ASABE D497 draft data × 1.7 field factor (est.) |
| Drawbar pull, peak | **1,200 N**, the grip limit of a 350 kg rover (0.35 × weight) | est. |
| Rover weight | At least 300–350 kg without tools | Needed for grip (est.) |
| Wheel torque | 90 Nm continuous, 105 Nm peak, per wheel at 23 rpm (4.00-8 tyre) | Calculated |
| Work per charge | At least 2.5 h of weeding; target 3 h | Half a working day per charge |
| Lift capacity at the hitch | 80 kg tool, plus soil suction, with a 1.5× margin | Allows heavier tools than the 37 kg weeder |
| Top load | 100 kg on the top rack (tank, crates) | Spraying and carrying |
| Towed load | 300 kg trailer on firm ground | Carrying harvest and inputs |

## 4. Behaviour at zero power

| Situation | Requirement |
|---|---|
| Parked, power off, 15° slope | Does not roll: spring-applied brakes |
| Dead battery in the field | Brakes can be released by hand; 2 people can push it on firm ground, or it can be towed |
| Power lost with the tool raised | Tool stays up: the lift actuator is self-locking |
| Power lost with the tool in the soil | Tool can be raised or unpinned by hand |
| Emergency stop pressed | Drive power is cut, brakes apply, steering holds its angle |

## 5. Attachments (standard interfaces)

| Interface | Standard | For |
|---|---|---|
| Rear 3-point hitch | **Category 0**: 5/8 in (15.9 mm) pins, 20 in (508 mm) lower spread; adjustable top link because mast heights vary between makers | Weeder, cultivator, planter, sprayer boom, ridger |
| Rear drawbar | 50 mm square receiver with a pin hole | Trailer, drag tools |
| Mid-mount toolbar | 50 × 50 toolbar clamped under the frame between the axles | Precision weeding in view of the camera |
| Top rack | Flat rails with a 50 mm hole grid | Spray tank, crates, solar panel |
| Implement power | 48 V 30 A and 12 V 10 A sockets at the rear and middle, switched and fused | Sprayer pump, seed metering |
| Implement signal | A spare sealed connector at the rear and middle | Computer control of tools |

## 6. Control and safety (hardware; software is later)

- Remote control: a hobby radio receiver into the controller.
- Each drive motor has a controller with speed feedback, so a computer can take over later with no rewiring.
- Steering angle sensor on each steered wheel.
- 3 emergency-stop buttons (rear, left, right), a radio cut-off and a front bumper switch, all acting on one main contactor.
- Battery isolator with a removable key, main fuse, and a pre-charge circuit for the controllers.
- Beacon light and horn when moving.
- Mounts ready for later: GPS mast, camera bar looking at the rows, a plate for a motion sensor, and a spare sealed box with 12 V power for a computer.

## 7. Build and service

- Buildable by a local welder with a chop saw, drill and grinder, from standard steel tube, flat bar and plate.
- Bearings are bolt-on flange units or standard hub bearings; no bored housings.
- The 4 wheel units are the same part and bolt on. One spare fits any corner.
- Parts from Indian suppliers where they exist.
- Protected against dust and rain: sealed boxes, cable glands, locking connectors.
- Grease points reachable without removing guards.

## 8. Not in V3

- The self-driving software and the camera and GPS units themselves (only their mounts and power).
- Ploughing (that needs a 600–1,000 kg machine).
