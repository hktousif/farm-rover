# How the design evolved

The rover went through three versions in about three weeks of design work. Each one was driven by a calculation or a review that showed the previous idea would not work in a real field.

| Version | Size | What it taught |
|---|---|---|
| Idea | A 4-legged walking robot carrying 50 kg | Legs are complex and slow for a first machine: dropped for wheels |
| **V1** small rover | 37 kg, then 139 kg | Draft physics showed a 37 kg rover could not pull 3 weeding sweeps: grip is about 0.35 × weight. It grew to 139 kg. Skid turns were rejected for front-wheel steering |
| **V2** weeding rover | 330 kg, 1.2 m track over 4 rows | Modelled by hand in Blender to learn the tool. Scope cut to weeding only; ploughing needs a 600–1,000 kg machine |
| **V3** field platform | 455 kg, track 0.9–1.5 m | Build-ready concept: 4 identical bolt-on corners, Category 0 hitch, brakes, 91 checks, a Solid Edge assembly |

## V1: small rover

![V1 rover](../docs/img/evolution_v1.jpg)

A small 4-wheel rover with a pivoting front axle, first for the gaps between maize rows and then straddling groundnut in 30 cm rows with a 3-sweep weeder. The physics review (ASABE draft data, an Indian soil-bin study, grip at about 0.35 × weight) showed it was far too light, so it gained batteries and front weight. Its row-end turn was simulated with steered front wheels:

![V1 row-end turn](../docs/img/v1_row_end_turn.gif)

## V2: weeding rover

![V2 rover](../docs/img/evolution_v2.jpg)

A mini-tractor-size rover with a ladder frame, a 120 cm track over 4 rows, 48 V LiFePO4 power, front-wheel steering and a 5-line weeder on a 3-point hitch. It was modelled by hand in Blender over several guided sessions, with every joint (weld, bolt or pin) modelled. Its design checks led straight to V3's requirements.

## V3: field platform

![V3 rover](../docs/img/hero.jpg)

A professional redesign aimed at being buildable by a local welder: an adjustable track, standard tool interfaces (Category 0 hitch, drawbar, mid-mount toolbar, top rack), safety at zero power (spring brakes, self-locking lift and steering), and every small part modelled. See [SPEC.md](SPEC.md).
