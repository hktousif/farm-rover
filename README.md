# Farm Rover

**An electric, row-straddling field robot for small farms, designed with AI as a co-engineer.**

![Farm Rover V3 weeding groundnut rows](docs/img/hero.jpg)

**[▶ Explore it in 3D, watch it drive and assemble, part by part](https://hktousif.github.io/farm-rover/)**

![Row-end U-turn: the inner front wheel steers 88°, the outer 44°, and the rover pivots on its inner rear wheel into the next rows](docs/img/row_end_turn.gif)

> **Status: concept design.** Fully modelled and checked on paper, **not built or tested**. See [what is still open](design/OPEN_ISSUES.md).

## The problem

On small farms, weeding row crops like groundnut is still done by hand or with bullocks. It is slow, it has to happen in a short window after sowing, and labour is getting harder to find. Big tractors can't help: their tyres don't fit between rows 30 cm apart. The commercial field robots that exist are mostly built for other crops, other row widths and other budgets.

## The idea

A 455 kg battery-electric platform that **straddles the crop** with its wheels in the gaps, and carries tools on a **standard tractor hitch**. It weeds 5 groundnut rows per pass today, and is laid out from the start for a computer to drive it later.

| | |
|---|---|
| **Drive** | 4-wheel drive, one 660 W brushless motor per wheel, 75:1 reduction, 138 Nm per wheel |
| **Steering** | Front wheels on kingpins, 90° each way: U-turns straight into the next pass |
| **Track** | Adjustable 0.90–1.50 m, for rows of 30 to 90 cm |
| **Clearance** | 44 cm under the motors; wheels 6.8 cm from the stems in 30 cm rows |
| **Pull** | About 1,560 N of grip (≈ 160 kgf); a pair of bullocks gives 70–100 kgf |
| **Battery** | 51.2 V 100 Ah LiFePO4: about 2.6 h, 1.5 acres of weeding per charge (est.) |
| **Tools** | Category 0 three-point hitch with a 6 kN self-locking lift, drawbar, mid-mount toolbar, 100 kg top rack |
| **Safety** | Spring brakes on every wheel, self-locking lift and steering, 3 E-stops, bumper switch, radio cut-off |
| **Cost** | About ₹2.8–4.9 lakh in parts and workshop work (est.) |
| **Checks** | 91 design checks pass at all track settings |

Full figures: [design/SPEC.md](design/SPEC.md)

## What it could do

The hardware for autonomy is already in the design: wheel speed feedback, steering angle sensors, a mast for GPS and a row camera, implement power sockets and a mid-mount toolbar in the camera's view.

- 🤖 **AI-controlled self-driving**, in safe stages: manual RC → assisted (cruise, heading hold, auto U-turn) → camera row-following → supervised field autonomy with RTK GPS
- 🌱 **Precision weeding:** a vision model tells crop from weed and steers the tools close to each plant; electronic draft control keeps the depth even
- 💧 **Spraying** at a steady, even dose from a tank on the top rack
- 🎯 **Precision spraying:** spray only where the camera sees weeds or disease
- 📊 **Field data:** plant counts, early disease spotting and a soil hardness map from motor current and wheel slip
- ☀️ **Solar roof**, sowing, ridging, carrying, and other crops on the same machine

More: [design/IDEAS.md](design/IDEAS.md)

## Look inside

| | |
|---|---|
| ![Front quarter](docs/img/front_quarter.jpg) | ![Corner unit](docs/img/corner_unit.jpg) |
| In 30 cm groundnut rows | One of the 4 identical bolt-on corner units |
| ![Section through the corner](docs/img/corner_section.jpg) | ![Hitch and weeder](docs/img/hitch.jpg) |
| Section: hub bearings, spindle and chain drive | Category 0 hitch with the 5-line weeder |

## How it was designed

A software engineer (not a mechanical engineer) set the requirements and every major decision, and directed [Claude](https://claude.ai), an AI model by Anthropic, as a co-engineer. The AI researched, calculated and wrote scripts that generate the 3D model, the checks and a Solid Edge CAD assembly. The human reviewed it part by part, and caught the faults that the automated checks missed, from bearings held by nothing to a plate that would have bent on the first bump.

Read the story and the faults found: [design/HOW_IT_WAS_MADE.md](design/HOW_IT_WAS_MADE.md) · How it evolved from a 37 kg rover: [design/EVOLUTION.md](design/EVOLUTION.md)

## What's in this repository

| Folder | Contents |
|---|---|
| [`design/`](design) | Specification, requirements, design decisions, the 91 checks, the corner unit review, cost estimate, ideas, open issues |
| [`model/`](model) | The 3D models: Blender, glTF (GLB) and STEP (STEP under [Releases](https://github.com/hktousif/farm-rover/releases)) |
| [`docs/`](docs) | The project website: an overview with a 3D viewer, and the interactive build guide |

The scripts that generate the model are not part of this repository.

## Licence

[CC BY-NC-SA 4.0](LICENSE): share and adapt for non-commercial use, with credit, under the same licence.

**Disclaimer:** an unbuilt concept, provided as is. It describes a heavy powered machine with cutting tools: don't build or operate it without review by a qualified engineer.
