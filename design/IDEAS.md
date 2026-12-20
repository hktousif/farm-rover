# What the Farm Rover could do

Farm Rover V3 is designed as a **platform**, not a single-purpose weeder. The hardware for the ideas below is already in the design: wheel speed feedback, steering angle sensors, a mast with a GPS plate and camera bar, a mid-mount toolbar in the camera's view, a 100 kg top rack, switched 48 V and 12 V implement sockets, and a spare signal connector. The software is not written yet: these are ideas, ordered roughly by how soon they could follow.

## 1. AI-controlled self-driving, in stages

Autonomy comes in small, safe steps. The radio stays in the loop as an independent stop at every stage.

| Stage | What the rover does | What it needs |
|---|---|---|
| R1 Manual | A person drives it with a hobby radio (as an RC car) | Radio receiver, motor controllers |
| R2 Assisted | Cruise speed, heading hold, and a one-flick automatic U-turn at the row end | Wheel speed feedback, steering angle sensors, a motion sensor (IMU) |
| R3 Camera steering | Follows the crop rows by itself from a camera on the mast; the person only supervises | Camera, a small onboard computer, a row-detection model |
| R4 Supervised autonomy | Works a whole field, turning at headlands, while a person watches from the edge | RTK GPS for field boundaries, plus everything above |

Front-wheel steering with 90° wheel angles lets a computer plan any path, including a tight U-turn straight into the next pass, without skidding the tyres across the headland crop.

![Row-end U-turn](../docs/img/row_end_turn.gif)

*Rendered row-end U-turn of the current model: the inner front wheel steers 88° and the outer 44°, so the rover pivots on its inner rear wheel and no tyre slides; every wheel is driven at its own speed.*

## 2. Precision weeding

Today's weeder cultivates the gaps between rows with fixed sweeps. With a camera looking down at the mid-mount toolbar:

- **Plant-aware weeding:** a vision model tells crop from weed, and the toolbar's tools move in or out of the row so they work close to each plant without touching it.
- **Electronic draft control:** like a tractor's draft control, the rover watches its own motor current and wheel slip, and lifts the sweeps by a centimetre when the soil gets hard. Even depth, no wheel spin, no new hardware.
- **Future heads:** a laser or electric weeding head on the toolbar, once weeds can be found reliably. No soil disturbance and no chemicals.

## 3. Spraying and precision spraying

- **Spraying:** a tank on the 100 kg top rack, a boom on the 3-point hitch, and the pump on the 48 V or 12 V implement socket. At 0.5 m/s with a fixed speed, the dose per area stays even, which hand spraying cannot match.
- **Precision (spot) spraying:** the camera finds weeds or diseased leaves, and the computer opens only the nozzles above them. Spot spraying can cut chemical use substantially compared with blanket spraying, and keeps the operator away from the spray.
- **Variable-rate:** the dose follows a map (from scouting runs) instead of one rate for the whole field.

## 4. Crop scouting and field data

Every pass is a chance to measure the field:

- **Plant counts and gaps** after sowing, from the row camera.
- **Early disease and pest spotting**, with photos geo-tagged by GPS.
- **A soil hardness map:** motor current is wheel torque, and wheel speed against ground speed is slip. Logged together, the rover becomes a traction test rig that maps how hard the soil pulls, pass by pass.

## 5. More jobs on the same machine

| Job | How |
|---|---|
| Inter-row cultivation and earthing up | Ridger or cultivator on the Category 0 hitch |
| Sowing | Planter on the hitch, seed metering powered and controlled from the implement sockets |
| Carrying | 300 kg trailer on the drawbar, crates on the top rack |
| Other crops | Track adjusts from 0.90 to 1.50 m for rows of 30 to 90 cm: maize, cotton, chilli, onion, pulses |

## 6. Hardware ideas

- **Solar roof:** 2 × 200 W panels on the top rack could add about an hour of work a day and shade the battery.
- **Slip-aware traction:** 4 independent wheels plus an IMU can catch a slipping wheel within a tenth of a second and shift its torque to the others.
- **Folded sheet-metal legs:** laser-cut and press-braked legs would be lighter, stiffer and quicker to build than tube and plate.
- **The corner unit as a product:** a bolt-on, braked drive corner for narrow rows could serve other builders and farm carts.
- **Bullock mode:** a tow eye so a pair of bullocks can bring a stranded rover home with the chains off.
