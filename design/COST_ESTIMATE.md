# Farm Rover V3: Cost estimate

Estimated cost to build one rover with the weeder, in Indian rupees. Prices come from Indian online listings in November 2026 where they exist, and are estimates otherwise. They are a planning range, not quotes.

| Group | Low (₹) | High (₹) |
|---|---:|---:|
| Drive and steering (4 motors, gearboxes, brakes, chains, 2 steering gearmotors) | 111,800 | 164,500 |
| Wheels and bearings | 13,200 | 46,480 |
| Battery and power (51.2 V 100 Ah LiFePO4, controllers, charger, wiring) | 72,480 | 123,550 |
| Control and safety (radio, E-stops, contactor, beacon) | 5,280 | 13,000 |
| Hitch and lift (Category 0 links, 6 kN actuator) | 20,315 | 40,220 |
| Weeder | 5,750 | 11,950 |
| Other bought parts, fasteners and small hardware | 3,705 | 16,360 |
| **Bought parts** | **232,530** | **416,060** |
| Steel, 299 kg + 10 % waste at ₹75–95 per kg | 24,708 | 31,296 |
| Welding, drilling, lathe parts, paint (est.) | 25,000 | 45,000 |
| **Total** | **≈ ₹2.8 lakh** | **≈ ₹4.9 lakh** |

The drive (motors, gearboxes, brakes) and the battery are 70–80 % of the bought parts, so supplier quotes for those two matter most.

## Cost cuts already in the design

| Change | Saves about (₹) | Why nothing is lost |
|---|---:|---|
| Steering by 2 sealed 24 V wiper-type worm gearmotors with a chain, instead of 2 brushless motors + 2 worm gearboxes + 2 FOC controllers | 45,000–50,000 | Still 90° each way and self-locking, with fewer parts. Torque to be proven by test |
| 4 e-bike sine-wave controllers instead of FOC controllers | 40,000–46,000 | At weeding speed the motors run where these controllers are smooth; FOC controllers can replace them one by one later |
| No free-wheel clutch: sprocket bolted to the hub | Several parts per wheel | Short pushes with the brakes released; long tows with the chain off |

## Further savings possible

| Change | Saves about (₹) | Trade-off |
|---|---:|---|
| Local-brand bearing units | 10,000–15,000 | Shorter life; easy to replace |
| Lower-priced LiFePO4 pack | 15,000–20,000 | Warranty and cell quality |
| Leave out the top rack, roof, mid toolbar and drawbar at first | 8,000–11,000 | Less shade for the battery and power box |
| An Indian-made 6,000 N actuator instead of an imported one | 8,000–15,000 | None, if stroke and force match |
