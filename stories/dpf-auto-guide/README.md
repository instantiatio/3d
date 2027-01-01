# DPF Auto 0.5 for Blender

[3DM.Auto-0.5-EN.md](3DM.Auto-0.5-EN.md) contains 30 methods for building an editable car in Blender from photographs and drawings. Give the AI that file, your brief and the original images. All modelling instructions are in the method file. This guide is optional.

**Experimental English edition.** Earlier modelling trials used GPT 6.3 Astra. The checks for 0.5 cover selected geometry, worked examples and interpretation of the text. A complete car built independently with 0.5 has yet to be tested.

## What changed

- Register photographs before comparing a seam. Use the longitudinal wheelbase for scale in an orthographic side view.
- Follow the actual light cluster and rib profile of the chosen variant. Check contact with the road before accepting a loaded tyre.
- Decide when to use a curve framework, a shared guide or a single editable mesh. Compare NURBS and mesh glazing on the same pillar edit.
- Record the limits of a motion test and repeat the affected checks after a change. Ten practical entries lead directly to a first decision.

## Getting started

1. Attach the method file or copy it into the project. Start with the best matching orthographic views you can find. Check the drawings against dimensions and photographs of the actual car.
2. Specify the car, year, variant, scale and intended use. For a physical model, give the material and manufacturing process. Ask Astra to use `3DM.Auto.26` from the initial layout. Collect original photos, orthographic views and known dimensions. Label any parts borrowed from a different car. If you have enough photos, hold one three-quarter view back for testing.
3. Give Astra access to a working copy of the Blender scene and a folder for outputs. There is nothing to install in Blender for this text file. We used Blender 5.3.1. If Astra can’t run Blender, ask for a Python script. Review it, run it in a separate scene and return renders and measurements to Astra.
4. Adapt the brief below. Review the layout and curves before choosing the first patch of bodywork.

## First brief

> Use 3DM.Auto-0.5-EN.md. Begin with 3DM.Auto.11 and follow 3DM.Reference:4. Work with me in English. Build a 1:24 BMW 850i E31 for viewing from all sides and close-ups of the headlights. For this exercise use an overall length of 4,780 mm and a wheelbase of 2,684 mm. Flag any conflict with the chosen variant. Work in a new version of the scene. Tell me which files you can see and whether you can run Blender.
>
> Review the sources and choose consistent views. Flag conflicts and assumptions. Show how you aligned the wheel centres and verify an independent dimension. Place the wheels and block out the volumes. In a separate collection build an editable framework of Bézier curves and check it using 3DM.Auto.29.
>
> Show the side, top, front, rear and three-quarter views and a bonnet cross-section. Include views with and without the background images. Flag anything you cannot verify yet. Save a separate .blend file and stop at the curves for discussion.

If you only have photographs, say so. Give at least one reliable dimension if available. Otherwise keep the scale provisional. Have Astra estimate a camera for each photograph and mark any uncertain matches. Generated views can help you explore possibilities. Check dimensions and part positions against the original evidence.

## Where to look in the skill

| Task | Section in 3DM.Auto-0.5-EN.md |
| --- | --- |
| Start a new car | 3DM.Auto.11 and 3DM.Reference:4 |
| Identify the variant and interpret views | 3DM.Auto.11, 3DM.Auto.1–4 |
| Lay out the wheels and curves | 3DM.Auto.12, 3DM.Auto.13 |
| Check an existing framework | 3DM.Auto.29 |
| Plan edge flow and test a patch | 3DM.Auto.14, 3DM.Auto.5–6, 3DM.Auto.30 |
| Build the shell, panels and details | 3DM.Auto.15, 3DM.Auto.7–8, 3DM.Auto.16–25 |
| Diagnose a mismatch or a dent | 3DM.Auto.9–10, 3DM.Auto.28 |
| Check thickness and joints for a physical build | 3DM.Auto.26 |
| Check the assembly after edits | 3DM.Auto.27 |

After the table of contents, the file has a `3DM.Auto Readme` section that gives several starting points. In the Markdown source, search for `## 3DM.Auto.29 -` to find a method. The suffix in `3DM.Auto.29:4` points to the steps within the method. Section 5 gives an example, 7 covers checks and 12 links to related methods.

## What to do next

Once you agree on the curves, ask for a representative patch. On the BMW, try the transition from bonnet to wing and headlight. Compare the subdivided shape with the curves and a section in between. Use ImageGen to sketch edge flow if available. Otherwise ask Astra to draw the rows as curves over a Blender camera view.

Save good versions. For each edit name the part, what should change and what should stay put. Ask for an overall view, a close-up and the same views after reopening the file. Check moving parts at intermediate positions too.

You decide the character of the car, the proportions in ambiguous areas and how far to take the detail. For a physical build, check dimensions, wall thicknesses, clearances, connections and manufacturing limits separately.

## What’s included

The archive contains this guide and the English method file. Supply your own photographs, dimensions, scenes, Blender and tools for controlling it. The method file works without our chat history, EWR or a separate copy of FPF.
