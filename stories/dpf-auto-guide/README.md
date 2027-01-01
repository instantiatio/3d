# DPF Auto 0.4 for Blender

This kit includes [3DM.Auto-0.4.md](3DM.Auto-0.4.md), the original Russian experimental release dated 29 December 2026. It describes 30 related methods for modelling a car from photographs and drawings. You can read the file yourself or give it to an AI as a skill. So far we’ve tested DPF Auto only with GPT 6.3 Astra. You can ask for all discussion and reports in English.

## Getting started

1. Copy `3DM.Auto-0.4.md` to your project folder or attach it to the chat with your reference images. This README is a quick start guide. The methods are in `3DM.Auto-0.4.md`.
2. Specify the car, year, variant, scale and intended use. For a physical model, give the material and manufacturing process. Ask Astra to use `3DM.Auto.26` from the initial layout. Collect original photos, orthographic views and known dimensions. Label any parts borrowed from a different car. If you have enough photos, hold one three-quarter view back for testing.
3. Give Astra access to a working copy of the Blender scene and a folder for outputs. There is nothing to install in Blender for this text file. We used Blender 5.3.1. If Astra can’t run Blender, ask for a Python script. Review it, run it in a separate scene and return renders and measurements to Astra.
4. Adapt the brief below. Review the layout and curves before choosing the first patch of bodywork.

## First brief

> Read 3DM.Auto-0.4.md, starting at 3DM.Reference:4. Work with me in English. Build a 1:24 BMW 850i E31 for viewing from all sides and close-ups of the headlights. Overall length 4,780 mm, wheelbase 2,684 mm. Work in a new version of the scene. Tell me which files you can see and whether you can run Blender.
>
> Review the sources and choose consistent views. Flag conflicts and assumptions. Show how you aligned the wheel centres and verify an independent dimension. Place the wheels and block out the volumes. In a separate collection build an editable framework of Bézier curves and check it using 3DM.Auto.29.
>
> Show the side, top, front, rear and three-quarter views and a bonnet cross-section. Include views with and without the background images. Flag anything you cannot verify yet. Save a separate .blend file and stop at the curves for discussion.

If you only have photographs, say so. Give at least one reliable dimension if available. Otherwise keep the scale provisional. Have Astra match a camera to each photograph. Generated views can help you explore possibilities. Check dimensions and part positions against the original evidence.

## Where to look in the skill

| Task | Section in 3DM.Auto-0.4.md |
| --- | --- |
| Start a new car | 3DM.Reference:4 |
| Identify the variant and interpret views | 3DM.Auto.11, 3DM.Auto.1–4 |
| Lay out the wheels and curves | 3DM.Auto.12, 3DM.Auto.13 |
| Check an existing framework | 3DM.Auto.29 |
| Plan edge flow and test a patch | 3DM.Auto.14, 3DM.Auto.5–6, 3DM.Auto.30 |
| Build the shell, panels and details | 3DM.Auto.15, 3DM.Auto.7–8, 3DM.Auto.16–25 |
| Diagnose a mismatch or a dent | 3DM.Auto.9–10, 3DM.Auto.28 |
| Check thickness and joints for a physical build | 3DM.Auto.26 |
| Check the assembly after edits | 3DM.Auto.27 |

The file opens with a `3DM.Auto Readme` section that gives several starting points. Search for `3DM.Auto.29 -` to find a method. The suffix in `3DM.Auto.29:4` points to the steps within the method. Section 5 gives an example, 7 covers checks and 12 links to related methods.

## What to do next

Once you agree on the curves, ask for a representative patch. On the BMW, try the transition from bonnet to wing and headlight. Compare the subdivided shape with the curves and a section in between. Use ImageGen to sketch edge flow if available. Otherwise ask Astra to draw the rows as curves over a Blender camera view.

Save good versions. For each edit name the part, what should change and what should stay put. Ask for an overall view, a close-up and the same views after reopening the file. Check moving parts at intermediate positions too.

You decide the character of the car, the proportions in ambiguous areas and how far to take the detail. For a physical build, check dimensions, wall thicknesses, clearances, connections and manufacturing limits separately.

## What’s included

The archive contains this guide and the unchanged skill file. Supply your own car photos, scenes, Blender and tools for controlling it. You don’t need our chat history, EWR or a separate copy of FPF. We haven’t tested this release with other AI models.
