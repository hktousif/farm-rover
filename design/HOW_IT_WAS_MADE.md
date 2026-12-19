# How this design was made

This project is an experiment in **AI-assisted mechanical engineering**: a software engineer, not a mechanical engineer, directing an AI model as a co-engineer, and reviewing its work part by part.

- **The human** set the goal, the constraints and every major decision: the crop, the row spacing, the budget, front-wheel steering, standard interfaces, safety at zero power, and what to cut. They reviewed the model in Blender and Solid Edge and challenged anything that did not look like a real machine.
- **The AI** ([Claude](https://claude.ai) by Anthropic) researched reference machines and parts, ran the engineering calculations, and wrote the scripts that generate the 3D model, the checks and the outputs.

The generator code is not published; this repository shares the resulting design.

## The pipeline

```mermaid
flowchart LR
  A[Requirements<br/>human] --> B[Concept study<br/>research + decisions]
  B --> C[Parametric 3D model<br/>Blender, built by Python]
  C --> D[91 design checks<br/>joint audit, plate FE]
  D -->|fail| C
  C --> E[Solid Edge assembly<br/>259 parts, by COM automation]
  E --> F[Motion study<br/>interference on exact solids]
  F -->|clash| C
  C --> G[Interactive build guide<br/>228 assembly moves]
  H((Human review)) -.-> B
  H -.-> C
  H -.-> E
```

| Step | Tool | What it produces |
|---|---|---|
| Parametric model | Blender 5.2 + Python | 836 objects: every bolt, bearing, chain, weld and cable route, from named sizes |
| Design checks | Python | 91 checks on mass, grip, torque, battery, strength, bearings, clearances, at 3 track settings |
| Joint audit | Python | Does every part touch what holds it? Does anything pass through anything? |
| Plate finite elements | Python | A Mindlin plate solver, validated against the textbook clamped-plate result (within 2 %) |
| CAD assembly | Solid Edge 2026 (Community Edition) via COM | 259 part files in 15 sub-assemblies, with working steering relations |
| Motion study | Solid Edge interference checker | 3,324 checks while wheels turn, the cradle slides and the corner steers |
| Build guide | HTML + WebGL, no libraries | Every part, joint and check, and an animated build: [live site](https://hktousif.github.io/farm-rover/guide/) |

## What human review caught

The AI produced plausible-looking designs that were wrong in ways the checks did not catch. These were found by the human reviewer looking at the model:

| What the reviewer spotted | What was wrong | Fix |
|---|---|---|
| "Spinning on the spot will scuff the headland" | Skid steering would damage cross-sown headland crops and needs grip the soil may not give | Front-wheel steering with 90° wheel angles and matched wheel speeds |
| "How do the forces reach the steering head?" | A floating gearbox plate, an 8 mm top plate at 188 MPa, and steering bearings far too close together | A box crown, a 15 cm head with taper bearings, a flanged gearbox mount |
| "That doesn't look like a real tractor hitch" | Plain bars and bolts | Ball-joint link ends, check chains, a levelling screw, a turnbuckle top link |
| A knob sitting on top of a wheel stud | The free-wheel plunger sat outside its carrier, so it locked nothing | First moved; then the reviewer asked to remove the free-wheel entirely as too complex for a rare case |
| A "nylon sleeve" mentioned only in text | No real bearing between two turning parts | Removed with the free-wheel |
| "What holds the hub bearings?" | Nothing located them | A standard wheel-hub layout: shoulder, spacers, castle nut, seal and grease cap |
| A flat bar welded to a shaft | The weld would see 117 MPa, over the limit | A boss welded both sides: 43 MPa |
| "Review every part of the corner" | The foot plate at about 445 MPa, the gearbox output overloaded, a weak kingpin weld, a non-standard rim, 21 floating parts and 55 clashes | The redesigned corner in [CORNER_REVIEW.md](CORNER_REVIEW.md) |

**Lesson:** automated checks only test what someone thought to check. A person asking "what holds this?" and "how does this load get to the ground?" found the faults that mattered most.
