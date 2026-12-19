# Farm Rover V3: Design decisions

How the drive, steering and tyres were chosen. Prices are Indian listings from November 2026; **est.** marks estimates.

## 1. What the reference machines do

| Machine | Weight | Drive | Steering | Lesson for this design |
|---|---|---|---|---|
| farm-ng Amiga (USA) | 113–160 kg, 450 kg payload | 4 geared hub motors on a CAN bus | Skid | Bolt-together frame, adjustable track, 61 cm clearance. Light draft work only |
| Naïo Oz (France) | 150–160 kg | 4 × 250 W at 24 V | Skid | Many tools on one interface; weights added for pulling |
| Garden tractors | 250–400 kg | 2-wheel drive, heavy rear axle | Ackermann | The Category 0 hitch standard |
| Earlier versions of this rover | 139 / 330 kg | 4 wheels, chain | Front wheels on kingpins | Skid turns dig into tilled black soil; a front axle on a centre pivot keeps all 4 wheels down |

What they share: 4-wheel drive, one motor per wheel, a standard tool interface, and weight for pulling.

## 2. The load every option must meet

For a 350 kg rover on 4.00-8 lug tyres (20.5 cm radius), at 0.5 m/s:

| Case | Drawbar pull | Total push at the tyres | Torque per wheel | Mechanical power |
|---|---|---|---|---|
| Typical soil | 531 N | 1,389 N | 71 Nm | 0.70 kW |
| Hard soil (design, continuous) | 903 N | 1,761 N | **90 Nm** | 0.88 kW |
| Grip limit (peak) | 1,200 N | 2,058 N | **105 Nm** | 1.03 kW |

- **Grip with 4 driven wheels:** 0.35 × 350 kg ≈ 1,200 N.
- **Grip with only the rear wheels driven** (60 % of the weight): 720 N, below the 903 N design pull. So **4-wheel drive is needed**.

## 3. Drive options

| | A1: brushless motor + planetary + chain, per wheel | A4: wheelchair gearmotor + chain, per wheel | B: 2 e-rickshaw axles + chain drops | C: 4 geared hub motors |
|---|---|---|---|---|
| Torque per wheel, continuous | **Pass, with margin** | Pass, 1.4× | **Fail to marginal** (72–108 Nm) | **Fail** (60 Nm) |
| Efficiency (est.) | About 78 % | About 65 % | About 75 % | About 80 % |
| Zero-power hold | Add-on spring brake | Built in, with a tow lever | Drum brakes with a cable | None |
| One wheel slipping | Others keep pulling | Others keep pulling | **Open differential: the axle loses its pull** | Others keep pulling |
| Indian supply | Motor yes; gearbox by quote | Mostly imported | Excellent, cheapest | Imported |
| Welder-buildable | Yes | Yes | Needs 2 chain stages | Simplest |

- **Why B fails:** an e-rickshaw motor is made for 25 km/h. At weeding speed it turns at a third of its speed, and even with a 5:1 chain it gives about 72 Nm per wheel against 90 Nm needed. The open differential also sends the power to whichever wheel slips.
- **Why C fails:** the best agricultural hub motor found gives 60 Nm continuous. That suits light tools, not a weeder in black soil.

**Chosen: A1.** It was later refined to a 660 W motor with a 25:1 gearbox and a 14/42 chain (75:1), and the pinion was moved onto its own bearings (see [CORNER_REVIEW.md](CORNER_REVIEW.md)).

## 4. Steering options

| | S1: each front wheel steered by its own motor | S2: tie rod + 1 actuator (Ackermann) |
|---|---|---|
| Max wheel angle | 90° | About 50–55° |
| Smallest turn (middle of the rear axle) | 0.75 m radius | About 1.35–1.45 m radius |
| Turn into the **next** pass | Yes, one U-turn | No: skips a pass, or a 3-point turn |
| Headland needed (est.) | About 2.4 m | About 3.0–3.2 m |
| Wheels kept in step by | Software reading 2 angle sensors | Steel tie rod |
| Ready for autonomy | Best: any path, tightest turns | Good: same as a car or tractor |

**Chosen: S1**, because headlands are often cross-sown and short, and a tight U-turn straight into the next pass saves both space and plants. It was later made cheaper: a sealed 24 V worm gearmotor (wiper type) with a 4:1 chain per wheel replaced a brushless motor, gearbox and controller, saving about ₹45,000–50,000 while staying self-locking.

## 5. Tyres

| | 4.00-8 lug (power weeder) | 5.00-12 lug (power tiller) | 90/100-10 scooter |
|---|---|---|---|
| Diameter | About 41 cm (est.) | 52.8 cm | 43 cm |
| Tread | Deep lugs for soil | Deep lugs for soil | Road tread |
| Gap to stems in 30 cm rows | About 7 cm | About 6 cm: **too tight** | 8 cm |
| Torque needed per wheel | 90 Nm | 116 Nm (29 % more) | 95 Nm |

**Chosen: 4.00-8 lug tyres.** They grip soil, fit 30 cm rows and need the least torque. The exact size and load rating still need confirming with a dealer.

## 6. Corner unit layout

A first layout used two plates with flange bearings on the wheel axle, but a width check showed it would be 24 cm wide, leaving only 3 cm to the stems in 30 cm rows. So the wheel is carried the way a motorcycle wheel is: a **fixed spindle**, a **hub on 2 bearings** turning on it, and the **big sprocket bolted to the hub**. The unit is about 16 cm wide low down, leaving about 6.8 cm to the stems.

## Sources

- [farm-ng Amiga (ROS robots page)](https://robots.ros.org/farm-ng-amiga/)
- [Naïo Oz on agtecher](https://agtecher.com/product/naio-oz)
- [Category 0 hitch measurements (TractorByNet)](https://tractorbynet.com/forums/threads/cat-o-measurements.1361), [3-point hitch dimensions table](https://www.fridayparts.com/blog/3-point-hitch-standard-dimensions)
- [OZO agricultural hub motor, 60 Nm continuous](https://ozo-electric.com/en/agricultural-construction-wheel-motors/991481-agriculture-electric-wheel-500w-universal-brushless-motor.html)
- [UCFL205 datasheet (INA)](https://uk.misumi-ec.com/pdf/ds/INA1/INA1_F0002790472_EN.pdf)
- [MRL 5.00-12 power tiller tyre](https://www.moglix.com/mrl-12-inch-500-12-mrt-302-m93-power-tiller-rt-tyre-tube/mp/msnnkqgdemzz9x)
