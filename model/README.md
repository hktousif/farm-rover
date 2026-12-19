# Farm Rover V3: 3D model files

| File | Format | Open with | Notes |
|---|---|---|---|
| [`../docs/model/farm_rover_v3.glb`](../docs/model/farm_rover_v3.glb) | glTF binary (1.6 MB) | Any browser ([3D viewer on the project site](https://hktousif.github.io/farm-rover/#model)), Windows 3D Viewer, Blender, most 3D tools | The rover and weeder with colours, 823 objects. Ground and crop rows left out |
| [`farm_rover_v3.blend`](farm_rover_v3.blend) | Blender (0.4 MB) | [Blender](https://www.blender.org/) 5.0 or newer (saved in 5.2) | The full scene in 17 collections (frame, corner units, steering, battery, power box, wiring, safety, mast, hitch, drawbar, toolbar, rack, weeder, fasteners, welds), with a field of groundnut rows |
| `Farm_Rover_V3_STEP.zip` (see [Releases](https://github.com/hktousif/farm-rover/releases)) | STEP AP214 (5.7 MB unzipped) | FreeCAD, Fusion, SolidWorks, Solid Edge, Onshape, any CAD program | The Solid Edge assembly: 277 parts and sub-assemblies with exact solid geometry |

## Units and axes

- Millimetres in the STEP file; metres in Blender and the GLB.
- In Blender, +Y points forward and +Z up; the GLB uses glTF's Y-up convention.
- The model is set to the groundnut track of 1.26 m.

## What is simplified

- Holes are not cut for bolts and pins in the Blender model; bolts pass through plates.
- Welds are modelled as solid beads in Blender and left out of the STEP model, as are tyre lugs.
- Cables are drawn as routes, not as exact harness lengths.

The models are shared under the same licence as the rest of the repository ([CC BY-NC-SA 4.0](../LICENSE)).
