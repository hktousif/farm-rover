# Status and open issues

**Status: concept design. Nothing has been built or tested.** The design passes its own 91 checks, but checks are calculations on a model. They are only as good as their inputs, and several inputs are estimates.

> **Safety:** this is a 450+ kg machine with steel tines and a powered lift. Do not build or operate it from these files without review by a qualified engineer.

## Known open issues

| Issue | Why it matters | How it would be settled |
|---|---|---|
| **No mass margin.** The rover is 455 kg against a 456 kg limit | Above 456 kg the motors can no longer pull as hard as the tyres grip on soft soil. Any added weight costs pulling power | Lighter legs (folded sheet metal) or a stronger motor |
| **Soil draft is estimated** (ASABE D497 data × 1.7 field factor) | Every motor, battery and grip figure is sized on it | A pull test with one tine and a scale in the real field |
| **Grip is estimated** (0.35 × weight) | Sets the pull the rover can deliver | A drawbar pull test on the real soil |
| **Groundnut plant sizes are estimates** | The 6.8 cm gap from wheel to stem depends on them | Measure plants at 20 and 40 days |
| **Will spin in wet clay** (grip margin 1.09×) | Weeding must wait 2–5 days after rain | Accepted: wet soil should not be weeded anyway |
| **Tyre size and load rating not confirmed** | A rear wheel carries up to about 183 kg with an 80 kg tool | Confirm with a tyre dealer |
| **Gearbox shaft and spigot sizes** taken from a drawing | The pinion sleeve and cradle plate are made to fit them | Confirm with the supplier |
| **Steering torque estimated** (58 Nm needed standing on soil) | The wiper-type gearmotor must turn the wheel | Test one corner on soil |
| **Fatigue not calculated** | The checks are static with a 2.5 × bump factor; welds fail by fatigue | Log real bumps with an accelerometer and check the two critical welds |
| **Weld-toe peak stress not modelled** | Sharp corners in the plate FE give mesh-dependent peaks | A Solid Edge stress study with real weld geometry |
| **No software** | The rover cannot drive itself yet | Staged plan in [IDEAS.md](IDEAS.md) |

## What would come next

A staged build that spends money only after each test passes:

1. **Field measurements first:** pull one tine through the soil with a scale (a few hundred rupees).
2. **One corner unit:** build and test a single wheel unit on a torque arm before buying four.
3. **The rolling rover:** remote control only, with grip and draft tests.
4. **Hitch and weeder,** then the first autonomy stage.
