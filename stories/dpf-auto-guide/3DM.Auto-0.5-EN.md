# DPF 3DM — 3D Modeling from Visual References

**3DM.Auto · 0.5 · Experimental English edition.** Model an editable car in Blender from photographs and drawings. The practitioner is an AI familiar with Blender or its API. ImageGen is optional unless the brief specifically calls for it.

**Starting a car?** Decide which variant and state you can support in 3DM.Auto.11. Follow 3DM.Reference:4 for a first build. **Have curves already?** Go straight to 3DM.Auto.29. **Building the first surface?** Use 3DM.Auto.30. **Checking the W124 front end?** See 3DM.Reference:5 and 3DM.Auto.13–19. **Making a physical model?** Apply 3DM.Auto.26 from the initial layout.

Start using **recursive shape refinement** (3DM.Auto.28) while building the framework. When the choice of edit depends on a separate question, use the same approach to resolve it, then check the whole again.

**Self-checks during modelling.** Before choosing a shape, identify the property the next step will depend on and what would disprove your conclusion. Before reusing a successful solution, find the spot where its working conditions change most. Check that same property there. See 3DM.Auto.28:4 for how to choose the spot and 3DM.Auto.27:4 for the conditions for accepting the entire scene.

# Table of Contents

| Section | Purpose |
|---|---|
| 3DM.Auto Readme | Find the first useful result for a task or a symptom |
| DPF 3DM — 3D Modeling from Visual References Architectural Reference | Choose what the model includes, how to build it and how far the checks can take you |

**I. Brief and source views**

| § | ID & Title | Status | Keywords & Search Queries | Dependencies |
|---|---|---|---|---|
| 1.1 | 3DM.Auto.11 - Which car variant and components to model | Experimental | variant, trim level, intended use, parts map | Brief and examples of the subject |
| 1.2 | 3DM.Auto.1 - Which views suffice for the required accuracy | Experimental | views, dimensions, hypothesis, hidden area | Brief and reference material |
| 1.3 | 3DM.Auto.2 - How to distinguish a joint from a highlight or a drawn line | Experimental | seam, silhouette, ImageGen, reflection | 3DM.Auto.1 |
| 1.4 | 3DM.Auto.28 - When to refine a shape and how to return to the whole | Experimental | recursive shape refinement, RSR, likeness, area selection, self-check, transfer, undo | 3DM.Auto.1, 3DM.Auto.2 and a task or a shape to check |

**II. The 3D curve framework**

| § | ID & Title | Status | Keywords & Search Queries | Dependencies |
|---|---|---|---|---|
| 2.1 | 3DM.Auto.3 - How to align drawings and match a camera | Experimental | scale, axes, perspective, residual error | 3DM.Auto.1, 3DM.Auto.2 |
| 2.2 | 3DM.Auto.4 - How to recover depth without existing cross-sections | Experimental | width, rays, incomplete views | 3DM.Auto.2, 3DM.Auto.3 |
| 2.3 | 3DM.Auto.12 - How to lay out the main volumes and check the overhangs | Experimental | track, wheelbase, interior, layout | 3DM.Auto.11, 3DM.Auto.3 |
| 2.4 | 3DM.Auto.13 - How to build a 3D curve framework for the whole car | Experimental | Bézier curves, junction, cross-section, Alpha 02 | 3DM.Auto.4, 3DM.Auto.12 |
| 2.5 | 3DM.Auto.29 - How to check the geometry of the curve framework before surfacing | Experimental | existing framework, splines, smoothness, ripples, parallelism, convergence, paired edges | 3DM.Auto.2, 3DM.Auto.3, existing contours or 3DM.Auto.13 |

**III. From an edge sketch to the body**

| § | ID & Title | Status | Keywords & Search Queries | Dependencies |
|---|---|---|---|---|
| 3.1 | 3DM.Auto.14 - How to turn an ImageGen sketch into an edge layout | Experimental | path, joint, correction, Quad 4×4 | 3DM.Auto.2 and source views for a sketch. For a framework, use existing curves or 3DM.Auto.13, then 3DM.Auto.29 |
| 3.2 | 3DM.Auto.5 - When to keep a shared guide surface beneath the panels | Experimental | Guide Mesh, SubD, change of curvature | 3DM.Auto.4 |
| 3.3 | 3DM.Auto.6 - How to lay out rows for a future edit | Experimental | density, quads, locality | 3DM.Auto.5 |
| 3.4 | 3DM.Auto.30 - How to transfer the shape of a 3D curve framework to a polygonal surface | Experimental | splines, profile, relief, cross-sections, shape transfer, SubD | 3DM.Auto.29, 3DM.Auto.14, 3DM.Auto.5, 3DM.Auto.6 |
| 3.5 | 3DM.Auto.15 - How to build the outer shape from nose to tail | Experimental | strip of faces, crown, fillets, bonnet, roof | 3DM.Auto.5, 3DM.Auto.6, 3DM.Auto.13, 3DM.Auto.14, 3DM.Auto.29 and 3DM.Auto.30 when using the framework |
| 3.6 | 3DM.Auto.7 - How to extend an edge to the sill while keeping the upper surface intact | Experimental | join, tangent, new boundary | 3DM.Auto.4, 3DM.Auto.5 |
| 3.7 | 3DM.Auto.8 - How to separate panels and control the gap | Experimental | seam, Shrinkwrap, projection, edges | 3DM.Auto.2, 3DM.Auto.5 |

**IV. Front end**

| § | ID & Title | Status | Keywords & Search Queries | Dependencies |
|---|---|---|---|---|
| 4.1 | 3DM.Auto.16 - How to connect bonnet, wing, lights and bumper before detailing | Experimental | front corner, two changes of slope, three paths, trim strip | 3DM.Auto.13, 3DM.Auto.14 |
| 4.2 | 3DM.Auto.17 - How to build the radiator grille surround and insert | Experimental | fit, protrusion, centreline profile, slats | 3DM.Auto.16 |
| 4.3 | 3DM.Auto.18 - How to fit the headlight, lens and indicator | Experimental | glass, rounding, reflector, working axis, surface detail, pop-up headlight | 3DM.Auto.16 |
| 4.4 | 3DM.Auto.19 - What to do when the joint fits but the highlight breaks | Experimental | paired contours, two-way measurement, cross-sections, normals | A joint and its target edges. Use 3DM.Auto.10 for surface checks and 3DM.Auto.16 for a shared front corner |

**V. Wheels, glazing and assembly**

| § | ID & Title | Status | Keywords & Search Queries | Dependencies |
|---|---|---|---|---|
| 5.1 | 3DM.Auto.20 - How to build a wheel and check its fit | Experimental | tyre, rim, hub, array, steering | 3DM.Auto.12 |
| 5.2 | 3DM.Auto.21 - How to cut the wheel arch while preserving the shoulder of the wing | Experimental | pressed detail, lip, wheel well, wheel | 3DM.Auto.15, 3DM.Auto.20 |
| 5.3 | 3DM.Auto.22 - How to fit the glass, opening and pillars together | Experimental | seal, crown, frame | 3DM.Auto.15 |
| 5.4 | 3DM.Auto.23 - How to build the interior and check visibility | Experimental | seats, instruments, field of view, trim | 3DM.Auto.11, 3DM.Auto.12 |
| 5.5 | 3DM.Auto.24 - How to close the underside and position hidden assemblies | Experimental | underbody, floor, suspension, mounts | 3DM.Auto.12, 3DM.Auto.20 |
| 5.6 | 3DM.Auto.25 - How to finish the rear end, bumpers and exterior details | Experimental | tail light, number plate recess, trim, asymmetry | 3DM.Auto.11, 3DM.Auto.15 |

**VI. Verification and handover**

| § | ID & Title | Status | Keywords & Search Queries | Dependencies |
|---|---|---|---|---|
| 6.1 | 3DM.Auto.9 - What to correct when the model differs from a photograph | Experimental | check view, error, camera | 3DM.Auto.2, 3DM.Auto.3 and a shape to check |
| 6.2 | 3DM.Auto.10 - How to find a defect between correct lines | Experimental | cross-section, normals, ripple, trial edit | 3DM.Auto.5 and a shape to check |
| 6.3 | 3DM.Auto.26 - How to turn a visual assembly into scale model geometry | Experimental | miniature, thickness, intersections, connection graph | 3DM.Auto.11, 3DM.Auto.12 and part geometry |
| 6.4 | 3DM.Auto.27 - How to check and hand over the whole model after edits | Experimental | assembly, reopening, completeness, motion, clearance, limits of verification, return | 3DM.Auto.11, 3DM.Auto.9, 3DM.Auto.10 and the assembly specified in the brief |

# 3DM.Auto Readme

## Practical entries

Start with the question that prevents you from going further. If an example answers only part of it, find the remaining task in the table of contents. To discuss the work with the AI, ask which feature of the original prompted the next edit and what would make the AI undo it.

### Car — Starting with photographs and a drawing

- **Situation:** You need a complete model and have neither a framework nor cross-sections.
- **Question:** Which car and state can you commit to?
- **First useful result or blocker:** Name the variant, the intended use and one visible feature that distinguishes it from the nearest alternative. Mark any disputed parts.
- **Start with:** 3DM.Auto.11. Once the scope is clear, follow 3DM.Reference:4.
- **Stop or return:** If the photographs disagree, keep the common parts and identify the view or specification that would settle the difference.

### Framework — Can you build a surface from the existing splines?

- **Situation:** The contours in the scene match one view. You do not yet know whether you can use them together.
- **Question:** Which lines can guide the first surface and where do they need refinement?
- **First useful result or blocker:** Pick an area, show one boundary against a fixed reference and trace it between nodes. For a pair, compare both edges in the same cross-sections. If you are unsure which edges you are comparing, identify them on the original first.
- **Start with:** 3DM.Auto.29. Keep the original curves. If you have no 3D contours yet, start with 3DM.Auto.13.
- **Stop or return:** For the verified area, plan the edge paths with 3DM.Auto.14 and build the surface with 3DM.Auto.30. If the fit itself changes, revisit the view alignment or contour. If the guides are sound but the crown is uncertain, compare two profiles between them.

### Surface — Building the first strip of faces from verified curves

- **Situation:** The 3D framework is ready. It is unclear which lines should become rows or how to fill the gaps.
- **Question:** What precisely should survive SubD and how will you check it?
- **First useful result or blocker:** Draw a cross-sectional profile through a characteristic transition and repeat it at the next section. If you know only the path in plan, establish its height from another view or compare two alternatives.
- **Start with:** 3DM.Auto.30. If you have yet to choose edge paths and a shared guide surface, see 3DM.Auto.14 and 3DM.Auto.5–6.
- **Stop or return:** Check the shape along the guides, between them and at an intermediate section. If relief is lost, correct the profile and rows. If contours conflict, return to 3DM.Auto.29. Extend the agreed patch using 3DM.Auto.15.

### Front end — The headlights and grille look right separately, yet the car is hard to recognise

- **Situation:** The main dimensions agree head-on. In a three-quarter view the front corner looks wrong.
- **Question:** How can you find the error before adding slats and fluting?
- **First useful result or blocker:** Hide the decorative layers. Produce a view showing the shared junctions of bonnet, grille, lights and wing, a plan view and three horizontal sections.
- **Start with:** 3DM.Auto.16, then 3DM.Auto.17 for the surround or 3DM.Auto.18 for the light assembly.
- **Stop or return:** If the whole front end is wrong, return to 3DM.Auto.3 and 3DM.Auto.13. If the edge is correct but the reflection breaks, use 3DM.Auto.19. If several causes remain possible, use a trial under 3DM.Auto.28 to tell them apart.

### View — You have a single photograph

- **Situation:** The profile is visible. The width of the wing is unknown.
- **Question:** What can you build now?
- **First useful result or blocker:** Separate the outline you can see from your assumption about width. For a sketch, keep two versions of the wing with the same profile but different lateral projections.
- **Start with:** 3DM.Auto.1
- **Stop or return:** If the projection must be accurate, obtain a transverse constraint at that point. Retain the outline already verified.

### Edit — Moving the door pulls the wing with it

- **Situation:** After subdivision, moving one row changes the adjacent panel.
- **Question:** Where should you put the rows to keep the edit local?
- **First useful result or blocker:** Move one row on a copy and measure where the visible surface changed most.
- **Start with:** 3DM.Auto.6
- **Stop or return:** If only the derived panel moves while the guide stays fixed, check how the panel follows it using 3DM.Auto.8.

### Assembly — A part fits the opening but catches the edge as it opens

- **Situation:** The assembly looks right at both limits of travel. It is unclear whether protruding parts clear their neighbours.
- **Question:** Which parts come close together and at what position?
- **First useful result or blocker:** Check the path of a simplified shape with its trim in place. Identify the pair with the smallest observed clearance or an interference and the position where you found it. If you know only two poses, establish how the part moves or limit the check to those poses.
- **Start with:** 3DM.Auto.27. See 3DM.Auto.18 for reflector orientation and 3DM.Auto.26 for physical connections.
- **Stop or return:** If there is interference, check the fit, path and profile of the obstruction, then repeat the travel. For a static version, checking the requested position is sufficient.

### Joint — A seam appears displaced in the photograph

- **Situation:** The model looks plausible, yet the centre of the gap is offset in one view.
- **Question:** Which line can you compare before moving the seam?
- **First useful result or blocker:** Mark the ends of the physical joint and independent landmarks in both views. Reserve one landmark for a check. If an end is hidden, mark the visible span and leave the continuation open. A highlight alone leaves the seam position open.
- **Start with:** 3DM.Auto.2 for line identity, then 3DM.Auto.9 for camera, guide and panel. Use 3DM.Auto.8 only after confirming a boundary error.
- **Stop or return:** If the landmarks have shifted, register the views and compare corresponding locations again. Keep competing explanations when the evidence cannot distinguish them.

### Corner — Protecting adjacent parts while editing the grille

- **Situation:** The upper corner of the surround looks upturned. The headlight fit and bumper have already been accepted.
- **Question:** Which points must follow the corner when you move it?
- **First useful result or blocker:** On the seating and projecting contours, mark the arc start, dependent bonnet endpoints and protected headlight boundary. Check the arc between nodes.
- **Start with:** 3DM.Auto.17. After moving dependent endpoints, inspect the fit and highlight with 3DM.Auto.19.
- **Stop or return:** If the headlight moves, restore the baseline and use 3DM.Auto.16 to see whether the shared fit needs adjustment.

### Likeness — Overall dimensions match but the shape has lost its character

- **Situation:** You can see a difference in the photo, yet several edits seem equally plausible.
- **Question:** Which observation would distinguish the proposed edits?
- **First useful result or blocker:** Show the difference in an overlay and find a check that would decide between edits. If no such check is available, identify the missing observation.
- **Start with:** 3DM.Auto.9 to identify the difference. Use 3DM.Auto.28 to test one change, then answer the original question in the assembly with 3DM.Auto.27.
- **Stop or return:** If the correction damages a neighbour, restore the original state and check the shared guide. If the question recurs without new evidence, keep the uncertainty explicit.

## How to use this text

This is a self-contained experimental method set for an AI familiar with basic Blender operations or its API. You need a brief and reference material for the specific car. You can follow every example without the original scenes. When ImageGen is available, use it to explore ideas about the paths of lines and hidden shapes. Check geometric accuracy against original observations.

If you can sketch directly in Blender, draw the proposed rows as curves over the camera view and apply the same checks as for an ImageGen sketch. See 3DM.Reference:4 for a short reminder of the sequence. To choose the next trial and decide when to abandon an edit, see 3DM.Auto.28:4.

If the model looks convincing and you are unsure where to look for a fault, start with the conclusion your next action depends on. For example, can you separate the panels after subdivision and keep their joint intact around the whole bend? Open 3DM.Auto.28:4 and choose an area according to what might disrupt the joint.

In 3DM.Auto.17:4, the number 17 identifies the method and 4 identifies the section within it. The contents follow the tasks. In each method, section 4 gives the actions, section 5 a case, section 7 the checks and section 12 the routes to related methods. To find the method in Markdown, put two hash marks and a space before the identifier, using the format ‘##’ followed by a space and ‘3DM.Auto.17 -’. In a rendered view, search for the title. Numbers in examples refer only to the stated experiment or teaching calculation.

# DPF 3DM — 3D Modeling from Visual References Architectural Reference

## 3DM.Reference:1 - What the practitioner builds

The aim of 3DM.Auto is to produce an editable 3D model of a car in a specified state from visual references. The AI decides which observations to accept, which construction to try and which edit to keep. The client specifies the variant, intended use, scale and essential constraints. When uncertainty changes the result, first check whether the available evidence distinguishes the alternatives. Keep both if there is no basis for choosing. Continue any independent work.

| Requested result | What must exist in Blender | What you still have to establish if the scope expands |
|---|---|---|
| Curve framework | 3D curves, reference points, overall dimensions and alignment with the views | Shape of the surface between contours |
| Guide Mesh | A sparse, editable surface with a tested response to edits | Actual edges, thickness and construction of the parts |
| Exterior body | Matching panels, openings, lights and trim as specified | Completeness of other assemblies and interior faces |
| Complete car | Assembled body, wheels, glazing, interior, underside and equipment at the agreed level of detail | Solid volume and physical connections of each required body |
| Scale model for future manufacture | Solid geometry at final scale, specified connections, verified and open questions of fit | Reproducibility with a specific process and preparation for printing |

For a scale of 1∶20, divide each full-size length by 20 once. If reconstructing at full size, retain the conversion factor. For a toy with moving parts, agree separately on the travel of wheels, doors and other parts. A static exterior model does not in itself imply an engine, working suspension or the ability to take it apart.

## 3DM.Reference:2 - What the available material supports

One photograph lets you start a silhouette and propose a 3D interpretation of a familiar shape. A second angle helps where it reveals another direction. A known dimension fixes the scale in an aligned orthographic view or in a reconstruction whose camera and depth are sufficiently constrained. One length in a perspective image still allows different camera poses and depths. Where dimensions matter, aim to obtain a drawing with the wheelbase and overall dimensions, a profile, a plan, both end views and oblique photos of the same variant. Front end close-ups should extend onto the bonnet and wing. Seek separate evidence for the interior and underside. Judge sufficiency for each specific property using 3DM.Auto.1.

Before fitting, set aside one original view if possible and state what it could disprove. A generated view can help you see an alternative. It still depends on the source. For each important value, distinguish a specified dimension, a measurement on aligned views, a value from your own model and an assumption. An absolute dimension requires a scale. A conclusion about a particular part requires a compatible variant.

## 3DM.Reference:3 - How to organise the scene and checks

In a new build it is convenient to put the origin at the centre of the front axle. In the W124 framework example the origin is already on the road beneath the centre of the bounding box. To move from the W124 system to one centred on the front axle, keep the axis directions and subtract the old coordinates of the front axle centre from every point. This adds 77.75 mm to Y and subtracts the front axle height above the road from Z. Check that the rear axle is now at Y = 140 mm.

Create groups you can switch off separately for originals and cameras, dimensions and layout, framework curves, guide meshes, derived parts, alternatives and check sections. Save versions before changing a shared guide, cutting or converting to physical solids. Distinguish what you can hide from the image from what the surface needs in order to evaluate.

| Entity | What you can change | How to check it |
|---|---|---|
| Framework of 3D curves | Position and tangents of characteristic contours | Overlays in several views, shared junctions and paths between them |
| Control mesh | Vertices and connectivity defining the smoothed shape | Connectivity, face distribution, local edit |
| Guide surface | Common curvature beneath adjacent parts | Sections and reflections after subdivision |
| Derived panel | Edge position, gap, return, thickness | Both edges, surface direction at the joint and adjacent parts |
| Evaluated assembly | Active states of modifiers, keys and connections | Final dimensions, visibility, contacts and reopening |

One control mesh may define a shared guide surface or an individual panel. A simple part needs no separate guide if moving its edge leaves its neighbour unchanged and no further shared edits are expected. A quad has four vertices. A regular interior vertex has four incident edges, a vertex on an open boundary usually has three and a convex corner has two. Place interior vertices with three or five edges deliberately and check their effect on the highlight and on the next edit. Quad 4×4 describes regularity. Choose the number of intervals to suit the shape.

## 3DM.Reference:4 - Sequence for a first build of the whole car

The agreed scope determines what you owe the client. The order of refinement emerges as work proceeds. As soon as each significant part has a shape, compare its silhouette, the relative positions of its features and the transitions to its neighbours with the original. Even before construction you may see that two fits depend on one unknown section. In either case use 3DM.Auto.28 if you need to resolve a separate question to proceed.

| Work | Observable result needed to proceed | What to revisit if it fails |
|---|---|---|
| Choose the variant and parts map, 3DM.Auto.11 and 3DM.Auto.1–4 | Seams and highlights are distinguishable, cameras are matched and gaps in depth information are known | Feature, dimension, camera or another original view |
| Layout and framework, 3DM.Auto.12–13 and 3DM.Auto.29 | Wheels, nose, cabin and tail fit together. Shared curves meet at both ends of the car. Position, paths and relationships of the required contours have been checked | Overhangs, sections, alignment of drawings, choice of branch and dependent lines |
| Edge layout and first patch, 3DM.Auto.14, 3DM.Auto.5–6, 3DM.Auto.30 and 3DM.Auto.16 | You can trace the paths required by this corner, including the transverse transition where present. After SubD you have checked the shape between contours and an intermediate section. The trial panel withstands the edit | Change the profile, direction, interval count or guide |
| Entire body, 3DM.Auto.15, 3DM.Auto.7–8 | Crowns, pillars and ends agree. The shape survives panel separation | Shared guide, boundary, panel attachment |
| Front end, 3DM.Auto.16–19 | A common view confirms adjacent fits, sections show the depth and orientation of reflector bowls and reflections show smoothness | Correct the shared junction or only the dependent part |
| Wheels, arches, interior, glazing, underside and rear, 3DM.Auto.20–25 | Fits and unchecked areas are known. Temporary volumes in the requested assemblies have been replaced | Compare adjacent volumes before shrinking a part locally |
| Handover, 3DM.Auto.9–10, 3DM.Auto.26–27 | You have checked intended use, the saved scene, overall views, claimed positions and travel, and reversibility of the edit | Repeat the affected check and state clearly how far the result extends |

Apply 3DM.Auto.9, 3DM.Auto.10 and 3DM.Auto.19 throughout the work. For a scale model, open 3DM.Auto.26 when deciding what to include. Decide on separable joints and motion early.

**Check before starting dependent work.** Before copying, separating a panel or adding detail, identify where the solution has already been tested. If conditions that matter for fit or shape change further along, test the solution where they change first. A profile that works on a straight run, for example, still has to prove itself on a tight bend. Resolve any cause you find before duplicating dependent parts.

**How the AI chooses what to do next.** The engineer sets priorities and the depth of detail. When the AI has that choice, use the intended purpose and the risk of errors affecting later parts. Put the original and a comparable render side by side, first as a whole and then in close-up. Look from the original to the model to spot omissions, then from the model to the original to find additions based on guesswork. If there are several differences, test a possible common cause first. Among independent differences, choose the one with the greatest effect on recognition, fit or fulfilment of the brief. Correct an obvious error directly. Use 3DM.Auto.28 for anything that calls for a new construction or an observation that distinguishes explanations. On returning, reconsider the remaining differences. Several may have disappeared together.

When reviewing the whole, look again at areas you did not select for editing. Working only in close-up makes it easy to miss the wrong rake of the entire front end. Working only in overall views makes it easy to mistake a dark insert for an opening.

## 3DM.Reference:5 - A W124 front end trial from start to finish

Set the task of reconstructing a front corner without existing sections. Preserve the profile of the entire car, axle locations and shoulder height. Mark four junctions on an oblique photo — the upper grille corner, the top and bottom of the headlight-to-indicator joint and the point where the outer curve of the indicator meets the wing. Add two landmarks away from the corner being edited to check for a change of viewpoint. To solve for the camera itself, use distributed reference points as in 3DM.Auto.3.

**Start with the curves.** In plan, establish how far the surround projects and how the corner turns towards the side. From the front determine the width of the seat and the relative angles of the edges. In profile reconcile the bonnet centreline, top and bottom of the lights and bumper projection. Assemble 3D points and curves. Where depth is uncertain, keep two profiles with the same front view. Show which view distinguishes them.

**Then build the first strip.** On the ImageGen diagram, follow the bonnet edge to the joint between the two lenses, the shoulder to the outer curve of the indicator and the transverse transition onto the side. In Blender trace these paths vertex by vertex. For a teaching layout, allow two intervals across the headlight, three across the indicator and four vertically on each. The shared joint will have four intervals meeting four. The strip below will have five across. This gives the two surfaces 8 and 12 faces. Change the divisions if the smoothed shape calls for different edge flow.

**Now look at the whole assembly.** First fit together plain shapes for the bonnet, surround, light assembly, strip and wing back to the door, leaving the wheel opening temporarily filled. Check the upper corner in plan and in reflection. Add the internal layers one at a time. For a trial edit, reduce the excess projection of the surround while keeping the headlight fit and bumper intact. Compare the two grille curves, both dependent endpoints on the bonnet, the position of the headlight, the highlight on the wing and the distant part of the body side. Restore the baseline and check for any residual change.

**Record the result.** Leave one short line in the report for each disputed area. For example, “Wing-to-indicator joint · smoothed row and its curve · 0.072 mm in the sample · meets the 0.10 mm limit for this pair · a short kink in the reflection remains at the top · next trial changes two adjacent rows with the edge fixed.” This is a local conclusion. The entire front end needs its own checks.

## 3DM.Reference:6 - How to narrow the task or transfer the approach

If you only need the body side down to the sill without arches, start with the upper strip between shoulder and moulding. Compare two lateral projections in oblique views. Extend to the sill using 3DM.Auto.7, keeping the upper area intact. Leave temporary fill where the arch will go. To check a seam, start with the “Joint” entry. To revisit just the grille, start with the “Corner” entry.

**Do you need another layer of curves?** For a single lid with known edges and a fixed opening, build a small mesh directly. Move the edge on a copy. If both the crown and its neighbours survive, a separate framework would duplicate the same decisions. If a change moves the lamp seat, the wing and the bonnet together, define their shared junctions once in 3DM.Auto.13. Verify existing curves with 3DM.Auto.29 before building replacements. Reconsider the choice when the brief adds a moving part or repeated edits.

For a BMW E31 with the pop-up headlights closed, distinguish the cover in the bonnet, the narrow fixed light assembly, the two central grille surrounds and the air intake. Check which lines actually carry through to the wing. You cannot require a W124 seam to continue across a joint that does not exist on the BMW. Transfer the approach by identifying the shared junctions and relationships of the new car.

## 3DM.Reference:7 - Sources of the techniques and limits of verification

The work of Chris Plush informed the approach to planning edges before filling the mesh and using a shared surface to align panels. Darrin Lile’s approach informed the early trial on an accessible part, work with neighbouring parts, progressive construction of assemblies and a second pass over the assembled car. The W124 work adds the 3D framework as a deliverable in its own right, checks on row continuity in the sketch, an interconnected front end and local edits with protected neighbours. For the AI, the roles of image generation, repeatable measurements and conditions for returning to earlier work are explicit. This is the author’s adaptation of established techniques.

**Where to look up a technique.** The following public descriptions and demonstrations informed the choices here. The Blender checks and numerical examples are local adaptations. A lesson title identifies a technique. It cannot establish a tolerance or a hidden construction.

| Source and place to look | Decision it informs | Limit to check on your car |
|---|---|---|
| Ian Tan, Ferrari 330 P4, 80 Level, References | Group photographs by individual car before using 3DM.Auto.11 | Similar trim can hide different mountings |
| Jahirul Amin, Modelling a Classic Car in Maya, CAVE Academy, 2020, Sunbeam Rapier reference drawings | Separate image, parts and edge paths in 3DM.Auto.2 and 3DM.Auto.14 | A drawn path still needs a 3D check |
| Chris Plush, 3D Cars, Inside and Out in Blender, CG Masters, Guide Mesh | Share curvature in 3DM.Auto.5 and project panels in 3DM.Auto.8 | A supplied design has fewer unknowns than historical photos |
| Darrin Lile, Blender 3.0 Vintage Car Creation, Nash-Healey, windscreen, wheel and adjustment lessons | Compare a converted surface in 3DM.Auto.22, repeat spokes in 3DM.Auto.20 and revisit neighbours in 3DM.Auto.27 | The public outline leaves detailed settings open |
| Ilya Chernobrov, Volkswagen Typ 166 Schwimmwagen, 80 Level, Modeling | Reserve space for the assemblies in 3DM.Auto.12 and 3DM.Auto.23 | A scene layout cannot establish occupant dimensions |
| Zachary Allen, BMW R nineT Scrambler, 80 Level, Planning and Modeling | Relate component photos to mounts in 3DM.Auto.24 | The transfer from a motorcycle to a car requires new mounting evidence |
| Thibaut Reimel, Citroën BX, Games Artist, 2024, Non-Destructive | Keep a reversible construction in 3DM.Auto.25 | Check the opening in actual sections when the output needs depth |

For a changed tool or vehicle, repeat the small comparison in section 11 of the affected method on one representative part. Recheck the neighbouring parts before carrying the choice across the car. If the source cannot resolve the choice, keep the alternatives and state which observation is missing.

The W124 examples come from different stages of development. Checking the framework does not establish the accuracy of later panels. The BMW patch trial and individual assembly checks illustrate diagnostic techniques. Repeat affected checks whenever the camera, car variant, topology, modifier order or editing mode changes.

Edition 0.5 keeps the 30 method identifiers of 0.4. The checks on the BMW E31 led to 3DM.Auto.29 for curve relationships and 3DM.Auto.30 for transferring relief to a smoothed mesh. This edition also distinguishes frame shift from gap change, longitudinal wheelbase from diagonal distance, variant-specific details from general rules and loaded tyres from circular placeholders. The glazing comparison uses a synthetic patch. A complete car built independently from this English edition remains untested.

3DM.Auto.28 includes choosing where to test a solution before reusing it. 3DM.Auto.27 includes checking the limits of conclusions about the whole. Keep visual and physical checks separate even when working on a single edge. The overview omits specific construction and measurement techniques. You will find them in section 4 of each method. Where a choice affects a real dimension or whether a part belongs on the car, also return to the original of the correct variant.

## 3DM.Reference:End

# I. Brief and source views

## 3DM.Auto.11 - Which car variant and components to model

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.11:1 - Problem frame

The brief calls for a ‘complete car model’. The photographs show cars from different years and in different states. The model may be intended for rendering, further editing or making a toy.

### 3DM.Auto.11:2 - Problem

How do you decide which assemblies to build when a list of visible parts alone is insufficient?

### 3DM.Auto.11:3 - Forces

Opening a door changes how much of the interior and door aperture you need to model. You can represent the same closed bonnet with a seam or make it a separate moving part. The two briefs involve different amounts of work.

### 3DM.Auto.11:4 - Solution

1. Record the body style, period, market, left- or right-hand drive, equipment and positions of moving parts. Look for two independent distinguishing features in each photograph whose identification is uncertain, such as the bonnet seam and the inner edge of the headlight. Until you choose a variant, work on features common to all candidates. If only one feature is visible, state which variants it still permits. Use 3DM.Auto.1 to identify the missing evidence. A second crop of the same feature adds no independent support.
2. Prepare three versions of each view. Keep the original as the first. Show the overall shape and proposed mesh rows on the second. Mark the boundaries of the actual parts on the third. If you use ImageGen, give it a separate prompt for each copy you alter. Check the map against the original.
3. For the body, front and rear ends, wheels, glazing, interior, underside and equipment, record what should be visible or move, the evidence for each requirement, what the geometry depends on and how to check it. Identify temporary volumes, permissible simplifications and missing data.
4. For each planned edit, specify which neighbouring parts must stay unchanged. If the model must come apart or move, settle how the parts fit together before tracing small details. For a static miniature intended for external viewing, decide separately how much of the internal structure and underbody to model based on the viewing conditions.

### 3DM.Auto.11:5 - Archetypal Grounding

On the W124, the shape at the grille was checked against the headlights fitted to a 1990 car. A close-up of a detached 1994 headlight could not establish that fit. On the BMW E31, a view with the headlights raised helps explain the mechanism. To model the closed position, you need a view of the closed cover.

### 3DM.Auto.11:6 - Bias‑Annotation

A detailed photograph of another variant can be particularly persuasive. Check the compatibility of every shape you borrow.

### 3DM.Auto.11:7 - Conformance Checklist

Each required assembly has a specified variant, expected geometry and a check. Define completeness in terms of the views and functions in the brief.

### 3DM.Auto.11:8 - Common Anti‑Patterns and How to Avoid Them

If you took the parts map as an instruction to cut up the body, return to the overall shape before separating the parts.

### 3DM.Auto.11:9 - Consequences

You can see which parts you can refine in parallel and where you need another viewing angle.

### 3DM.Auto.11:10 - Architectural Rationale

An explicit list of assemblies reveals missing parts and unnecessary mechanisms alike.

### 3DM.Auto.11:11 - SoTA-Echoing

Jahirul Amin distinguishes the original image, the mesh layout sketch and the parts breakdown. Ian Tan compares individual cars. For AI work, we add a check on every generated boundary. A single pooled board is quicker for shared features. Separate the boards as soon as a mount or seam differs. Recombine evidence only after that feature agrees.

### 3DM.Auto.11:12 - Relations

3DM.Auto.1 establishes whether the reference material is sufficient. 3DM.Auto.12 checks placement. 3DM.Auto.27 compares the model as built with the specified parts list. The next task selected under 3DM.Auto.28 may cross part boundaries. Keep the full list of assemblies in the brief for the final check.

### 3DM.Auto.11:End

## 3DM.Auto.1 - Which views suffice for the required accuracy

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.1:1 - Problem frame

Start with one part. Complete the sentence ‘Once I have modelled it, I must be able to…’. Choose a property you can check, such as the height of the lower edge, the width of the door at a particular level or the ability to move a seam without changing the convexity of the surface.

### 3DM.Auto.1:2 - Problem

How many reference images do you need to substantiate this particular result?

### 3DM.Auto.1:3 - Forces

One well-chosen angle reveals the characteristic silhouette. A series of nearly identical angles still leaves depth uncertain. A drawing may depict a different version of the car.

### 3DM.Auto.1:4 - Solution

1. Specify the body style, variant, positions of moving parts, model scale and intended use. For each important area, record the required property and the permissible error or visual check. If the client has specified no tolerance, label your chosen check as a working check. Do not imply that it has industrial significance.
2. Match sources to properties. A side view constrains longitudinal position and height. A plan view helps establish width. An end view shows the transverse envelope. Oblique views taken from widely separated angles help connect lines and estimate depth. For a technical requirement, give preference to a dimensioned drawing of the correct variant. Check that the dimension arrows refer to the right points and establish whether the stated width includes the mirrors.
3. Distinguish visible areas from hidden ones. Label the origin of each significant value as ‘measured’, ‘calculated’, ‘assumed’ or ‘suggested by the generator’. Keep the input values and units for each calculation. Symmetry alone cannot confirm that there is a flap on the other side of the car. On a single view, show two plausible projections wherever the missing depth would change a joint. Do not promote a generated view to an independent measurement.
4. Before fitting, set aside an available view or at least a few landmarks for checking. If you have no independent material, say that you have checked only for agreement with the data used in fitting. Specify a trial edit and an area that must stay in place.
5. One or two images of a familiar car may suffice for a sketch. For a consistent shape, check whether the observations distinguish between materially different variants. If you need an exact dimension that is still unknown, keep the part of the model common to the variants and identify one missing measurement. If the brief allows an estimate, show how it affects the result.

### 3DM.Auto.1:5 - Archetypal Grounding

In this worked example, the car has a known wheelbase of 2700 mm and the axle centres are 900 pixels apart in profile. On an aligned orthographic image, this gives 3 mm per pixel. A visible seam 180 pixels high measures about 540 mm on the car and, at 1:20 scale, 27 mm on the model. Two versions of the beltline that differ in depth by 12 mm give the same profile. You can keep both for a sketch. To establish the exact width, you need a transverse constraint at the relevant height.

### 3DM.Auto.1:6 - Bias‑Annotation

Photographs of an attractive car can overshadow a less striking image of the right version. Use a distinguishing feature to check the variant before fitting to several images together.

### 3DM.Auto.1:7 - Conformance Checklist

Each required quantity has a known basis or an identified gap. The permitted class of result, the feature to check and the limits of the claim are clear. Full-size and model units are distinguished.

### 3DM.Auto.1:8 - Common Anti‑Patterns and How to Avoid Them

Generating a missing view can help you explore a variant. Treating it as a second measurement gives the initial guess the appearance of corroboration.

### 3DM.Auto.1:9 - Consequences

You can start on part of the body with incomplete reference material. As measurements become available, revisit only the decisions that depend on them.

### 3DM.Auto.1:10 - Architectural Rationale

The number of views alone cannot tell you whether the coordinate you need is observable. Test this by comparing two plausible shapes that call for different actions.

### 3DM.Auto.1:11 - SoTA-Echoing

How do you assemble enough reference material? We adopt Ian Tan’s practice of grouping photographs by individual car from his account of modelling the Ferrari 330 P4. We add a check on the specific property in question. A fixed list of four views is simpler, but misses differences in equipment and hidden areas. The selection criterion changes when the brief calls for measurements of every part. The original dimensions then become a separate deliverable.

### 3DM.Auto.1:12 - Relations

3DM.Auto.2 assesses the suitability of individual lines. 3DM.Auto.3 checks agreement between views and 3DM.Auto.4 establishes how much uncertainty in depth remains. 3DM.Auto.9 uses the observations set aside for checking.

### 3DM.Auto.1:End

## 3DM.Auto.2 - How to distinguish a joint from a highlight or a drawn line

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.2:1 - Problem frame

A bright stripe appears on a photograph of a door. Before cutting the mesh, find where the stripe starts and how it ends. Establish what the line represents or identify the explanations that remain plausible.

### 3DM.Auto.2:2 - Problem

The same mark could represent a part boundary, a bend in the metal, paintwork or light. Your choice changes how you build the model.

### 3DM.Auto.2:3 - Forces

Contrast is easy to measure. On a glossy body, a dark reflection can be more conspicuous than a real gap. A generator may alter the perspective of any reference image it redraws.

### 3DM.Auto.2:4 - Solution

1. Describe the line on the original without assuming what causes it. For example, ‘It runs from the rear corner of the window towards the sill and disappears at the trim strip.’ Locate two distinct ends and an intermediate stretch relative to fixed parts. Repeat on another available view. If one end is hidden, bound the visible stretch and leave the continuation open.
2. Test competing explanations. A gap separates parts and usually runs to their boundaries. At a convex ridge, the slope of the sheet metal changes and a reflection may continue across both sides. A stripe of paint stays in place without changing the profile. A contour against the background marks the limit of visibility. The point of tangency that defines this contour may move across the metal as the camera turns. A highlight shifts with the light and viewing angle. Each clue in isolation is ambiguous.
3. If wheels or mouldings obscure the area, give ImageGen a copy of one view. One possible prompt is ‘Keep the framing and the positions of the windows. Remove only the trim strip. Continue the metal through the obscured area. Do not add a seam.’ For comparison, request a second version in which the convex surface follows a different path. Use a separate copy for the edge layout. Compare the line ends on both copies with the original. Count the rows actually drawn and mark any breaks in the strokes.
4. Mark the search area on the original and locate the line afresh. If consistent evidence for a joint is scarce, build the overall shape and leave a note saying ‘possible seam’. If you confirm a step, retain both sides of it. If you can see only a highlight, do not use it to fix the position of the ridge.

For each line, briefly record its type, ends, obscured stretches, an alternative explanation and an action that will distinguish the possibilities. If no generator is available, mark up the original and keep the proposed continuation separate.

### 3DM.Auto.2:5 - Archetypal Grounding

In a trial on the W124 body side, the sketch was expected to show 11 transverse rows. The actual count was 12, with seven longitudinal lines. Four of the 84 intersections had to be reconstructed. The lower stroke marked the limit of the sketch. Comparing it with the top of the trim strip gave a discrepancy of 31.00 pixels. Measuring the physical trim line on the same surface gave 0.66 pixels. Rebuilding the guide surface to match the lower stroke would have been a mistake.

Consider the reverse situation in a worked example. In two views the edge of a door runs to the same corner of the sill. The camera and transverse shape have been checked. On the model, the panel boundary meets the sill 8 mm beyond that corner. In this case, keep the overall shape and move the panel division.

### 3DM.Auto.2:6 - Bias‑Annotation

Painting out obstructions favours a smooth interpretation. A sharp step beneath the trim strip remains possible until an observation rules it out.

### 3DM.Auto.2:7 - Conformance Checklist

Both ends are identified or their absence is explained. It is clear where the object itself is visible, where the line has been extended and what action the evidence allows. A second generation does not count as an independent observation.

### 3DM.Auto.2:8 - Common Anti‑Patterns and How to Avoid Them

Tracing every high-contrast stripe creates unnecessary edges and dents. If a stripe is ambiguous, first compare how the reflection moves relative to the visible window boundary.

### 3DM.Auto.2:9 - Consequences

AI can use a strong visual cue while keeping the seam free to move. This requires another look at the original.

### 3DM.Auto.2:10 - Architectural Rationale

The sketch suggests where to place the lines. What causes each line determines how to build the surface. Establish these causes before choosing the number of vertices.

### 3DM.Auto.2:11 - SoTA-Echoing

How should you read a mesh sketch? Jahirul Amin’s 2020 Sunbeam Rapier tutorial shows the original, the edge flow and the breakdown into parts separately. We keep this distinction. For generated images, we add a check against the original boundaries. Direct tracing is faster, but the 12 × 7 trial revealed a shift in the sketch. Even with an exact overlay and no redrawing, you still need to check what the stroke represents.

### 3DM.Auto.2:12 - Relations

3DM.Auto.1 determines whether assumptions are permissible. 3DM.Auto.3 receives pairs of landmarks and 3DM.Auto.8 a confirmed joint. 3DM.Auto.9 checks whether the right feature was measured.

### 3DM.Auto.2:End

## 3DM.Auto.28 - When to refine a shape and how to return to the whole

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.28:1 - Problem frame

The body contour already looks convincing, yet the surface seems to have lost a characteristic change of direction when you look at the car as a whole. Or you may need to choose between two cross-sections that affect the fit of neighbouring parts before you even build the first panel. You cannot tell in advance where you will need to model the shape in detail or how much detail you will need. Another reason to start refining the shape arises when a check has passed in one area and you are about to base a decision for other areas on that result.

### 3DM.Auto.28:2 - Problem

How do you identify for yourself which problem affects the likeness, solve it in sufficient detail and decide whether to keep the result in the original model? How do you choose where to test if the problem is still invisible in the overall view?

### 3DM.Auto.28:3 - Forces

A close-up shows how the edge turns inwards. The overall view shows where the turn should begin. A part in isolation can look convincing even when it fits poorly. A single misaligned camera can also create a dozen apparent defects. Time spent on the internal construction of one headlight may leave the entire opposite end of the car unchecked. It is easy to obtain a repeatable answer in a convenient spot. To apply it elsewhere, you need to know whether the conditions it depends on still hold.

### 3DM.Auto.28:4 - Solution

**Recursive Shape Refinement** (RSR) starts with a question about the current result. Whenever answering it requires you to solve another problem independently, apply the same method to that problem. Once you have an answer, return to the decision that prompted the closer examination.

**Before modelling, decide what could change your decision.** State the property you need and the observation that would make you abandon your chosen method. For an existing model, recover this condition before the trial. Suppose you want to sweep a single frame profile round the entire perimeter. If the inner edge folds over at a bend, change the profile or the way you sweep it. Visual likeness, ease of editing and physical fit may each call for a different trial.

**1. Show what needs explaining.** Take the original and build the simplest shape in Blender that can already show the feature in question. Sometimes two curves and a cross-section suffice. For an existing model, use its current state. Compare the original and the render, first in full and then in areas enlarged by the same factor. Keep the surrounding landmarks in the frame. Look for anything you may have missed that is visible only in the original. Distinguish the observation ‘the bright stripe disappears below the headlight’ from the hypothesis ‘the bumper needs raising’.

**How to choose an area when no defect is visible.** Imagine an error that would still allow the existing check to pass. Examine the geometry itself to find where the conditions that could produce this error differ substantially from those already tested. For a given construction method, compare a typical location with the most difficult one in terms of the chosen feature. The feature must explain the risk. For a profile, this might be a tighter bend at the same width. For a mesh edit, it might be a smaller distance between control rows for the same movement. If the construction of the joint itself changes, examine it separately.

First make sure that the trial can distinguish the suspected error from a correct result. Then run it on the evaluated geometry with the required modifiers enabled. Keep conditions comparable and check what happened to neighbouring parts. If the conclusion depends on how you made the edit, compare the possible approaches. To compare equivalent surface edits, match the physical extent of the area and the actual response after smoothing. To test how easy it is to select vertices, make a separate comparison using equal movements of the control points and state the extent of the affected area. Use the extreme value to choose the location. Judge the decision by its consequences.

If the original check already covers all relevant conditions, use it. If a significant difference remains untested, limit the conclusion to the areas tested. A failed trial gives you reason to revisit the construction even when the render looks convincing.

**2. Decide what to do next.** Ask yourself ‘What will I do differently depending on the answer?’

| What you have established | Next action |
|---|---|
| The cause is clear and you know an edit you can test | Make the edit on a copy and repeat the original check. There is no need to subdivide the task further |
| Several widely separated features show a consistent shift | Check the camera alignment and the overall framework against landmarks outside the disputed area. Once you have corrected them, look for local differences afresh |
| The choice depends on an unknown boundary, profile, relative position or other intermediate result | Define a separate task and go to step 3 |
| All plausible variants call for the same next step | Take the common step. Keep track of the difference until it affects an action |
| Conditions change in the next area and you can still adjust the shape without rebuilding dependent parts | Test a typical and a difficult location before applying the result elsewhere. If the property fails the test, investigate the cause in step 3 or correct it directly if it is clear |
| The variants call for different actions and the available observations cannot distinguish them | Keep reversible variants or the common portion. Identify the missing observation and carry that limitation back to the original task |

**3. Set the boundary according to the cause.** Include everything you need to test the relationship, even if the boundary crosses several parts. Leave stable landmarks outside it. If a stripe disappears below a headlight, you may need the lower edge of the lamp, the trim strip, the start of the front wing and part of the bumper. If they have all shifted together, extend the area to their common guide. If only the return on the trim strip is wrong, its transverse profile and two adjoining interfaces will suffice.

Before the trial, save the original state, the camera and the check you will return to. State the task briefly. For example, ‘I need the trim strip profile to choose the height of its leading edge. The fit of the headlight and the line of the front wing must stay unchanged.’ Decide how many such refinements you need as you work.

**4. Solve the new problem in the same way.** Start at step 1 for the area you have selected. Carry over the scale, variant, confirmed observations and constraints. Return to the originals at their available resolution. Choose a view or section in which the competing variants give different results. Obtain new reference views if necessary. Start by testing the simplest construction that can distinguish the variants.

For a complex transition, draw guide curves through characteristic points and add cross-sections before, within and after the turn. Build a sparse mesh between the contours, connect it to its neighbours and check the smoothed surface and the profile on the reverse side. To check the fit, temporarily hide the infill. To check a highlight, keep the common surface and sweep a long strip of light across it. To check physical compatibility, restore the thickness and all mating solids.

Given a copy of a reference view, ImageGen can illustrate two explanations for a single line or suggest how rows might run across several panels. Check that the landmarks still match the original. Represent the difference between the variants in two Blender constructions you can test. Agreement with a generated image alone cannot settle a question of depth.

If the choice at this stage again depends on a separate question, repeat steps 1–4 for that question. For example, to decide how far the trim strip should project, you need to know where the glass ends. That means distinguishing the edge of the glass from a reflection. A second photograph may settle this last question immediately. Carry the boundary you have identified back to the preceding task, build the trim strip profile and only then check the front end.

**5. Bring the result back and check how it works.** The result may be geometry, an established boundary, a hypothesis you have ruled out or a limit on the accuracy you can achieve. State what action this now allows. Restore the surroundings and repeat the comparison that prompted the work. Use the same camera, framing, scale and lighting. If you corrected the camera itself, render both versions again with that camera and check its alignment against other landmarks.

Check the original feature, the neighbours you intended to preserve and another angle or cross-section that could reveal a side effect. For a physical model, also check contacts, hidden faces and the required movement. Keep the edit when it produces the required change in the original task and passes these checks. If the improvement is partial, explicitly record what remains for the next trial. If a property you intended to preserve deteriorates, undo the trial. Keep a record of why it failed. If the local result is correct but the original defect remains, test a different cause or reconsider the boundary. Return through each outstanding question in turn until you reach the original brief. When you return to the whole, state where else the answer applies and which features of the construction justify that conclusion.

**6. Stop refining at the right time.** You have done enough when the original condition is met and the essential constraints still hold. If further differences have no bearing on the required view, fit, editing or physical construction at the specified scale, move on. Scale alone does not set a tolerance. If you find yourself repeating the same question with the same data and the same trial, stop that branch of the investigation. Resume it when a new observation, a different test that can distinguish the alternatives or a change in requirements warrants it. Any significant unresolved discrepancy stays open when you check the whole.

### 3DM.Auto.28:5 - Archetypal Grounding

**BMW E31, twin central grilles.** The two dark openings were compared in a head-on photograph and a render of one of the models. Camera alignment relied on features outside the openings. With both images scaled to a width of 1390 pixels, the mean width of a single dark area was similar, at 97.4 pixels in the photograph and 99.2 in the model. The distance between centres differed appreciably, at 112.1 and 122.8 pixels respectively. The figures are medians taken over five horizontal lines at three brightness thresholds. On each line, the centre of each area was taken as the midpoint between its edges.

The first question was whether moving the grilles closer together without changing their width would help. On a temporary copy at 1∶20 scale, the frame, backing and slats on each side were moved together. This raised a second question. Would the inner arcs stay separate over their full height? To find out, the evaluated surfaces of the surrounds were compared in Blender.

| Trial on each side | Distance between centres in front view, pixels | Findings on returning to the whole |
|---|---:|---|
| Original position | 122.8 | A gap of 0.638 mm remained between the extreme points of the frames along the transverse axis |
| 0.42 mm towards the centreline | 111.9 | The frames intersected. The trial was rejected despite the almost exact match in front view |
| 0.25 mm towards the centreline | 116.4 | The frames remained separate. In the oblique view, the distance error increased in 10 of 15 comparisons. The edit was rejected |

Both trials were undone. The useful finding was that neither of the two simple shifts was justified. The next step is to recheck the oblique camera against neighbouring landmarks and compare the outer arcs, inner edges and seating depth separately. The bright interval includes reflections and surrounds. Its width in the photograph cannot establish the thickness of the central divider. The trial figures apply only to this scene.

**W124, edit retained in the framework.** The task was to reduce the excessive rearward sweep of the upper arc of the frame while preserving the fit of both headlights. Comparing two variants established the extent of the edit. Keeping the original starting points of the bonnet creases alongside the new frame left a gap of 0.348 mm on each side. The edit therefore included both dependent points on the bonnet. The gaps closed, the arcs adjoining the headlights stayed unchanged and the rearward sweep of the seating curve fell from 0.203 to 0.014 mm. Surface modelling could resume with a consistent framework. The highlight on the panel still needs checking.

**Another case, the rear pillar.** Suppose the side window looks short in an oblique view. First compare the top of the door and the roofline with the photograph. If they have shifted together, check the camera. If the outer edge of the aperture matches, hide the seal. If this restores the clear opening to the correct length, compare the width and fit of the seal in cross-section. After editing, restore the seal and check the whole window. Moving the pillar at this stage would be premature. If the only photograph shows a highlight obscuring the edge, keep both explanations open until you have another view.

In a separate trial on the body, one control vertex was lowered by 0.10 mm. The surface stayed smooth on a typical part of the body side. Where the vertex spacing narrowed to about 0.01 mm, a fold appeared. Distributing the movement gradually kept the surface free of folds at the same maximum displacement of the smoothed surface, about 0.044 mm. The decision depends on the intended operation. A gradual shift is suitable for adjusting the overall convexity. To edit the tightly spaced edge independently, you will need to redistribute the rows and repeat the trial. These values apply to this mesh.

### 3DM.Auto.28:6 - Bias‑Annotation

It is easier to spot an inaccuracy in a part you have already built than to notice a missing characteristic transition. Start your review with the original. After a successful close-up, restore the usual image size. When choosing between two explanations, specify in advance which observation would make you abandon the one you favour.

### 3DM.Auto.28:7 - Conformance Checklist

For a significant edit, you can show what raised doubts, why a separate task was needed, the answer you obtained and how it changed your decision in the original view. You know which features of neighbouring parts stayed unchanged and what remains unchecked. If you reject the edit, you can restore the original geometry. There is no need to list every future subtask in advance. Before extending a conclusion to other areas, state which change in conditions could invalidate it, where you tested this and which cases remain open.

### 3DM.Auto.28:8 - Common Anti‑Patterns and How to Avoid Them

If another close-up merely enlarges the same pixels, change the viewing direction or measure a cross-section. If each repetition of an edit prompts a compensating edit to a neighbouring part, return both to their common guide and resolve the joint together. If you achieved a numerical match by letting parts intersect, restore the previous version and reconsider the profile. If the longest face lies on a flat area, check whether its length could actually impede the required edit. If the cause lies elsewhere, change the feature you use to select the area.

### 3DM.Auto.28:9 - Consequences

A complex joint may require more trials than an entire simple panel. A sufficient direct answer saves unnecessary investigation. If you change the common guide, recheck every result that depends on it.

### 3DM.Auto.28:10 - Architectural Rationale

The list of vehicle assemblies specifies what must exist. The course of refinement determines which answer the next action depends on. One task may cover several objects, while one part may need several independent checks. Keeping the original question in view tells you when to end each check. The extent to which a result applies elsewhere depends on shared conditions. A symmetrical silhouette, the same part name or a common material alone cannot establish that similarity.

### 3DM.Auto.28:11 - SoTA-Echoing

Chris Plush’s shared surface and line planning, along with Darrin Lile’s practice of building neighbouring assemblies and revisiting them, offer ways to work on the shape. In the W124 trial, editing the frame affected the starting points of the bonnet creases while the headlights stayed fixed. The rule for choosing a nested task independently and returning to the original task is proposed here for AI. The BMW trial tests two shifts. The ability to find all significant differences independently on another car still needs testing. The comparison of typical and difficult locations was added following an independent acceptance review of one assembly. Whether this way of choosing locations carries over to other cars remains open. A local overlay costs less than a rebuild. If it improves while an adjacent opening closes, compare both edits in the assembly and return to the shared constraint.

### 3DM.Auto.28:12 - Relations

3DM.Auto.1–2 establish what is known about the feature. Use 3DM.Auto.9–10 to check an existing model. Apply 3DM.Auto.13 for a new guide, 3DM.Auto.14 for row flow and 3DM.Auto.5–8 for joining surfaces. Choose the construction method according to the cause you identified. For example, 3DM.Auto.16–19 help with the front end and 3DM.Auto.22 with glazing. Where necessary, 3DM.Auto.26 checks the physical consequences. For an assembled car, complete the return to the whole under 3DM.Auto.27.

### 3DM.Auto.28:End

# II. The 3D curve framework

## 3DM.Auto.3 - How to align drawings and match a camera

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.3:1 - Problem frame

If you can see the wheels in profile, mark their centres and draw a line through the axle centres. Compare it with the road line. The aim is to establish a common coordinate system and list the discrepancies you cannot yet justify correcting by moving vertices.

### 3DM.Auto.3:2 - Problem

Scale, the tilt of the drawing sheet, perspective foreshortening and actual differences in body shape produce similar deviations.

### 3DM.Auto.3:3 - Forces

Fitting a drawing to all dimensions at once conceals distortion in the drawing. Fitting a single camera to one door can produce a convincing match while the depth of the entire body side is wrong.

### 3DM.Auto.3:4 - Solution

**Drawing.** Set the origin at the centre of the front axle. A convenient convention has X pointing to the car’s left, Y towards the rear and Z upwards. Ground level then lies below zero. When you look at the left side from the positive X direction, the nose appears on the left. Distinguish the left side of the car from the left side of the image.

Find the horizontal reference and the angle of rotation for each view independently. Align the profile with the road line. For an orthographic side view with square pixels and a longitudinal wheelbase B, take the absolute horizontal pixel interval b = abs(u_rear − u_front) after alignment. Check that b is nonzero and that the marks belong to the same side. Use s = B/b. Preserve the vertical offset of the centres. Use the sloping segment only for a specification that explicitly gives its length, with the corresponding pixel segment. With the nose on the left and the row index v increasing downwards, use Y = (u − u₀)s, Z = (v₀ − v)s. If the centres are at different heights, check the wheel radii and ride height. Repeat the calibration for the plan view using the available length and the centreline. For the end view, establish the centre and scale using the known body width. Treat the mirrors separately.

For example, a 2700 mm wheelbase and offsets of 900 pixels along the road and 30 pixels vertically give 3 mm per pixel. The rear centre lies 2700 mm along the car and 90 mm above or below the front centre, assuming an undistorted drawing. Using the diagonal as the denominator would recover only 2698.50 mm along the car. Equal heights hide this mistake. On a perspective photograph use the camera fit below.

Check at least one dimension you did not use for fitting. Compare the heights of the roof, sill and lamps from a common datum. If all heights are proportionally greater, try a separate vertical scale as a second hypothesis. If one line still differs, treat the discrepancy as local. Record which view determines each coordinate and why. Do not stretch part of the body to make all the strokes coincide.

**Photograph.** In Blender, set the frame dimensions and pixel aspect ratio. Set the photograph as the camera background and fix the crop. Assemble spatial landmarks from the aligned projections. Select several well-separated points at different heights and depths, such as wheel centres, ends of lamps and corners of windows. For an initial estimate, set the perspective and camera direction from the visible sides of the car. Adjust position, rotation and, if the angle of view is unknown, focal length. Alternate between matching overall scale and perspective foreshortening. If you know how the image was cropped, allow for the offset of the optical centre. Change one group of parameters at a time.

For numerical fitting, minimise the distances between the projections of these points and the corresponding marks. Try different initial distances and focal lengths. Compare the directions and magnitudes of the errors on another set of landmarks. If different cameras explain the observations equally well but yield different depths, keep the range. If there are too few landmarks, keep the photograph for a qualitative check of the view. For each camera, save the image dimensions, alignment points, residuals, limitations and settings needed to repeat the fit.

**How to fit a camera numerically.** If the lens characteristics are unknown, start with a distortion-free model with the principal point at the centre of the frame. State this assumption explicitly. The parameter vector contains three angles of rotation in radians, three coordinates of the camera centre and the focal length in pixels. For a world point P, subtract the camera centre and rotate the result into Blender’s local camera coordinates (x, y, z). In front of the camera, z is negative. For square pixels, width W and height H, the projection is u = W/2 + f·x/(−z), v = H/2 − f·y/(−z). With horizontal sensor fit, the focal length in millimetres is f·sensor width/W.

Stack the residuals for u and v relative to their respective image marks in a single column r. To obtain each column of the matrix J, change one parameter by a small step, recalculate r, subtract the previous value and divide by the step. Start with 0.00001 radians for an angle, one ten-thousandth of the wheelbase for position and 0.1 pixels for focal length. Halve the step and check that the conclusion still holds. Find the correction d that minimises the sum of the squares of the components of Jd + r. In NumPy, for example, use np.linalg.lstsq(J, -r, rcond=None). The first value returned is d. Try adding the full correction d, halving it as needed until the error decreases. Reject a negative focal length, points behind the camera or a degenerate solution. If there is no improvement, stop and compare with a different starting point.

Check the uncertainty in the coordinates of the landmarks themselves separately. For example, the centre of the wheel rim may lie at a different depth from the outer edge of the tyre. If changing the depth within its permissible range improves the fit at the check points but worsens it at the fitting points, keep both calibrations and assess which conclusions hold for both. Do not use the observations set aside for checking to select the best calibration and then claim them as an independent check.

### 3DM.Auto.3:5 - Archetypal Grounding

In a worked example, the height in the side view is 1350 mm after scaling by the wheelbase. In the end view it is 1380 mm after scaling by the width. Testing a candidate with a vertical scale factor of 1350/1380 makes the roof heights match by construction. If the lamp centre is now 18 mm higher, that is a separate discrepancy. Do not claim it has been resolved because the roof heights agree.

### 3DM.Auto.3:6 - Bias‑Annotation

Choosing one sheet as the reference amplifies its errors. The suspension position also affects the overall height. Retain separate checks for axle heights, longitudinal spacing and a dimension outside the fit.

### 3DM.Auto.3:7 - Conformance Checklist

Units and sides are marked. The features used for alignment and checking are distinct. Residual errors are stated, or the reason for declining a quantitative camera fit is given.

### 3DM.Auto.3:8 - Common Anti‑Patterns and How to Avoid Them

Substituting coordinates from a perspective photograph into the formula for an orthographic view produces false taper. Check against widely separated landmarks.

### 3DM.Auto.3:9 - Consequences

You can move vertices in a common coordinate system while retaining an explanation for incompatible views. Setting up the cameras requires additional measurements.

### 3DM.Auto.3:10 - Architectural Rationale

If you adjust the shape and camera simultaneously to match a single line, one shift can mask another. Fitting them separately makes the error observable.

### 3DM.Auto.3:11 - SoTA-Echoing

How do you align the views? In the W124 trial with four projections and two left-side photographs, the camera setups were rebuilt from landmarks. We keep fitting and checking separate. Overlaying a drawing at a single scale takes less work and suffices when the check dimensions agree to within the stroke width. Otherwise, we add a check for each view. Revisit the estimated parameters when a camera calibration becomes available.

### 3DM.Auto.3:12 - Relations

3DM.Auto.2 identifies corresponding physical features. 3DM.Auto.4 uses the resulting axes and rays. If 3DM.Auto.9 reveals an overall error, return to the landmarks for that camera.

### 3DM.Auto.3:End

## 3DM.Auto.4 - How to recover depth without existing cross-sections

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.4:1 - Problem frame

You know the side profile, but how far the metal projects outwards is still uncertain. Choose one distinctive point. Establish its transverse coordinate or produce two different shapes that the evidence cannot yet distinguish.

### 3DM.Auto.4:2 - Problem

No cross-sections are available. You need to reconstruct guides for the mesh without presenting smooth interpolation as a measurement.

### 3DM.Auto.4:3 - Forces

Orthographic views simplify alignment. However, the outer edge in plan may lie at a different height and the outer edge in the end view may lie at a different position along the length of the car.

### 3DM.Auto.4:4 - Solution

1. Place transverse planes at characteristic positions along Y. Start with the ends of the area, a change in shoulder slope, the transition across the door and the point of maximum width. At each position, read the heights Z from the side profile only for lines you can identify.
2. For a point visible both in plan and from the side, check its longitudinal coordinate and the surrounding features. Take X from the plan. Use a contour with no corresponding point only as a constraint. On the left side, with X pointing outwards, the value of X at any height must stay within the outer envelope in plan at the same Y, allowing for error. Check whether protrusions are included.
3. If you know the parameters of two cameras, draw rays from their centres through the marks for the same point. Find the closest pair of points on the rays, take their midpoint and project it back into both images. If the gap is large, the point lies behind a camera or the error exceeds the reading precision, look for a false correspondence. With one camera and a known Y, you can intersect the ray with the plane at that Y. This estimate becomes unstable when the ray runs nearly parallel to the plane.
4. Move the marks within the width of the stroke and repeat the calculation. If the spread in depth affects the decision, keep the interval. If you have only an envelope, build two transverse profiles with the same boundaries and different convexities. For example, between two points with parameter t running from 0 to 1, add 4at(1 − t) to the linearly interpolated X. The parameter a sets the additional outward projection at the midpoint. Choose it according to the space available inside the envelope and the task.
5. Connect neighbouring profiles longitudinally. For each guide point, record Y, Z, X or its range, the source and the check to use. Check the evaluated surface against the end views as well. At a fixed height, read the maximum outward projection of the body in the end view. Where visibility is comparable, this gives an upper bound for points on the body side at that height. Exclude mirrors and visible wheels and check whether the metal is obscured. If the projection exceeds the envelope by more than the stroke width and registration uncertainty allow, reconsider the original point, sign, units or profile. If drawings conflict, state the discrepancy with each separately. If two variants are admissible, choose a reversible one for the sketch and keep the alternative.

### 3DM.Auto.4:5 - Archetypal Grounding

In this worked example, all dimensions are in millimetres on the model. At Y = 40, the profile points have coordinates (Z, X) = (20, 42) and (40, 41). At height 30, the linear variant gives X = 41.5. With a = 0.6, the result is 42.1. If the plan permits a maximum of 42.4, both midpoints pass this check. A reliable maximum of 42.0 with an uncertainty of 0.02 rules out the second variant. Check the entire interval as well. Here the second profile is X = 42 + 1.4t − 2.4t². Its maximum is about 42.2042 at t = 0.2917. A limiting width of 42.15 would pass the midpoint and reject the profile.

### 3DM.Auto.4:6 - Bias‑Annotation

This function works well for a single convexity. It cannot describe a return in the sheet metal or a multivalued profile. For a return, divide the area into sections with their own parameters.

### 3DM.Auto.4:7 - Conformance Checklist

Observations of the same point agree. Envelopes are distinguished from points. The sensitivity of depth to how the image is read has been checked. The limits on the use of any unconfirmed area are clear.

### 3DM.Auto.4:8 - Common Anti‑Patterns and How to Avoid Them

Copying the end contour into every cross-section turns the body into an extruded profile. Check at least the start, middle and end of the area in plan.

### 3DM.Auto.4:9 - Consequences

You can refine the final shape in sections. You have more assumptions to keep track of, but you can see which measurement to obtain next.

### 3DM.Auto.4:10 - Architectural Rationale

The position of a point and the boundary of its possible positions convey different information. Keeping this distinction allows you to build the shape even when the problem is underdetermined.

### 3DM.Auto.4:11 - SoTA-Echoing

What depth does the evidence support? In the W124 trial, four projections and two photographs without cross-sections allowed us to reconstruct a guide surface, yet an alternative depression barely changed the projected seams. We adopt reconstruction from corresponding features and add a competing cross-section. A single smooth interpolation is quicker for a rough sketch. Where the variants can be distinguished, test both. A direct measurement replaces the assumption at the measured location.

### 3DM.Auto.4:12 - Relations

3DM.Auto.3 supplies the view parameters. The resulting cross-sections set targets for 3DM.Auto.5 and 3DM.Auto.7. 3DM.Auto.10 distinguishes between variants in the spaces between guides.

### 3DM.Auto.4:End

## 3DM.Auto.12 - How to lay out the main volumes and check the overhangs

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.12:1 - Problem frame

You have the overall dimensions and at least one view. You can still reposition parts without rebuilding surfaces.

### 3DM.Auto.12:2 - Problem

How can you spot conflicts between the nose, interior, wheels and rear of the car early on?

### 3DM.Auto.12:3 - Forces

Aligning a drawing by overall length can easily conceal an incorrect wheelbase. Tyres take up space under the body as well. The width across the mirrors differs from the width of the sheet metal.

### 3DM.Auto.12:4 - Solution

1. Set up the road plane and the axis of symmetry. Choose the units and origin. With X pointing to the car’s left as it travels forwards, Y towards the rear and Z upwards, a convenient choice is to set Y = 0 at the centre of the front axle. If you have already aligned the framework, retain its origin.
2. Place four cylinders using the outer dimensions of the tyres and the track width of each axle. Add provisional volumes for the body, passenger compartment, seats, floor, engine bay, boot and both bumpers. Mark any assumed depth. For a moving part, mark out the volume it sweeps through during its travel. For provisional circular tyres set the centre height to the radius. If the axle heights are known under load, keep them and mark where each temporary cylinder crosses the road. Resolve the contact patch in 3DM.Auto.20 before accepting the layout.
3. Set the longitudinal limits using the overhangs. From the front and rear, check the width across the shoulders, the convergence of the pillars and the space for the wheels. From the side, check how the seats fit between the road and the roof, the height of the glazing and the positions of the axles relative to the openings.
4. Save an overall view and a view of one area at greatest risk. If you find a conflict, check the alignment and the source of the dimension before applying local scaling. For a trial blockout, choose a simple lid or wing with known endpoints.

### 3DM.Auto.12:5 - Archetypal Grounding

For the BMW E31 at 1∶20 scale, a length of 4780 gives 239 mm, a width of 1855 gives 92.75 mm, a height of 1340 gives 67 mm and a wheelbase of 2684 gives 134.2 mm. This leaves a total of 104.8 mm for the overhangs. Divide this between them using the original profile. For a front overhang a, the extreme Y coordinates are −a and 239 − a.

### 3DM.Auto.12:6 - Bias‑Annotation

A projection without mirrors and a photograph with mirrors have different outermost points.

### 3DM.Auto.12:7 - Conformance Checklist

Dimensions are stated together with the parts they include. All four wheels rest on the road within the chosen approximation. The volumes have been checked in plan, in profile and from both ends, with omissions stated. Label each inspection view as a view of the model or an independent source. A model plan can show an internal clash even if no source confirms the width.

### 3DM.Auto.12:8 - Common Anti‑Patterns and How to Avoid Them

If the body has been stretched to the required length but the wheelbase is wrong, restore alignment using the wheel hubs.

### 3DM.Auto.12:9 - Consequences

You can replace the rough volumes independently while keeping their neighbours in position.

### 3DM.Auto.12:10 - Architectural Rationale

Checking how much space the parts occupy takes less work before you add seams and thickness.

### 3DM.Auto.12:11 - SoTA-Echoing

The practice of laying out the assemblies together early on comes from a study of Ilya Chernobrov’s work. Darrin Lile inspired the small panel trial. Try a small panel first if its endpoints and surrounding volumes are known. If the same wheelbase admits two overhang splits, that trial cannot locate the bumper. Block out both ends and the cabin first, accepting the extra setup. Return to the lighter trial once the placement is constrained.

### 3DM.Auto.12:12 - Relations

3DM.Auto.3 and 3DM.Auto.11 supply the inputs. The result constrains 3DM.Auto.13, 3DM.Auto.20, 3DM.Auto.23 and 3DM.Auto.24.

### 3DM.Auto.12:End

## 3DM.Auto.13 - How to build a 3D curve framework for the whole car

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.13:1 - Problem frame

You have laid out the main volumes. You have several observations of a long contour but no ready-made cross-sections. You will need to fit parts together in different areas of the body.

### 3DM.Auto.13:2 - Problem

How do you build a 3D curve framework that you can check and return to when editing the surface?

### 3DM.Auto.13:3 - Forces

A single stroke in plan sometimes connects points at different heights. A part may have a closed contour while a crease fades away. Joining inaccurate curves with extreme precision preserves the error.

### 3DM.Auto.13:4 - Solution

1. Create a collection of curves you can hide. Start with the centreline profile from bumper to bumper, running over the bonnet, windscreen, roof and rear window. Draw separate curves for the roof edges, the bottoms of the windows, the shoulder, the line of maximum width and the sill. At each end of the car, connect these paths to the actual boundaries. Put the axes, overall dimensions and wheels in a separate group.
2. On each contour, identify the ends, intersections with neighbours, changes of direction and the region of greatest curvature. Read Y and Z from the side projection. At the same Y in plan, determine X for the same physical line. Use the front view to check X and Z. If a vertical line crosses the contour twice, record which branch you need. For photographs, use cameras and alternative depths.
3. In Blender, create Bézier curves with few control points. Store a shared node as a single coordinate triple for all the curves that meet there. For a smooth continuation, align the handle directions and limit their lengths according to the adjacent segments. At a genuine kink, keep the handles independent. Check the intermediate extrema of each segment, including any overshoot beyond the overall dimensions between nodes.
4. Add transverse curves through known points before, within and after a bend. On the roof, connect the centreline height to the two side edges. At the front corner, you will also need horizontal sections at three heights. Keep measured points distinguishable from the arc you choose between them. Use arbitrary sections cut through your own mesh to check smoothness.
5. Close loops that are closed on the car, such as a lamp seat. Mark the open ends of pressed features. Check all specified junctions, symmetrical pairs and deliberate exceptions. Then inspect four orthographic views of the model. Compare only against available projections and oblique originals. Save the baseline framework before creating surfaces. When you change a point, update its connections and compare the other curves with the baseline. Keep alternative depths where an original is missing.
6. Check the consistency of the contours under 3DM.Auto.29. If the edges agree in one view and diverge in another, establish why before filling in the mesh. Separate confirmed constraints from assumptions.

If two contours each agree with the photographs but allow different surfaces between them, check how each surface affects the fit of nearby parts. Examine the area between the contours under 3DM.Auto.28. Two transverse profiles with the same endpoints and different convexities suffice for a trial. Check them in an oblique view, bring the chosen profile back into the framework and recheck the fit of the parts that depend on it.

### 3DM.Auto.13:5 - Archetypal Grounding

For the Mercedes-Benz 230 E W124, the framework grew from 27 curves to the accepted Alpha 02 with 142 curves, including 36 wheel curves. With the origin below the centre of the bounding box and a length of 237 mm, the extreme Y coordinates are ±118.5. Axle positions of −77.75 and +62.25 give a wheelbase of 140 mm and overhangs of 40.75 and 56.25. The midpoint of the wheelbase lies 7.75 mm towards the nose from the centre of the bounding box. The remaining discrepancy of about 1.3 mm per side between the tip of the rear insert and the plan view needs a separate qualification. The grille edit in 3DM.Auto.17 uses earlier snapshots. Compare named states before comparing curve counts.

### 3DM.Auto.13:6 - Bias‑Annotation

The number of curves reflects the task. For a single edit, you need only enough contours to distinguish its intended effect from damage to a neighbouring part.

### 3DM.Auto.13:7 - Conformance Checklist

Show one verified spatial relationship, one checked location between nodes and one area of uncertainty, if any. Identify the curves that support each surface you will build next.

### 3DM.Auto.13:8 - Common Anti‑Patterns and How to Avoid Them

If the width curve simply follows the wheel arch, check where the widest part actually lies. If the plan is wrong, do not average its value with an accurate overall dimension.

### 3DM.Auto.13:9 - Consequences

You can edit the framework separately. If you change it, recheck the surfaces that depend on it.

### 3DM.Auto.13:10 - Architectural Rationale

Keeping guide curves separate from the polygonal shape helps you locate the cause of a shift before rebuilding the mesh.

### 3DM.Auto.13:11 - SoTA-Echoing

The W124 trial builds on Chris Plush’s common guide surface by adding a separate layer of curves and a check on neighbours that must stay unchanged. When working with a single simple surface, you can combine the layers. If a direct patch can be edited without affecting a shared endpoint, keep it. Rebuild the shared junction first when the same endpoint would otherwise be fitted independently on two parts.

### 3DM.Auto.13:12 - Relations

3DM.Auto.4 supplies the missing coordinates or a range. 3DM.Auto.12 fixes the overall layout. Use 3DM.Auto.29 to check the geometric consistency of new or supplied contours. 3DM.Auto.14–16 and 3DM.Auto.19 use the result.

### 3DM.Auto.13:End

## 3DM.Auto.29 - How to check the geometry of the curve framework before surfacing

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.29:1 - Problem frame

You already have spatial curves in Blender. You may have built them yourself, received a finished scene or adjusted a contour to match a new photograph. You need to decide which lines can serve as guides for the next area of the body. They may match the image in side view even though one edge veers off to one side in plan.

### 3DM.Auto.29:2 - Problem

How do you check the positions, paths and relative arrangement of the curves, correct an error when the evidence warrants it and preserve the intentional features of the original shape?

### 3DM.Auto.29:3 - Forces

Moving two edges together preserves the gap. Two individually smooth lines can form a wavy strip. Parallel lines converge in perspective and the width of an actual part sometimes varies by design. The more closely you fit a curve to one image, the more important it is to know how much freedom it still has in depth.

### 3DM.Auto.29:4 - Solution

**Start with the area you intend to build.** The engineer chooses where to focus and how closely to examine the shape. Keep the relevant contour, its nearest guides and the related lines visible. Show them in the main view and from an angle that reveals depth. For a strip with two edges, look at how they enter and leave a bend together. If one turns away earlier than the other in plan, you already have a specific question to investigate. For a single contour, its ends, the neighbouring junctions and a reference view suffice.

**Establish what each line defines.** Save the original state. For a framework you have received, first check the units, axes, plane of symmetry, a known dimension and the alignment of the views. If the overall dimensions agree, check an independent landmark as well, such as the position of the axle relative to the nose. Find the corresponding edges on the originals. The outer edge of a window frame and the boundary of the visible glass run close together, but fitting to them produces different openings.

Imagine removing the line. Would the volume itself change, or would you still have to locate a part on an already defined volume? The shoulder of a wing may define the crown of the surface. A cut-out contour limits it, while a seam in smooth sheet metal may follow a surface you have already built. The wheel axis serves as a reference. The role of a single line can change where a smooth joint gives way to a step. Separate these areas. If you are unsure what a stroke represents, return to 3DM.Auto.2. If a curve duplicates a neighbouring one, hide it and trace all its junctions before deleting it.

**1. Check the position.** Find the start, end, a characteristic turn and a stretch in between on the original. Compare the same locations in the working projection and another view. Check their positions relative to landmarks you left fixed during fitting. Align shared nodes in space. An intersection in a photograph alone cannot establish a shared node. For a silhouette seen from a new angle, check the visible envelope, since the point of tangency may shift across the surface.

If the entire assembly has shifted uniformly, check registration under 3DM.Auto.3. If alignment with an ImageGen view changes the specified wheelbase, retain the dimensional reference and check the background image or variant separately. Any change to a guide needs support from the brief or the original observations. If depth is unknown, use 3DM.Auto.4 to establish which variants remain admissible.

**2. Check the path between guides.** Follow the curve without the background image, then restore the original. Before editing, decide where you expect a straight stretch, a smooth arc, a change in convexity, a pronounced kink or a feature that fades away. Check the junctions and the spans between nodes in profile, in plan and from the side of the bend. An extra rise along a straight sill is suspect. A rise and fall on the roof may be necessary.

For a doubtful stretch, sample the curve itself at roughly equal intervals along its length. In the chosen projection, observe the height or lateral offset and the tangent direction. First look for reversals. Then examine how the slope changes. On a smooth rise, the height can increase continuously while the slope steepens and eases several times. Compare with neighbouring stretches and the original view. At a genuine kink, examine the two sides separately. If the projection collapses to a point or hides the bend, change the viewing direction.

In Blender, measure the evaluated curve in a common coordinate system, excluding its display thickness. For an ordinary Bézier segment without deforming modifiers, take the two nodes, the right handle of the first and the left handle of the second. If there is deformation, check the result of that too. A wave can lie between widely spaced samples. Reduce the spacing and shift the sampling positions until your conclusion about the doubtful stretch no longer depends on the sample. If the result remains unstable, check the handles and extrema directly on that segment.

**3. Check the relationship between lines.** Before measuring, state what should hold and where you can see it. For example, edges may follow the same turn in plan, stay at two constant heights or converge smoothly towards the end of a pressed feature. If the only evidence for the relationship is a symmetrical ImageGen sketch, keep it as a hypothesis.

Match points using common cross-sections before, within and after a change in shape. For longitudinal contours, start with transverse planes through the car body. At a bend where such a plane cuts one line twice, follow the required branch from a known node or take sections across the local direction of the curve. Establish the correspondence before measuring. Equal vertex indices or equal parameter values on two splines do not guarantee the same physical location on the part.

| Expected relationship | What to compare | Error you might miss |
|---|---|---|
| Two horizontal edges following the same turn | The height of each edge in body coordinates and how closely their paths coincide in plan | Both edges rise together or turn at different points |
| Parallel straight lines or a strip of constant width | For straight lines, compare directions and transverse offset. For a curved strip, measure width in corresponding local sections along the specified direction | The vertical gap in the image varies with the slope. Constant width in one view conceals a shift in depth |
| Convergence or fading | How the width changes, the height of the relief and where each boundary ends | Forcing the edges to remain parallel preserves a ridge where it should disappear |
| Continuation across a joint | Position and direction on both sides, allowing for a gap, step or discontinuity | Automatic joining erases a genuine kink or bridges a gap |

For each pair, also check the position relative to a fixed landmark. If the entire strip has moved upwards, the difference in height will not reveal it. Measure in the plane or space in which the relationship is defined. If width is specified along the surface, straight chords in space alone cannot confirm it. Leave this question for a trial surface.

If you do not know how the width varies, compare two continuations from the last confirmed section. For example, keep the offset constant in one and bring the edges smoothly together in the other, provided the remaining guides allow it. Inspect them in the projection that shows the difference most clearly. If both versions agree with the available observations, retain the uncertainty. Avoid aligning the pair merely to make the mesh easier to build.

**4. Correct the cause and repeat the check.** Before editing, mark what must stay in place. If the nodes are correct but there is an unwanted wave, first change the lengths and directions of the handles. Separate the handles at an intentional kink. When moving a node, move all its shared junctions and update the dependent sections. If the pair must follow a common path, derive both edges from a single guide curve with the required offsets or correct the dependent edge using the confirmed one. Keep separate controls where the relationship changes. When sources disagree, avoid averaging that alters the construction.

Repeat the original trial using the same sections and views, include neighbouring parts and check the areas between sections. Compare with the state before the edit. If one fault disappears but an accepted relationship breaks down, undo the trial and check the common guide. If the shift is smaller than the uncertainty of the observation but the variants lead to different fits, find a viewing angle that distinguishes them or keep both variants. The examples below do not establish a general tolerance.

**5. Limit your conclusion to the next task.** Identify the area you checked, the relationship to preserve and the next action. For a specified dimension, use the tolerance in the brief. If you have only photographs, judge by discernible features and the consequences for the shape. For example, would the remaining range of possible depths change where the seam sits relative to the crease? If so, defer fixing the seam in place, even if you can already build the common crown.

- When the position, path and necessary relationships are confirmed for the chosen action, pass the contours on for planning the edge layout or building the first strip of surface.
- If you find an error, correct it and repeat the affected checks before building the area that depends on it.
- If significant uncertainty remains, identify which depth, alignment or relationship is holding up the work and which observation would distinguish the variants. Continue with the portion common to the admissible variants.

If the curves agree but allow different crowns between them, sketch two transverse profiles under 3DM.Auto.13 and test them under 3DM.Auto.30. Once you have built the first strip, hide the guides and see whether the relationship holds on the smoothed shape. If you find a discrepancy, locate it under 3DM.Auto.19. Return to the framework if the error lies in the guides themselves. Extend a conclusion about one area to its neighbour only if the conditions tested under 3DM.Auto.28 still hold.

### 3DM.Auto.29:5 - Archetypal Grounding

On the BMW 850i E31 at 1:24 scale, the engineer required the upper and lower edges of the fixed front light unit to stay horizontal and follow a single shared turn onto the front wing. The parts had already been fitted in side view. After the other projections were refined, a second bend became apparent in plan.

Take X across the car, Y along it and Z upwards. On one side, from X = 11 to X = 32 mm at intervals of 0.1 mm, find one point on the upper edge and one on the lower edge. In each section, calculate the strip height as the difference in Z and the longitudinal discrepancy as the absolute difference in Y. The range of a quantity is its maximum minus its minimum across these sections.

| Framework state | Range of Z at the top, mm | Range of Z at the bottom, mm | Range of strip height, mm | Maximum discrepancy in Y, mm |
|---|---:|---:|---:|---:|
| After fitting the profile, v2 | 0.095 | 0.053 | 0.074 | 0.388 |
| After checking against three other views, v3 | 0.231 | 0.170 | 0.061 | 0.769 |
| After aligning the edges, v4 | 0.000 | 0.000 | 0.000 | 0.000 |

Judged by the constancy of the strip height, v3 looked better. The heights of the individual edges and the alignment in plan had deteriorated. In v4, both edges were built on a single path in plan, each at its own constant height. A separate check confirmed that the tangent turned in one direction along the arc and aligned with the straight sections at entry and exit. The next profile edit changed the heights while preserving the shared turn. The zeros apply to the selected parts of the model at the precision shown. They do not establish the factory dimensions.

This result allows you to build the first strip along the shared turn. Check the seating depth relative to the front wing separately. If editing the wing has shifted both edges, also recheck their positions relative to a fixed landmark.

A pressed feature on the bonnet presents a different case. If the ridge and the foot of the transition converge towards the windscreen as the relief fades, preserve the way they converge. Check the transverse profile before and after the point where the feature begins to fade. Applying the light unit’s constant-width rule would extend the pressed feature.

### 3DM.Auto.29:6 - Bias‑Annotation

A check at a fixed coordinate is sensitive to the choice of axes and branch. It is useful for a gently sloping contour and can be misleading near the end of the car. If in doubt, rotate the section plane and check whether the points you are comparing still correspond. Smooth lines alone cannot establish fidelity to the original.

### 3DM.Auto.29:7 - Conformance Checklist

- It is clear which boundary was checked, where it lies relative to an independent landmark and which part of it has been reconstructed by assumption.
- The path between nodes is shown. For a suspect bend, the grounds for keeping or removing it are clear.
- For related lines, the area, expected relationship, matching method and an observation that could invalidate the conclusion are identified.
- After editing, the affected views, joints and neighbours that must stay unchanged have been checked. It is clear what you can build now and what still depends on an unknown.

### 3DM.Auto.29:8 - Common Anti‑Patterns and How to Avoid Them

The edges run smoothly, but both are aligned to the inner boundary instead of the outer one. Check the distance to a third landmark and locate the boundary on the original. If tracing every highlight has introduced ripples, rebuild a sparse curve through confirmed nodes and then check the spans between them. If smoothing erases a visible step, divide the area according to the construction of the part.

### 3DM.Auto.29:9 - Consequences

You can keep the areas you have already checked and give the next person working on the model specific constraints. This requires you to recheck dependent lines after changing the guides. For a simple edit, it is enough to show the area you changed, the significant relationship and the neighbour you intended to preserve.

### 3DM.Auto.29:10 - Architectural Rationale

Building curves and deciding whether they are suitable are separate tasks, especially when you receive someone else’s scene. Checking relationships before filling in the mesh can catch an error that several parts would otherwise reproduce. The properties of the surface between the curves require another trial.

### 3DM.Auto.29:11 - SoTA-Echoing

We adopt position, smoothness and parallelism where intended, the three criteria the engineer used to assess the E31 framework before building the mesh. The check builds on the use of nodes and sections in the W124 trial. Comparing width alone across the same E31 sections would have favoured v3. Checking the individual edges and their relationship revealed the loss of shape. For converging contours, the method has been adapted to allow for variable width. The construction of other variants and the available observations determine whether the checks apply to them. If the sampling interval changes the verdict, refine it or locate the extrema on the spline. Leave unexamined spans open.

### 3DM.Auto.29:12 - Relations

3DM.Auto.2 and 3DM.Auto.3 establish the feature and its alignment. 3DM.Auto.4 and 3DM.Auto.12 refine the depth and dimensions. 3DM.Auto.13 builds or reconstructs the contours. You can also start with existing curves. 3DM.Auto.14 uses the verified constraints to plan the edge layout. 3DM.Auto.30 transfers the shape to a mesh for further work under 3DM.Auto.15. 3DM.Auto.19 checks that the surface meets the constraints. Use 3DM.Auto.28 to choose an additional trial and return to the whole.

### 3DM.Auto.29:End

# III. From an edge sketch to the body

## 3DM.Auto.14 - How to turn an ImageGen sketch into an edge layout

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.14:1 - Problem frame

Two views show the same side of the car from opposite ends. You need a mesh layout for the whole body and a close-up of a complex corner. A single photograph reveals only some of the paths.

### 3DM.Auto.14:2 - Problem

How can you get a useful proposal from ImageGen and spot a false connection before you start modelling in Blender?

### 3DM.Auto.14:3 - Forces

A coloured line may pass through the middle of a face. Correcting one path can disrupt the next. The mesh may appear continuous across glass and metal even when the parts are separate.

### 3DM.Auto.14:4 - Solution

If you use a framework, take the verified relationships from 3DM.Auto.29. Specify where rows must run alongside each other and where they may converge. Use these conditions to guide the sketch. When exploring variants, it is enough to mark the areas that are still tentative. If only a photograph is available, sketch connectivity and label unknown depth. A sketch can guide a trial. Acceptance of a surface needs the checks in 3DM.Auto.30 when curves supply the shape.

1. Give ImageGen the original photograph to edit. Specify what each of the other images is for, such as checking a seam or showing the framework. Repeat for the opposite end using an independent source photograph. Compare where the same row starts and ends in the two views.

> Keep the whole car in frame and preserve the wheels, viewpoint, scale, seams and reflections. Draw a sparse quad mesh on the visible surfaces. Run one longitudinal row along the shoulder from the front corner across the doors to the rear light. Highlight this row in yellow, the lower window edges in turquoise and the neighbouring edges in white. Preserve the spacing between these lines where they run separately.

2. Compare the sketch with the original at the framework nodes. If the silhouette changes, limit the next attempt to one area. Keep the entry and exit of each path in frame. For a close-up, supply a crop of the original together with the overall layout.

> Keep the node on the upper edge of the amber lens in place. Bring the line from the front wing to this node, starting the turn two intervals earlier. Preserve the joint with the headlight, the curvature of the convex lens and the spacing to the neighbouring rows. Show how the line continues to the lower trim strip.

3. Imagine the colours removed and trace the main path and its neighbours on both sides. For each, record the sequence start → crossing of a specific boundary → end, the adjacent row, the turning point and the number of intervals along the shared edge. If a connection is missing, specify the sequence of nodes by hand. If image generation is unavailable, draw up the same plan from the originals and record that you could not run the ImageGen trial.
4. For a continuous patch, align the shared nodes. If one side has three intervals and the other four, first try three on both sides. If this loses the inflection, try four. For separate panels, check that the contours align and inspect the gap. Where mesh densities differ, specify how positions correspond along the joint.

### 3DM.Auto.14:5 - Archetypal Grounding

In the first W124 layout, the shoulder row ended to the left of its continuation on the lens. In the second, the two yellow segments met, but the white line below the indicator ran into another edge. The actual mesh retained two paths with a revised division into intervals.

### 3DM.Auto.14:6 - Bias‑Annotation

Line density in the sketch gives no measure of curvature. Image generation supplies no second observation of the hidden side.

### 3DM.Auto.14:7 - Conformance Checklist

Each important path can be traced along a sequence of actual edges. No path ends inside an unbroken face. The layout excludes erroneous strokes.

### 3DM.Auto.14:8 - Common Anti‑Patterns and How to Avoid Them

If a correction produces a new bonnet, go back to the original and specify only the local displacement. If the next attempt also fails, an explicit connection diagram will suffice.

### 3DM.Auto.14:9 - Consequences

The planned mesh can be sparser than the sketch while retaining a clear rationale for the direction of each path.

### 3DM.Auto.14:10 - Architectural Rationale

The relationships between vertices and edges determine connectivity. You can check it independently of line colour.

### 3DM.Auto.14:11 - SoTA-Echoing

The overall and local ImageGen trials build on the W124 Quad 4×4 approach and Amin’s use of separate diagrams. If a separate assignment requires image generation and that stage remains incomplete, report this explicitly. A single overall sketch is enough if every shared row can be followed. If a branch disappears at a corner, the extra local sketch earns its cost only when you can reconnect it to both neighbouring rows. Otherwise describe the nodes explicitly.

### 3DM.Auto.14:12 - Relations

3DM.Auto.2 distinguishes features from hints. 3DM.Auto.13 supplies the framework. 3DM.Auto.30 uses the verified contours and layout to build a patch. 3DM.Auto.6, 3DM.Auto.15 and 3DM.Auto.16 check the mesh.

### 3DM.Auto.14:End

## 3DM.Auto.5 - When to keep a shared guide surface beneath the panels

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.5:1 - Problem frame

Take a cross-section near the joint between two parts. If you mentally close the gap, should the two parts still form a single convex surface? The answer determines whether to build a shared guide surface, the Guide Mesh.

### 3DM.Auto.5:2 - Problem

You need to adjust the overall form independently of cuts made later. Yet there may be a genuine step between the front wing and the bumper.

### 3DM.Auto.5:3 - Forces

A shared object makes smooth adjustments across several parts easier. Separate bases preserve discontinuities in form more effectively. Adding fine edges early makes it harder to change the volume.

### 3DM.Auto.5:4 - Solution

1. Identify the region where the surface runs smoothly. Compare the profile tangents on either side of the future seam. If extending them mentally gives the required smoothness, use one guide surface extending beyond the future edges. For two distinct levels, define separate patches. Match their positions and, where necessary, their tangent directions.
2. Assemble a table of points P(i,j). Index i runs along the car and j runs upwards from the lower boundary. Connect lines that represent the same feature. Between two known heights, you can temporarily place an intermediate line at a fraction of the local interval. The plan-view envelope limits the outward extent. Set the depth of each row separately.
3. In Blender, create a separate Mesh object. With points numbered k = i·m + j, where m is the number of points vertically, a face has vertices k, k+m, k+m+1, k+1. Check the normals. Reverse the winding order if they point inwards. Keep the scene scale consistent. At one unit per metre, 12 mm on the model corresponds to 0.012 units.
4. Keep the control mesh accessible. Add a Subdivision Surface modifier using Catmull–Clark. Start by comparing levels 2 and 3 with identical treatment of open boundaries. If the measured feature still changes appreciably, refine the subdivision level and specify which level to use for checks. Smooth shading alone does not refine the geometry.
5. Measure cross-sections of the smoothed surface in the same world-space planes as the target. Move a small group of control points by a fraction of the measured error. Recalculate, compare adjacent cross-sections and keep the improvement only if the protected areas remain intact. If the same group needs to move in opposite directions, change the number or positions of the rows.

When you have sampled an edge at discrete points, try a straight line first, then a gentle curve. One convenient approach is to let t range from 0 to 1 along the segment and fit the height Z = a + bt + ct². Reserve some points for independent checks, then check both ends and the point of greatest deviation. If the difference between variants is smaller than the uncertainty in reading the line, keep the simpler one. Where there is a genuine kink, split the edge at the kink. Mark any extension of the curve beyond the observed range as an assumption.

Save the source, the guide surface variant, the boundary settings, the axis directions and the assumptions you have marked. You can use Mirror for the opposite side if you explicitly assume symmetry. If the two sides are separate, there is no need to merge vertices on the centreline.

### 3DM.Auto.5:5 - Archetypal Grounding

A guide surface for the body side with 12 transverse rows of 7 points gives 84 vertices and 11 × 6 = 66 quads. An imaginary sheet of metal covers the future wheel arch. If the edge of the arch moves, the form above it remains editable on the same continuous base. This extension gives no information about the wheel housing.

### 3DM.Auto.5:6 - Bias‑Annotation

The method favours smooth forms. Projecting trim and a distinct pressed feature may require separate geometry even when the contour looks smooth.

### 3DM.Auto.5:7 - Conformance Checklist

For a shared form, verify a separate editable guide surface. For an isolated part built on one mesh, verify that the planned edge edit leaves neighbouring parts and the required crown intact. If it fails, reopen the choice of a shared guide. Each internal edge has two incident faces and each boundary edge has one. There are no degenerate faces or unintended breaks. Checks cover the evaluated surface with the specified settings.

### 3DM.Auto.5:8 - Common Anti‑Patterns and How to Avoid Them

If you delete the wheel arch polygons immediately, adjacent vertices become boundary vertices and may change position after smoothing. Keep the guide surface intact and cut the derived part.

### 3DM.Auto.5:9 - Consequences

You can correct a flaw in the shared curvature with a single edit to the guide surface. You must maintain the link between each derived part and the guide surface.

### 3DM.Auto.5:10 - Architectural Rationale

The control vertices and the visible surface have different coordinates. Define the target in model space and apply the correction to the control mesh.

### 3DM.Auto.5:11 - SoTA-Echoing

Where should the shared curvature reside? We adopt the separation of the Guide Mesh and panels from the public description of Chris Plush’s course 3D Cars, Inside and Out in Blender. We add a way to reconstruct the guide surface without pre-existing cross-sections and repeat the measurements after SubD. A single mesh takes less work for an isolated part. A shared guide surface pays off when editing parts together. If there is a genuine step, recheck the boundary.

### 3DM.Auto.5:12 - Relations

3DM.Auto.4 supplies a profile with constraints. 3DM.Auto.6 determines the row layout. 3DM.Auto.7 extends the region and 3DM.Auto.8 creates the panels. Each uses the saved guide surface independently.

### 3DM.Auto.5:End

## 3DM.Auto.6 - How to lay out rows for a future edit

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.6:1 - Problem frame

Two layouts reproduce the silhouette almost equally well. Describe the planned edit and locate its centre in space. For example, you might want to increase the convexity of the door while keeping the adjacent part of the front wing in place.

### 3DM.Auto.6:2 - Problem

A row of control vertices affects adjacent faces. After smoothing, the line of maximum displacement may lie some distance from where you applied the edit.

### 3DM.Auto.6:3 - Forces

Closer spacing allows you to adjust a small area. With the same total vertex count, this leaves less control over neighbouring areas. Too many support loops can introduce a ripple.

### 3DM.Auto.6:4 - Solution

1. Sketch longitudinal rows along the main changes in curvature and transverse rows where the profile changes. Try a simple regular layout and one with locally tighter spacing. For a fair comparison, keep the vertex count, target form and SubD settings the same. You can use an ImageGen layout after recounting the intersections and transferring the fractional interval positions to the actual boundaries.
2. First reproduce the same initial cross-section to sufficient accuracy in each variant. Specify the same centre and the same area where displacement is undesirable. For elongated quads, check that the spacing does not obscure changes in curvature. Move vertices of unusual valence away from prominent smooth transitions if doing so removes distortion.
3. Save the base state. Move the nearest row outwards by the same amount in both variants. A copy or a shape key with weights of 0 and 1 is useful here. In the same cross-section, calculate the change in X by subtracting the original values from the new ones at common Y sample positions and constant Z. On an oblique surface, measure displacement along a chosen normal to the original form in place of X. Record the measures in step 4. Restore both versions. Adjust the row movements to match the evaluated displacement at the target and repeat step 4. Record the different row movements needed. If either target is unreachable without damage, report that limit.
4. Compare the distance from the target to the peak response, the width of the region where the response is at least half its maximum, and the greatest displacement beyond the protected boundary. Record all peaks if there are several. If the region reaches the edge of the sample range, the measured width is a lower bound. Check at another height and at a neighbouring target. Reset the weight to zero and check that the base state is restored.
5. For a local edit, favour a layout that hits the target and keeps the effect outside it within acceptable limits. A broader response may be more useful for adjusting the overall convexity. If the results are equal, keep the simpler mesh. If the requirements conflict, redistribute the rows before adding new ones.

**How to make a smooth edit after the comparison.** Add a shape key to the base state. For each vertex, take its distances from the centre along and across the intended region, divide by the chosen radii and clamp each result to the range from 0 to 1. For each resulting value t, the weight is 1 − 3t² + 2t³. Multiply the two directional weights together and then by the amplitude. Move the point by that amount in the chosen direction. Keep the weight at zero on the protected contour and, if necessary, on the adjacent row. On a mesh with uneven spacing, use distances in space. Repeat the boundary checks with the shape key weight at 1, then at 0. This gives an initial distribution. Smoothing will change the response width and peak.

### 3DM.Auto.6:5 - Archetypal Grounding

On the W124 model at 1:20 scale, each row was moved in turn by 0.5 mm. At a height of 37.5 mm, the mean distance by which the peak missed its target for the sketch-based and uniform layouts respectively was 3.19 and 5.37 mm at the front and 11.69 and 5.11 mm on the door. On the door, the full widths at half maximum were 57.67 and 27.28 mm. Of the two layouts, we choose the uniform one for a narrow edit to the door. The layout that performs best on average at the front may still perform worse at an individual target. These numbers describe equal control movements only. Confirm the choice at equal visible displacement before using it for a specified change of shape. A second Blender trial on the same W124 compared three front and five door locations at the same height. At Y = −20 mm on the door, a 0.5 mm row movement changed the visible surface at the target by 0.333 mm on the sketch layout and 0.254 mm on the uniform layout. The largest changes at least 20 mm away along the section were 0.259 and 0.209 mm respectively. To obtain a visible change of 0.20 mm at the target, the rows had to move about 0.301 and 0.394 mm. The changes in the protected area then became 0.156 and 0.164 mm. The ranking for that particular measure reversed. The uniform layout still had the narrower half-maximum width, 27.25 versus 59.50 mm. Its peak missed the target by 8.75 mm versus 1.00 mm. Decide which property matters before choosing. The 20 mm boundary is specific to this test.

### 3DM.Auto.6:6 - Bias‑Annotation

Moving one row does not characterise the effect of a brush with smooth falloff or of moving several rows together.

### 3DM.Auto.6:7 - Conformance Checklist

Keep the target and smoothing settings fixed. Report the two comparisons separately. Match the control movement in the first and the evaluated surface displacement at the target in the second. State any mismatch. The effects on neighbouring areas and the state after resetting are recorded. If you tested only one variant, report only its properties.

### 3DM.Auto.6:8 - Common Anti‑Patterns and How to Avoid Them

An attractive layout of equal squares in perspective can produce widely differing edge lengths in space. Measure the effect of the edit directly on the geometry.

### 3DM.Auto.6:9 - Consequences

Preparing an alternative takes time. The modeller gains a mesh suited to the next specific operation and can explain where extra geometry is justified.

### 3DM.Auto.6:10 - Architectural Rationale

Two surfaces may coincide before an edit and respond differently to parameter changes. You need to observe both states to choose between them.

### 3DM.Auto.6:11 - SoTA-Echoing

How should we judge row quality? From the sections on topology and post-smoothing checks in the guide ‘Quad Mesh Topology — 15 Principles of Car Body Modelling’, we retain loop flow and the SubD check. We add a reversible trial. The W124 12 × 7 trial rules out choosing a layout from a single projection. We keep the 4 × 4 block as one candidate. If you change the editing tool, repeat the trial. At the W124 door location above, use the uniform layout for a narrow response. For a fixed visible displacement with a strict limit on movement beyond the protected boundary, compare that movement directly. If neither layout meets both limits, redistribute the rows. Equal control travel alone can rank the alternatives in the wrong order.

### 3DM.Auto.6:12 - Relations

3DM.Auto.5 defines the shared guide surface. 3DM.Auto.10 checks for folds. If a problem appears only on the finished panel, start by investigating it with 3DM.Auto.8.

### 3DM.Auto.6:End

## 3DM.Auto.30 - How to transfer the shape of a 3D curve framework to a polygonal surface

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.30:1 - Problem frame

You have a consistent set of three-dimensional contours and an edge layout. On the bonnet you can see the centreline, the ridge of a pressed feature, the foot of the slope and the seam. What transverse profile should run between them? Where will you need mesh rows, and where can you simply retain a line to separate parts later?

### 3DM.Auto.30:2 - Problem

How can you build a sparse, editable mesh that preserves the position, paths and relationships of the framework lines after smoothing and gives the surface between them the required volume?

### 3DM.Auto.30:3 - Forces

The same boundaries can accommodate a full, flat or sunken crown. Catmull–Clark shifts the visible surface relative to the control vertices. Closely spaced rows hold a narrow change in curvature but may carry it across an adjacent smooth panel. A closed line on a part may define an opening or simply mark a future split.

### 3DM.Auto.30:4 - Solution

**1. Select a patch and the feature it must reproduce.**

The engineer decides where to work, how much detail to include and in what order to proceed. Include the entire transition and a little of the form on either side. Choose one cross-section where the relief is clear and another where it changes. Reserve an intermediate section for checking and leave it out of the fit. Protect the previously accepted boundary and the adjacent patch. Keep the original curves separate. On a copy, set common axes, units, a plane of symmetry and alignment with the reference features. Save the initial variant for comparison.

**2. Decide what each curve segment controls.**

| What the original establishes | How to model it | What to check after smoothing |
|---|---|---|
| Centreline or cross-section | Define a plane, a height or a profile in that plane | Position and course of the section, tangent across the centreline |
| Ridge and foot of the slope | Run rows along both contours and use neighbouring vertices to set the approach and exit | Where the profile turns, the width and height change, and how the relief fades out |
| Opening with a turned edge | Route the edge flow around the opening and form the lip in cross-section | Check the opening, projection, lip angle and blend into the sheet separately |
| Future seam on a smooth sheet | Keep the guide surface intact and transfer the seam marking to its visible surface after fitting | Seam placement and the course of the crown on both sides before and after cutting |
| Silhouette visible from one angle | Constrain the surface projection in that camera | Outer contour in the same view and volume in another |

Identify the source of each property you use. If the top view confirms the path of the ridge, determine the depth of the slope from another view or test two profiles. Where a line changes role, mark the transition boundary. A single curve may control several rows. A reference plane alone requires no row.

**3. Construct the transverse profile before filling the patch.**

For the bonnet, it is convenient to measure along the centreline from the nose. If the framework dimensions have been refined, match the positions of the nose, wheel axles and rear end. Where these references are reliable, transfer each fractional position within the corresponding interval. Recheck smoothness wherever the scale changes. Take cross-sections at the start, at a characteristic turn, where the width changes and at the end of the transition. At a tight bend, rotate the section plane to follow the form. In each plane, find the corresponding intersections with the curves in the same order. Check the branch, shared nodes, direction of traversal and continuation into the adjacent strip. If two boundaries should share a corner but diverge in space, find out why before filling the patch. Equal fractions of the lengths of different splines can fall on different parts of the form.

Follow the section from an area of gentle curvature through the bend to the next area of gentle curvature. Define the approach, crest, slope, foot and exit wherever you can distinguish them. Establish which side of the straight line between the reference points the crown lies on and how the gradient changes. For example, for a smooth symmetrical bulge extending from the centreline to a lower ridge, you can start with a parabola. Take the fraction of the transverse distance from the centreline to the ridge, square it and multiply by the signed difference in height. Add the result to the centreline height. This gives a horizontal tangent at the centreline. Compare the fullness of the crown with the available oblique view.

**4. Join the profiles into a mesh.**

First connect corresponding features on adjacent sections. For each strip, match the number of intervals between features and the order of the points, then distribute the interior points along the profile. Connect adjacent pairs with quads. Check face orientation and look for twisted cells and duplicate nodes. Use shared vertices on a shared guide surface. For a symmetrical half, enable merging of vertices on the centreline in Mirror and place it before SubD.

If you know all four edges of the patch, align the corners and the directions of opposite boundaries. First, at each position along the patch, draw a straight segment between the two longitudinal edges. At each end of the patch, measure the vector from this segment to the specified end profile at the same fractional position across the patch. Add the two end corrections to the interior points, blending them smoothly in proportion to the fractional distance along the patch. Only the first correction applies at the start and only the second at the end. The correction is zero at shared corners. This places the nodes on all four edges on their specified boundaries before smoothing. Add any extra convexity required at the interior points, tapering it to zero at all edges. Check the slope at adjoining patches separately. Use corresponding corner positions and the same fractional parameter on opposite edges. Inspect the smoothed interior for folds, reversed faces and changes of slope in both directions. If the rows cross, revise the correspondence before adding relief.

Where the relief fades out, reduce the height difference and match the gradients. Avoid collapsing adjacent rows into a strip of zero-width faces. If the rows are no longer needed further along, redirect them in a region of gentler curvature and check the highlight. At an opening, decide which rows will go around the hole and which will continue along the main surface. Revise the layout if you cannot combine these paths without a fold.

**5. Fit the visible form.**

Fix the working modifier order and SubD level. Repeat the cross-sections on the evaluated surface. For the bonnet height, measure at the same longitudinal and transverse coordinates. For the ridge, also locate the actual turn in the profile and compare its position. For the slope, measure the height difference between the two sides and locate the steepest gradient. If there are several intersections, isolate the relevant sheet. The nearest point on an arbitrary part of the body is an unreliable reference here.

On a copy, move a control vertex or a short row in the required direction by a small fraction of the discrepancy. Recalculate the surface and check the sign and magnitude of the response at the target and nearby. If both edges of the slope are equally low, raise them together. If the height difference has been lost, adjust the profile and the distances to the support rows. When a displacement consistently improves one cross-section at the expense of another, review the point correspondence and row layout. An extra row is justified if a trial with it provides the missing control.

Project the seam marking onto the verified sheet in a direction that gives a unique intersection. Check that the line lands on the intended side and remains continuous. Repeat the projection after editing the guide surface. Keep the original marking.

**6. Hide the framework and check the areas between the guides.**

Check the profile between the guides and repeat the check on sections between those used to fit the mesh. Where the crown should rise above the chord, measure the height above the straight line joining the actual endpoints of the section. At an intentional bend, check for the intended change in gradient. Sweep a long strip of light across the surface. Compare the silhouette and the character of the transition with the source views. Vary the section spacing or smoothing level if the conclusion depends on either. Test a small local edit and verify that undoing it restores the original state. If you had to use a check section to adjust the mesh, choose a new one for verification.

Hand over the patch with its shared edge, confirmed properties and explicit assumptions. To proceed, the patch must preserve the significant features within the specified accuracy, the profile inside the strips and the protected neighbouring form. If no numerical accuracy is specified, identify the discernible feature and the view used to check it. If the depth is uncertain, keep the variants and name a view that would distinguish them. If the references themselves conflict, return to the framework. If the references are correct but the surface sags between them, change the interior profile.

### 3DM.Auto.30:5 - Archetypal Grounding

On the BMW E31, the bonnet contours from v6 determined the transverse positions of the ridge and the foot of the slope in v7. Heights were reconstructed from the crown and relief. On the body side, the door gap lines were transferred to the already smoothed guide surface. In v8, the relief continued across the bonnet boundary towards the grille. For this edit, you need to see both patches in a single longitudinal section.

A separate trial using the same framework treated the heights of the centreline, ridge and foot of the slope as given. A patch on one half of the bonnet comprised 70 quads. After corrections based on six cross-sections, the maximum height error across five intermediate sections fell from 0.052 to 0.011 mm. The error in the height difference across the slope fell from 0.087 to 0.020 mm.

Part of an interior row was then lowered. The surface changed by up to 0.299 mm. All 33 measurements on the three guides remained unchanged. In one section, the height above the chord was measured from one quarter to three quarters of the way from the centreline to the ridge. The minimum changed from +0.144 to −0.111 mm. The row inside the crown needs correction here. Moving the ridge would spoil a boundary that is already correct.

### 3DM.Auto.30:6 - Bias‑Annotation

The trial checks how well the chosen curves are reproduced at 1:24 scale. The heights are assumed values. The intermediate sections come from the same curves. Assessing resemblance to the car requires a separate check against the original. The trial figures set no tolerance. An ImageGen variant can suggest an edge flow or an alternative profile. Use the source views to justify the depth of the relief.

### 3DM.Auto.30:7 - Conformance Checklist

- Each line in use has a stated property that it controls and a point where its influence ends.
- Connected points represent the same features in the same order in adjacent cross-sections. Assumptions about depth are clearly identifiable.
- Checks cover the visible form after modifiers, the transitions between guides and the intermediate sections.
- The adjacent patch has been rechecked after the edit. Dependent markings are up to date.
- It is clear which work can proceed, which choices remain open as variants and where to return if a discrepancy arises.

### 3DM.Auto.30:8 - Common Anti‑Patterns and How to Avoid Them

- **Every spline has become an edge.** Hide the markings and restore the continuous crown where it passes beneath the seam.
- **The vertices lie on the curves but the relief has disappeared.** Take a profile after SubD and use its response to adjust the support row positions.
- **The opening contour matches but the edge looks heavy.** Keep the opening fixed and check the transverse angle and projection of the lip.
- **The slope has the right width but contains a ripple.** Check several interior points in sections between nodes and follow the reflection along the patch.

### 3DM.Auto.30:9 - Consequences

You now have a patch that you can extend and edit while preserving its known properties. If the references change, you will need to reconstruct dependent profiles, recheck adjacent strips and update the markings.

### 3DM.Auto.30:10 - Architectural Rationale

The suitability of the contours, the choice of edge paths and the reproduction of relief require different checks. The transverse profile links the role of the curves to the positions of the control vertices. Repeating the section after smoothing shows what form the next patch actually inherits.

### 3DM.Auto.30:11 - SoTA-Echoing

Building on a shared guide mesh retains the option of resolving the overall form first and separating the panels later. The E31 combines construction from cross-sections, filling between four boundaries and seam projection. The wheel arch edge check in v13 and v14 showed that the same opening size can accommodate different lip angles. The bonnet trial added a check of the region between fixed guides. For a different type of crown, choose a fresh criterion for identifying a defect.

### 3DM.Auto.30:12 - Relations

3DM.Auto.29 checks the contours. 3DM.Auto.14, 3DM.Auto.5 and 3DM.Auto.6 supply the edge layout, guide surface and check on how local the edit is. 3DM.Auto.15 extends the patch, while 3DM.Auto.8 and 3DM.Auto.21 refine the panel split and the opening edge. If there is a discrepancy, apply 3DM.Auto.19 to the joint and 3DM.Auto.10 to the form inside the patch. Use 3DM.Auto.4 and 3DM.Auto.28 to choose between depth variants and return to the whole.

### 3DM.Auto.30:End

## 3DM.Auto.15 - How to build the outer shape from nose to tail

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.15:1 - Problem frame

You have the framework curves and an edge layout. You need a smooth exterior form from nose to tail, with fine details still to come.

### 3DM.Auto.15:2 - Problem

How can you connect individual strips without letting detailed work on a successful part lock its neighbours into an incorrect form?

### 3DM.Auto.15:3 - Forces

Surfaces with the same boundary can have different crowns. An edge recedes after smoothing. Running every future seam across the entire body increases mesh density and makes editing harder.

### 3DM.Auto.15:4 - Solution

When a patch relies on a framework, keep the original curves separate. Take the contours verified in 3DM.Auto.29 and build the first patch using 3DM.Auto.30. If you already have such a patch, skip the trial construction in step 1. Continue from the shared edge, preserving the verified profile. The purpose of each line determines whether a row must follow it. Check the same relationships at the smoothed joint using 3DM.Auto.19. If a line marks a future seam, first hide that line and assess the overall crown.

1. Try a simple patch such as the boot lid. Position the corners of half the lid in plan view. Raise them and the intermediate nodes to match the profile. In the end view, shape the crown from the centre to the side edge. In Blender, for a symmetrical half, place Mirror with centreline merging before a Catmull–Clark Subdivision Surface modifier. Check that the transverse gradient is continuous across the centreline. Set the working subdivision level, for example 2.
2. Compare the first patch with the adjacent surfaces. For the boot lid, these are the rear wing and rear window. Lay out future seams and edges across the whole body. Mark the boundaries of smooth guide surfaces separately. Include a major bend or deep opening in the form straight away if it changes the adjacent crown. Leave small cut-outs for the individual parts.
3. Run horizontal strips from the front corner along the front wing and doors to the rear light. Build the upper body from the centreline to the outer bonnet seams, through the pillars to the roof and rear end. On each block, run the first strip through the sharpest change of direction. For contours that define the form, use their intersections with cross-sections as the initial positions of the corresponding vertices. Distribute the interior points along the arc of the section. Connect adjacent rows in sequence and check the normals.
4. Merge paired nodes on continuous sheet metal. Keep a shared guide surface where the form flows smoothly across a future gap. Compare sections between the guides, both ends and the overall side line. Where information is missing, test two crown variants. Fit the visible surface by adjusting existing vertices first.
5. After the first assembly, revisit the trial boot lid and the joints at the pillars. Only then separate the derived panels and inspect them from the same angles.

### 3DM.Auto.15:5 - Archetypal Grounding

A block with 6 longitudinal and 3 transverse intervals contains 18 faces. An additional longitudinal row brings the count to 24. If it also crosses the door, account for the cost of the edit there too.

### 3DM.Auto.15:6 - Bias‑Annotation

A successful first panel leaves room to adjust the positions of neighbours that still need checking.

### 3DM.Auto.15:7 - Conformance Checklist

The check view shows the entire body. The centreline seam produces no ridge. A trial edit to the crown preserves the specified references. There are no gaps between strips of the same panel. Across a shared edge, compare sections on both sides and through the join. Keep a deliberate break only where the reference supports it.

### 3DM.Auto.15:8 - Common Anti‑Patterns and How to Avoid Them

If the highlight breaks only after separation, check the boundary of the derived part before reworking the shared crown.

### 3DM.Auto.15:9 - Consequences

You can change the overall form while retaining the detailing plan. The early trial may require rebuilding.

### 3DM.Auto.15:10 - Architectural Rationale

The trial panel tests the method. The shared surface ensures that adjacent parts fit together.

### 3DM.Auto.15:11 - SoTA-Echoing

The boot lid trial with checks in three views comes from Lile. The distinction between seam planning, overall form and derived panels comes from Plush. Two separately crowned panels can hit the same seam and still produce a trough. Compare one continuous trial strip across the seam with the separate panels. If the strip removes an unintended dip, retain the common crown with 3DM.Auto.30 and reproject the panels with 3DM.Auto.8. If the step is real, keep distinct edges and verify the transition with 3DM.Auto.19.

### 3DM.Auto.15:12 - Relations

3DM.Auto.5–6 define the guide surface and mesh density. 3DM.Auto.30 builds the first patch from the contours. 3DM.Auto.7–8 refine the lower section and panel separation. Before the final edit to the nose, return to 3DM.Auto.16.

### 3DM.Auto.15:End

## 3DM.Auto.7 - How to extend an edge to the sill while keeping the upper surface intact

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.7:1 - Problem frame

The upper body side is already aligned and the guide surface needs to reach the sill. Before adding faces, save a copy and measure the upper surface in several common planes, especially near the open edge.

### 3DM.Auto.7:2 - Problem

Extending the surface turns the open boundary into an internal edge. The smoothing algorithm now uses a different neighbourhood, even if none of the original vertices have moved.

### 3DM.Auto.7:3 - Forces

You need to reach the new edge, preserve the upper surface and produce a natural profile between them. These conditions may conflict.

### 3DM.Auto.7:4 - Solution

1. Record the position of the sill edge where it is visible. Mark the hidden areas and decide how many control rows the change in gradient actually needs. Treat a temporary extension across the wheels as an assumption.
2. For each transverse chain, label the lowest existing node P and its neighbour above it Q. Place the first new point at P + λ(P − Q). Start with λ = 1 if space permits. Shorten the step if it crosses the sill. This continues the direction of the edges. With a different boundary setting, it may fail to preserve the smoothed surface.
3. Build the bottom row from the estimated sill position. Set the heights of the interior points. Between the first added row and the sill, start with a linear variation in the outward offset X. For a progressively steeper inward turn, try X(t) = X₀ + (X₁ − X₀)tᵖ with p greater than one. Here t is the fraction of the descent from the first row to the sill. Check the gradient at the first joint as well. Choose the exponent to suit the form.
4. Join the rows without duplicating vertices at the seam. Compare the old and new evaluated surfaces over their common area at the same SubD level. You can cast rays at both surfaces at the same Y and Z coordinates. Identify any excluded locations where the ray missed or intersected several sheets.
5. Measure the edge position, the gradient ΔX/ΔZ between adjacent samples and its variation along the profile. If the gradient should steepen continuously, check for an early peak followed by a decline. For a defect in the lower section, adjust the interior rows first. If the upper surface changes, check the first step, boundary setting and area of influence. If the constraints are incompatible, keep both versions and report where a change to the upper surface would need to be allowed.

### 3DM.Auto.7:5 - Archetypal Grounding

Four longitudinal lines were added to the original seven on the W124. This gave 12 × 11 nodes and 110 faces. At Catmull–Clark level 4, the maximum displacement across 17 169 common samples on the upper surface was 0.000031 mm on the model. Yet in the first variant the trend in the profile gradient reversed near the sill. Two intermediate rows were moved using p = 1.5. The early peak disappeared in all 209 cross-sections checked. The mean deviation of the visible edge from the right-side photographs was 0.86 pixels across 336 samples between the wheels. The displacement figure covers only rays that hit both versions. Inspect missing hits separately before extending that conclusion to the whole panel.

### 3DM.Auto.7:6 - Bias‑Annotation

A monotonic change in gradient is a property of the form chosen here. A visible pressed feature or undercut calls for a different profile.

### 3DM.Auto.7:7 - Conformance Checklist

The record covers the check of the original region after smoothing, the result at the new edge and the course of the profile. Assumptions about hidden areas are excluded from the assessment of the visible portion.

### 3DM.Auto.7:8 - Common Anti‑Patterns and How to Avoid Them

Comparing the 84 original vertex positions checks whether those positions have been preserved. Also compare the visible surface before and after the extension.

### 3DM.Auto.7:9 - Consequences

You can undo just the unsuccessful extension. Keeping two reference surfaces and the sample correspondence requires extra storage.

### 3DM.Auto.7:10 - Architectural Rationale

Changing the neighbours affects the averaging rules. Preserving coordinates, matching the edge and maintaining a smooth profile are three separate checks.

### 3DM.Auto.7:11 - SoTA-Echoing

How should you extend the edge? In the W124 sill trial, a linear distribution was an inexpensive first attempt, but the trend in the gradient reversed. We use extrapolation for the first step, then adjust the intermediate rows and repeat the checks. A different sill form or SubD setting calls for a fresh choice of exponent.

### 3DM.Auto.7:12 - Relations

3DM.Auto.4 constrains the new edge. 3DM.Auto.5 defines the surface to protect. 3DM.Auto.9 checks the edge position and 3DM.Auto.10 checks the form between rows.

### 3DM.Auto.7:End

## 3DM.Auto.8 - How to separate panels and control the gap

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.8:1 - Problem frame

Two adjacent parts must separate along a seam. First try to say what would change if you moved the seam a few millimetres. If the convexity should remain, keep the original guide surface as a separate object.

### 3DM.Auto.8:2 - Problem

You need two editable edges with a controllable gap and a stable fit. Curvature also affects how they look in a photograph.

### 3DM.Auto.8:3 - Forces

A rigid constraint holds the smooth form. At a turned edge it presses the part that should turn inwards against the guide surface. Perspective affects the distance between lines on screen.

### 3DM.Auto.8:4 - Solution

1. Check that the joint is confirmed. Draw a centreline on the surface through a sequence of recognisable points. Define the section in which to measure the gap and distinguish the specified width from any provisional value. If all you can see is a dark band, avoid inferring an exact gap width from its thickness.
2. Let T be the unit tangent to the line and N the local normal to the guide surface. Once normalised, the vector N × T points across the seam in the tangent plane. Offset the two edges in opposite directions from the centre by half the specified width. Project them back onto the surface and measure the resulting distance. Reconsider the direction and point distribution at tight bends and corners.
3. Create the panels as separate objects, leaving a margin on the guide surface. On the exterior, try Subdivision Surface followed by Shrinkwrap onto the guide surface. For a nearly vertical body side with a unique X value at each location, use Project along X. Check the objects’ local axes, ray direction, projection limit and whether the ray hits the near side of the car. At folds, split the patch or compare the result with Nearest Surface Point. Restrict the effect to a vertex group before forming the turned edge and adding thickness.
4. Take sections through both edges at several heights. Measure the centreline position, actual gap, fit within the faces and normals on either side. Assess a kink at the turned edge separately from the smooth region.
5. On a copy, move both edges together. Compare the gap and check that the guide surface is unchanged. Move the edges back. Now change only the guide surface and check whether both panels follow its form. Save the check states and restore the working version. Measure the resulting gap after projection at interior samples as well as vertices. Check near turns with finer sampling. An offset in the control mesh alone cannot establish the visible gap.

### 3DM.Auto.8:5 - Archetypal Grounding

In a trial with two W124 panels at level 2 and a guide surface at level 4, distances to the guide surface were compared over the same area. For 95 per cent of samples, the distance on the model was at most 0.067893 mm with projection before smoothing and 0.002581 mm with projection after smoothing. In the second variant, the maximum was 0.000002 mm at the vertices and reached 0.005721 mm at the midpoints of triangle edges. Check the space between vertices too.

### 3DM.Auto.8:6 - Bias‑Annotation

Projection along X works only on a suitable patch. Reproducing an exact factory gap also requires a specification for how to measure it.

### 3DM.Auto.8:7 - Conformance Checklist

The guide surface is preserved. Both panels are individually accessible. The actual width, locations where projection missed and results of the two different edits are known. The saved file reopens with its dependencies working.

### 3DM.Auto.8:8 - Common Anti‑Patterns and How to Avoid Them

Applying modifiers to the only copy breaks the dependency. If you need a final mesh, make a separate copy.

### 3DM.Auto.8:9 - Consequences

Later you can adjust the whole body side or just the joint. You must also check how well each panel matches the modified guide surface.

### 3DM.Auto.8:10 - Architectural Rationale

With projection before smoothing, newly calculated points may leave the target surface. With projection after smoothing, flat faces still span the space between points.

### 3DM.Auto.8:11 - SoTA-Echoing

How can you transfer the form from the guide surface? We use Chris Plush’s idea from the public description of 3D Cars, Inside and Out in Blender. A comparison on two W124 panels determined the modifier order. Projection after smoothing processes more points. If time is short, compare it with early projection on a small patch. Repeat the check if the surface has multiple values along the projection direction or the modifier stack changes.

### 3DM.Auto.8:12 - Relations

3DM.Auto.2 identifies the joint and 3DM.Auto.5 defines the form of both panels. 3DM.Auto.9 distinguishes seam displacement from a form error. 3DM.Auto.10 checks the transition across parts.

### 3DM.Auto.8:End

# IV. Front end

## 3DM.Auto.16 - How to connect bonnet, wing, lights and bumper before detailing

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.16:1 - Problem frame

From the grille to the front wing, the bonnet slope, depth of the lights and direction of the shoulder all change. A straight-on view shows the layout well but reveals little of the turn onto the body side.

### 3DM.Auto.16:2 - Problem

What should you build together to preserve the car’s face while working separately on the bonnet, headlights, indicators and bumper?

### 3DM.Auto.16:3 - Forces

The boundary between adjacent parts, a bend in the sheet metal and a convenient row direction may coincide along only part of their course. Separating parts too early creates steps, while a continuous smooth strip erases genuine kinks.

### 3DM.Auto.16:4 - Solution

1. Identify the parts actually present on this variant. Omit absent features, replace their reference points with confirmed neighbours and keep unseen junctions provisional. For a layout like the W124, mark in the front view the centreline, the edge of the grille seat, the inner and outer corners of the light cluster, the transition to the front wing and the ends of the lower trim strip. Set the width proportions and the slopes of the upper and lower boundaries. Check in plan view what projects forwards at the centre and what starts receding first. In side view, define the downturn of the bonnet and the projection of the bumper. Align the oblique photograph using stable points outside the corner in question.
2. Create half the front end as a set of connected curves. Add the centreline section of the grille and bonnet, the headlight boundary at the grille, the outer bonnet seam, the edges of the light cluster, the band beneath it and separate bumper edges. Where lines meet, keep a shared node in space and the outgoing directions. Check whether the change of height at the trim strip is a genuine step.
3. On the W124, distinguish the upper inner and lower outer bends of the pressed feature on the bonnet. Starting at the frame beside the headlight, give the lower bend a sharp turn followed by a gentle longitudinal run. Towards the windscreen, reduce both the distance between the bends and the height of the relief. Check from above and from the front where the relief disappears. Continue the row across the gently curved surface, keeping the faces wider than zero. Two curves can meet without collapsing a strip of mesh into a degenerate face.
4. Trace only paths supported by the actual corner. On the W124 follow the three paths below. On a car with separate fixed and pop-up lights, follow the junctions of the two openings independently. Build the first strip of faces on the turn itself. Extend it in opposite directions onto the front and the wing. Before detailing, check the top view for an unwanted bulge immediately behind the indicator and the side view for a reverse curve at the upper corner.
5. Add temporary volumes for the lamps, grille, lower trim strip and bumper. On the W124, run the band beneath the headlights through the corners of the grille seat to both wheel arches. Build the edge of the projecting part of the bumper separately from this band. Compare the centreline section with sections through each headlight. After a local edit, return to an overall view with materials turned off.

In the overall photograph, follow a characteristic line from the centre of the front end to the body side. Then, in close-up, restore the lights, frame and trim one at a time. If the line disappears, use 3DM.Auto.28 to isolate the stretch from the last correct point before the deviation to the first correct point beyond it. Establish whether the line continues here on the original. Preserve any natural break at the end of a part.

### 3DM.Auto.16:5 - Archetypal Grounding

**Three paths on the W124**

| Start | Boundary crossing | Continuation |
|---|---|---|
| Outer edge of the bonnet from the base of the pillar | Upper point of the joint between headlight and indicator | Down the joint to the strip beneath the headlight |
| Shoulder of the front wing | Upper edge of the indicator near the outer radius | Down the convex amber lens and onto the trim strip |
| Transverse rows on the headlight | Across the boundary with the indicator, turning around the corner | From the front plane onto the side of the wing, towards the area ahead of the wheel arch |

At each boundary, choose shared vertices, paired edges or visual continuity alone according to the type of joint. In the W124 version under review, the pressed feature was too long and reached the rear edge of the bonnet. The next revision restored a shorter variant, retaining the two initial segments beside the headlight and changing only the length over which the relief faded out.

### 3DM.Auto.16:6 - Bias‑Annotation

On the E31 with its pop-up headlight closed, the edge of the cover on the upper surface belongs to a different contour from the narrow light cluster on the front face. Ask the same questions about neighbouring parts and depth, then determine the paths afresh.

### 3DM.Auto.16:7 - Conformance Checklist

All three paths can be traced on the actual W124 mesh. For another car, identify the paths according to its construction. Check the end view, plan view and three sections through the turn. Hiding the parts should reveal no unexplained depression in the guide surface.

### 3DM.Auto.16:8 - Common Anti‑Patterns and How to Avoid Them

If the bonnet seam runs towards the outer corner of the indicator, return it to the confirmed point. If a bulge appears behind the indicator, check the width and tangent in cross-sections before increasing mesh density.

### 3DM.Auto.16:9 - Consequences

All adjacent parts share a common fit. Changing a reference node requires a fresh check of the connected edges.

### 3DM.Auto.16:10 - Architectural Rationale

An early decision on the volume of the front end constrains the form of the lights, the direction of the main pressed feature and the projection of the bumper. These decisions are hard to reconstruct from individual parts seen head-on.

### 3DM.Auto.16:11 - SoTA-Echoing

Here we supplement Plush’s principle of a shared form and Lile’s practice of revisiting adjacent assemblies with an analysis of the W124 front end, including deferred detailing of the lights. A complete lamp built first is useful when the mounting envelope is fixed. With an uncertain turn it can lock in the wrong wing width. Use temporary volumes until the corner works in plan and section, then replace them and recheck the fit.

### 3DM.Auto.16:12 - Relations

3DM.Auto.13–14 supply the framework and layout. You can coordinate the patch with the surface in 3DM.Auto.15 after the first strip. 3DM.Auto.17 and 3DM.Auto.18 refine the form of individual parts. 3DM.Auto.19 describes how to check them together.

### 3DM.Auto.16:End

## 3DM.Auto.17 - How to build the radiator grille surround and insert

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.17:1 - Problem frame

The grille width is close to the original, but in a three-quarter view the upper corners look upswept or the frame looks flat.

### 3DM.Auto.17:2 - Problem

How can you tell what to correct in the fit, the projecting profile or the insert?

### 3DM.Auto.17:3 - Forces

The side view shows depth and the front view shows width. The outer highlight on the chrome shifts position. The opening, the ridge of the frame and the boundary of the recessed insert each have a different contour.

### 3DM.Auto.17:4 - Solution

1. Hide the badge, grille mesh and chrome. Build three references. The **seating contour** follows the contact line with the bonnet and the inner edges of the headlights. The **projecting contour** follows the outer bend in the frame profile. The **centreline section** defines the slope, upper turn and lower return. Align the intersections with the centreline, including the short link at the top. For a twin grille, define the vehicle centreline, central divider and separate closed frames.
2. Use the front view to refine the half-width at several heights and the inward offset of the outer bend. Reconstruct the projection along Y from the side and plan views. Split the two contours into corresponding segments at the starts of the rounded corners, the midpoints of the sides and the corners. Around a turn, match points by their position along the arc and by landmarks. Measuring at a single height can take you onto a different segment.
3. Join paired rows with strips. Insert an intermediate row to shape the rounded profile, then form the inner return to the plane of the recessed insert. Compare sections at the centre, beside the headlight and at the lower corner. Check that the profile width stays positive all the way round and that the contours remain in a consistent order after smoothing. Preserve a distinct kink in the edge where one exists.
4. If the upper corner sweeps upwards, mark where the rounding starts on both curves. On the W124, the Y axis points towards the rear. On each curve, take two Bézier segments from the start of the upper rounding to the junction with the side. Subtract the Y value at the start of the arc from the maximum Y along it. This gives the local rearward excursion. For the forward projection, subtract the minimum Y from the starting value. Compare the same quantity on the same segments, including the intervals between nodes. Compare the old and new profiles using the same camera. Adjust the node and handle positions on both curves, moving only those starting points of bonnet bends that actually depend on them. Check the headlight gap along the entire side. If the defect disappears with a neutral material, check the shader and the reflection of a long strip of light.
5. Build the recessed insert and central bar. Model one slat from its cross-section, repeat it to the limits of the opening and fit the ends to the inner surface of the frame. Refine the spacing, vertical ribs and individual chrome strips against the photograph. Fit the badge and its support separately. Check in an oblique view that the slats do not protrude through the frame.

For two frames, compare the width of each dark opening, the distance between their centres and the overall width across the surrounds at several heights. If you propose bringing them closer together, first check where the nearest points actually lie after smoothing. Compare sections at different heights and check for intersections between the two frames with thickness enabled. 3DM.Auto.28:5 discusses a case where an edit that achieved a front-view match had to be undone.

### 3DM.Auto.17:5 - Archetypal Grounding

In the W124 framework, the local rearward excursion along Y decreased between versions 19 and 20 from about 0.203 to 0.014 mm at the seat and from 0.275 to 0.015 mm at the projecting contour. The changes affected two grille curves in total and one bonnet curve on each side. The other 137 curves, including the lights and bumper, remained unchanged. Those snapshots contain 141 curves. The later Alpha 02 count in 3DM.Auto.13 includes a subsequent addition.

**What happens when the edit is incomplete.** A numerical trial combined the seat from version 20 with the old starting points of two bonnet edges from version 19. A gap of 0.348 mm appeared on each side. With the new starting points, the gap in the same data is zero. The arcs of both headlights adjoining the seat remained unchanged. This lets you check the choice of dependent points before rebuilding the surfaces.

**Why checking vertices alone is insufficient.** In plan view, three successive nodes on the new seating curve have Y values of approximately −108.486, −108.565 and −109.212 mm. At the nodes, the progression towards the nose is monotonic. Between the nodes, the curve first deviates rearwards by 0.014 mm. Find the maximum on the arc itself. For an exact calculation on a cubic segment, check the endpoints and all interior roots of the derivative of Y with respect to the curve parameter.

A separate surface trial used 11 horizontal slats on each side, three of them chrome-plated. A material represented the thin vertical elements.

### 3DM.Auto.17:6 - Bias‑Annotation

The figures describe two versions of the framework and a separate visual model. On a car with a deliberately sharp corner, a large value may be correct.

### 3DM.Auto.17:7 - Conformance Checklist

Show the frame section and the corner in plan view before and after the edit, the deviation at the seat beside the headlight and evidence that the protected contours are unchanged. Check the insert separately with a neutral material. After surfacing, sweep a highlight across the corner. Endpoint coincidence on the curves leaves the continuity of the surface open.

### 3DM.Auto.17:8 - Common Anti‑Patterns and How to Avoid Them

If all the lines match in the front view but the profile is flat, reconstruct the two depths. For a recessed grille, check whether you have mistaken the radiator in the background for the front surface.

### 3DM.Auto.17:9 - Consequences

You can replace the grille pattern without moving the bonnet. For a physical model, decide afresh which bars to represent as solid geometry.

### 3DM.Auto.17:10 - Architectural Rationale

Two contours and a transverse profile let you distinguish the silhouette, the amount of projection and the radius of the turn.

### 3DM.Auto.17:11 - SoTA-Echoing

Lile’s practice of building the grille separately and then fitting the adjacent parts is supplemented by a verified local edit to the W124 framework. The choice of profile sections needs a fresh check on a different body. An endpoint-only repair closes the gap at the bonnet but can leave a hook between nodes. Inspect the interior extremum before changing more of the frame.

### 3DM.Auto.17:12 - Relations

3DM.Auto.16 supplies the shared nodes. Check alignment with the lights using 3DM.Auto.18–19. For a miniature, include 3DM.Auto.26.

### 3DM.Auto.17:End

## 3DM.Auto.18 - How to fit the headlight, lens and indicator

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.18:1 - Problem frame

From outside, the light cluster looks almost rectangular. In an oblique photograph, the outer edge wraps onto the body side. A spare part photographed off the car may belong to a different version. On a pop-up headlight, the closed cover forms part of the bonnet surface. The internal elements and surround become visible in the operating position.

### 3DM.Auto.18:2 - Problem

How can you model the fit and convexity of the lens, position and orient the reflectors, make the indicator easy to distinguish and preserve the transition to the front wing?

### 3DM.Auto.18:3 - Forces

The depth of the black backing, the highlight on the glass and the edge of the lens provide three distinct clues. An excessively convex reflector passes through the lens. Surface relief can conceal an incorrect base radius. The angle of the lens and the direction of the reflector can differ.

### 3DM.Auto.18:4 - Solution

1. Choose a photograph of the installed cluster on the target variant. Use another variant only for features confirmed to match. The following construction assumes separate optical elements and a surrounding body like the W124. Substitute the actual mounts and neighbours. Skip components absent from the target. Mark the boundaries with the grille, bonnet, front wing and trim strip, and the separate boundary between the headlight and indicator. For a part removed from the car, first compare the inner corner and the direction of the upper edge. Discard any variant that fails to match. For a pop-up headlight, establish which positions and range of travel the assignment requires.
2. Distinguish three references. The opening and mounts determine the fit of the housing, the outer surface defines the lens angle and the construction of each bowl or projector determines the direction of the optical element. Specify the direction of each optical element in vehicle coordinates with the cluster in its operating position. The hinge axis, if known, defines the rotation of the cluster. The closed outline of the cover alone is insufficient to reconstruct it.
3. Position the corners and intermediate points on the upper and lower edges in three dimensions. Build three horizontal profiles from the grille towards the body side, near the top, middle and bottom of the light cluster. Extend each profile across the joint onto the front wing. Use the plan view and oblique photograph to set the bow of the lens and the changing radius of the outer turn. Mark auxiliary sections taken from the model itself as derived.
4. Fill the area between the profiles with a sparse guide mesh. First check the smooth cluster with the fluting and transparency turned off. Separate the parts along the actual seams. Match the rim and seating depth to the grille frame, lower trim strip and edge of the front wing. Check any black gaps separately. Where a gap is real, compare its width and direction.
5. Separate the outer lens and add thickness inwards, checking the direction of the normals and the corners. Add the dark backing and side walls. Use the visible openings to estimate the sizes and positions of the bezels. Build simplified bowls around the chosen axes with profiles that narrow towards the back. Fit them to the lens using a transition frame of varying depth if the evidence supports that form. Check in section that the bowls do not pass through the lens. If there is no rear view, mark the chosen depth and mounts as assumptions.
6. Temporarily hide the lens and compare the direction of each bowl with the original in plan and side views. For a solid of revolution, join the centres of two complete transverse sections taken some distance apart. For a projector, use the centres of the projector lens and its seat if they are coaxial by design. If the edge is cut obliquely, the centre of the cut may be offset. Check the direction using interior sections. If you lack evidence for the axis, record the assumption and check at least the fit and visible boundaries.
7. Before adding fluting, use 3DM.Auto.27 to check the cluster with its surround in the required positions. If the direction is wrong, preserve the verified opening, correct the orientation of the bowl and rebuild the transition. If the cluster catches an edge, identify the exact pair of parts and the position. Check the path of the cluster, the overall dimensions of the surround and the fit before altering the body.
8. Check whether this variant has raised ribs. Compare sections near the middle and the wing against the same smooth base. Preserve constant height if the relief stays uniform. Taper the ribs only where the source shows a decrease beyond the uncertainty of the sections. Omit ribs on confirmed smooth lenses. If glare hides the edge or the difference falls within uncertainty, keep the profile provisional. A donor lens alone cannot establish a taper on the target. Verify spacing on the original. For a visual model, a material can represent fine texture. Repeat the check with the lens hidden, then visible. Compare the bowl positions, visibility of the rim, relief and overall silhouette. For a physical model, also check the volumes without shaders.

If fitting the lens obscures the required turn of the corner, use 3DM.Auto.28 to check what changed. First restore the lens alone with an opaque material, then enable transparency and the internal layers. If the contour is wrong, compare sections at the joint with the front wing. If the discrepancy appears only with the reflector, check its fit and the refraction before changing the wing.

### 3DM.Auto.18:5 - Archetypal Grounding

W124 Body 08 separates the headlight with its two bowls, H4 and H3, from the outer indicator with its five raised ribs. The model lens was 0.225 mm thick. To compare two sections of the indicator, a smooth quadratic trend was subtracted from the depth over each selected segment and the difference between the maximum and minimum residuals was measured. This range decreased from 0.171 to 0.027 mm towards the body side. Intersections remained at the rim seats.

On the BMW E31 v12, the reflector bezels followed the angle of the lens. With the headlights raised, the normals to planes fitted approximately through the rims of the two bowls in one headlight pointed outwards by 17.1° and 23.5° and upwards by 11.4° and 12.2°. For each bowl, a line through the centres of its two end rings gave a different direction. The bezel alone was insufficient to establish the axis. In v13, the model assumed a longitudinal direction. The bowls were built around their own axes and fitted separately to the lens. The opening was preserved by modifying the frame and side walls.

### 3DM.Auto.18:6 - Bias‑Annotation

The thickness, depth and taper of the relief are specific to this visual model. A quadratic fit can remove some of the broader relief. Compare the original profile with the residual. This method draws no conclusions about light distribution from the shape of the bowls. The normal to the bezel plane describes the tilt of the rim. The longitudinal direction in the E31 example is a modelling assumption. These measurements leave the factory adjustment and beam direction unknown.

### 3DM.Auto.18:7 - Conformance Checklist

Check the fit on all four sides, the course of the three profiles and the view with the lens removed. Verify that the bowls do not intrude into the lens. The intersection report must distinguish between pairs of parts. Show what determines the direction of each optical element, which positions you checked and what remains an assumption. Repeat the assembly check with the final surround. For visible ribs, show the two measured profiles and identify which parts of the relief remain uncertain.

### 3DM.Auto.18:8 - Common Anti‑Patterns and How to Avoid Them

If the ribs contradict a confirmed taper, correct the relief while preserving the base surface. An even profile on another variant needs no such edit. If changing the fitted base changes the conclusion, obtain another section or leave the choice open. If the entire silhouette shifts, return to the smooth cluster. Trying to correct the form by changing the colour masks the error. If the bowls have rotated with the trim, return to their own references and check the transition to the lens.

### 3DM.Auto.18:9 - Consequences

You can change the reflector depth, lens thickness and lens surface independently. Making the assembly as a single solid requires a separate decision on the internal layers.

### 3DM.Auto.18:10 - Architectural Rationale

Checking with layers hidden reveals which surface produced the visible boundary.

### 3DM.Auto.18:11 - SoTA-Echoing

The W124 trial extends Lile’s staged fitting of the lights by treating the fit, lens and internal construction separately. The depth of hidden elements remains hypothetical without supporting evidence. The E31 contributes separate checks of optical element direction, lens angle and surround fit. Applying the W124 taper everywhere is quick but erases the outer ribs of a constant-height lens. Extra sections are worthwhile when the end of the lens is visible. Reopen the choice if the part number changes.

### 3DM.Auto.18:12 - Relations

Use 3DM.Auto.16 for the references, 3DM.Auto.17 for the inner edge, 3DM.Auto.19 for the outer edge and 3DM.Auto.26 for physical connections. Use 3DM.Auto.27 to check the required positions and travel while the cluster is still simplified.

### 3DM.Auto.18:End

## 3DM.Auto.19 - What to do when the joint fits but the highlight breaks

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.19:1 - Problem frame

The check points all match. A moving stripe of light reveals a loop, step or short kink near the indicator.

### 3DM.Auto.19:2 - Problem

How can you distinguish a displaced boundary from a change of slope, a ripple inside the wing, a misleading highlight or an intentional crease?

### 3DM.Auto.19:3 - Forces

The nearest point anywhere on the surface may be close even when the row of interest has shifted. Matching positions do not imply matching tangents. Aligning normals across a deliberate crease would damage it.

### 3DM.Auto.19:4 - Solution

1. Save the original version. Fix the camera, SubD level, light position and comparison area. Identify the transition type on the original. Specify two edges for a gap, a shared contour for a smooth continuation or the required change of slope for a crease.
2. Extract the particular row on the evaluated surface that corresponds to the framework curve. Maintain that correspondence through the modifiers by using a parameterisation, markers or intersection with a specified cutting surface. If in doubt, show the selected row in isolation. Mark the intended span on each line. Compare endpoints and branch order before clipping either line.
3. For each sampled point on the guide, find the distance to the nearest segment of the intended row in a common coordinate system. For point P and segment AB, divide the dot product of AP and AB by the squared length of AB and clamp the result to the range from zero to one. This is the parameter of the nearest point. Treat a zero-length segment as a point and flag it. Repeat in the opposite direction. Report both maxima, the larger of the two, the coordinates and the sampling interval. Sample more densely at the bend and compare the results. This is a sample-based estimate. A small distance alone can hide a change of direction at the join. Assess the highlight and the relation of the normals over the full requested span separately. If an endpoint falls short, report the missing span before restricting the comparison. Keep the full intended span for a coverage check. Use the common span only to diagnose the fit where both rows exist.
4. At the suspect location, compare three horizontal sections and neighbouring transverse sections. For a smooth transition, orient the geometric normals consistently on the two sides and compare the angle between them at corresponding points. Separate the side portion of the joint from corners with different requirements. If the joint is sound but the surface ripples further in, check the distances to the second and third rows.
5. With wireframe and texture hidden, sweep a long reflected stripe across the area from several directions. On a copy, redistribute existing vertices while holding the boundary fixed and repeat the measurements. If there is no improvement, try an extra row under the same conditions. Also compare the effects on the arch, shoulder and protected area by the door.

### 3DM.Auto.19:5 - Archetypal Grounding

On the W124 at 1∶20, a comparison of Body 02 and 03 showed that the maximum deviation at the wing-to-indicator joint fell from 0.165 to 0.072 mm. At the crease near the arch it fell from 1.652 to 0.075 mm. On the shoulder it rose slightly from 0.083 to 0.090 mm. The maximum angle along the side portion of the joint fell from 24.98° to 3.34°, while the final maximum across the whole joint was 12.72°. A short bend remained in the stripe near the upper corner. The selected rows were better positioned. The verdict on the highlight remained open.

### 3DM.Auto.19:6 - Bias‑Annotation

The 0.10 mm limit applied in this project to a specific pair, the smoothed row and its agreed curve. It establishes neither how accurately the model reproduces the real car from photographs nor the allowable clearance between parts of a toy.

### 3DM.Auto.19:7 - Conformance Checklist

Each result has its own area, units, method and limits of applicability. Edge position, slope and highlight have separate conclusions. The original checks and those on adjacent areas have been repeated after the edit.

### 3DM.Auto.19:8 - Common Anti‑Patterns and How to Avoid Them

If the error is small in only one direction, check for a shortened row. If the result looks right only with edited normals, compare geometric sections. If the framework itself differs from the source, revisit its alignment.

### 3DM.Auto.19:9 - Consequences

You can acknowledge a numerical improvement for a specific property while leaving the unresolved part of the task open.

### 3DM.Auto.19:10 - Architectural Rationale

A line constrains position. Local surface behaviour also requires information from both sides of the line.

### 3DM.Auto.19:11 - SoTA-Echoing

The technique of inspecting highlights on a smoothed surface is supplemented by comparing W124 contours in both directions and reassessing the old and new versions with the same method. For example, suppose a straight guide runs from 0 to 10 mm and its row stops at 8 mm. Sample at 1 mm intervals including both ends. All nine row-to-guide distances are zero. Eleven additional guide-to-row queries reveal a maximum of 2 mm. Clipping both lines to 8 mm first would hide the missing end. Use the cheaper one-way test for placement on a known span. To claim coverage, check both directions over the required extent. If the intended trim changes, redefine that extent before repeating the comparison.

### 3DM.Auto.19:12 - Relations

3DM.Auto.9 checks the original viewpoint and 3DM.Auto.10 the interior shape of the patch. Route the correction to 3DM.Auto.13, 3DM.Auto.16, 3DM.Auto.17 or 3DM.Auto.18 according to the cause. If the same edit improves the section but worsens the reflection, apply 3DM.Auto.28 to the relationship between the two adjacent surfaces.

### 3DM.Auto.19:End

# V. Wheels, glazing and assembly

## 3DM.Auto.20 - How to build a wheel and check its fit

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.20:1 - Problem frame

Cylinders define the initial layout. The wheel arch depends on the overall size of the wheel. Repeating features on the wheel and tread need a different mesh from the wing.

### 3DM.Auto.20:2 - Problem

How do you replace a cylinder with a working wheel while retaining its position on the road and the ability to change the rim?

### 3DM.Auto.20:3 - Forces

A tyre has different bead seat and outside diameters. A cap may hide the hub in a photo. Track width differs from the distance between the outside faces of the tyres.

### 3DM.Auto.20:4 - Solution

1. In an axial section, define the rim seat, width, sidewall curvature, shoulders and tread surface. If you know the tyre designation, estimate the unloaded outside diameter as in the example. Identify the requested load state. Record the centre height above the road separately from the unloaded radius. A tyre code alone cannot determine a loaded height.
2. Revolve the section about the wheel axis to form an unloaded tyre and revolve the rim profile separately. Align the rotation axis with the hub centre. Use an end view to set the outer face of the wheel relative to this axis. Confirm the offset or mark it as unknown.
3. Build one spoke or opening. Repeat it around the axis in steps of 360° divided by the number of repeats. For directional tread, check left and right sides. Remove overlaps where the array closes. Model the fasteners and cap if visible.
4. Position instances according to track width and any differences in wheel sizes between axles. Check the fit in the wheel well from three sides. If the brief calls for rotation, check clearance between hub, brake and wheel throughout the motion. For steering, include both extreme and intermediate angles. Check combinations of steering and suspension travel in 3DM.Auto.27 when both can vary.

**Set the tyre on the road.** For a circular approximation on level ground set the hub height to the outside radius. If the measured centre is lower, keep the circular source and deform a copy at the contact patch. In a section through the rolling direction mark the measured contact limits on the road, add rows if necessary, bring the tread between them to the road and blend the adjacent rows into the free profile. Check transverse sections for sidewall bulge and rim clearance. If the footprint is unknown, label any visual approximation as provisional. An unknown load state cannot support a claim about loaded clearance.

Evaluate the lowest point of the finished tread relative to the road, including any protruding blocks. Check the extent of contact and repeat the wheel well and underbody checks in 3DM.Auto.21 and 3DM.Auto.24. During rolling, turn the circular wheel first and apply the local flattening in the road frame after rotation. Verify that the contact stays on the ground while different tread blocks pass through it. A flat baked into the rotating wheel will rise off the road. Recheck after steering or changing ride height.

### 3DM.Auto.20:5 - Archetypal Grounding

For a teaching example, the unloaded diameter of a 235/50 R16 tyre is approximately 16 × 25.4 + 2 × 235 × 0.50 = 641.4 mm. At 1∶20 this gives 32.07 mm and a nominal width of 11.75 mm. The index 50 expresses sidewall height as a percentage of width. The unloaded radius is 16.035 mm. At an assumed hub height of 15.5 mm a circular tyre would extend 0.535 mm below the road. Moving the hub up to hide this would change the ride height. Keep the specified height and model the contact, or declare the loaded fit unresolved.

### 3DM.Auto.20:6 - Bias‑Annotation

The calculation does not determine actual tyre compression or allowable travel. The tyre designation is illustrative.

### 3DM.Auto.20:7 - Conformance Checklist

All requested wheels are in place. Axes, road plane and specified fit agree. The boundary of each repeat has been checked. For a loaded state, record the lowest tread height, contact region, source of the hub height and any unverified deformation. For a rolling wheel check at least one change of tread block at the contact.

### 3DM.Auto.20:8 - Common Anti‑Patterns and How to Avoid Them

If the rim has been mistaken for the outer edge of the tyre, compare its diameter with the sidewall height.

### 3DM.Auto.20:9 - Consequences

One master can be edited across an entire axle. Directional elements need separate checks.

### 3DM.Auto.20:10 - Architectural Rationale

Changes to wheel details leave the independent outer envelope of the tyre intact.

### 3DM.Auto.20:11 - SoTA-Echoing

Lile’s arrays of spokes and other repeating features are complemented by an envelope check after replacing the temporary volume. An array preserves spacing and makes a spoke edit cheap. Break the repetition only for confirmed exceptions such as a valve opening. A rigid cylinder suffices for rough packaging when the hub height matches its radius. A lower measured hub or a close arch fit justifies the cost of a deformed envelope. Repeat after a tyre or load change.

### 3DM.Auto.20:12 - Relations

Use 3DM.Auto.12. Feed the envelope back into 3DM.Auto.21 and 3DM.Auto.24.

### 3DM.Auto.20:End

## 3DM.Auto.21 - How to cut the wheel arch while preserving the shoulder of the wing

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.21:1 - Problem frame

The shoulder runs from the indicator to the door. The curve of the wheel opening runs nearby. On the rear wing the door seam may approach the pressed detail.

### 3DM.Auto.21:2 - Problem

Which rows should turn along the arch to avoid lifting the entire shoulder above the wheel?

### 3DM.Auto.21:3 - Forces

The edge of the metal, the start of the pressing and the point of maximum width may lie on different curves. If you cut too early, the outside radius of the tyre starts to dictate the entire layout of the wing.

### 3DM.Auto.21:4 - Solution

1. On a copy of the overall shape, carry the surface across the future opening. Check it ahead of the wheel, above the axle and behind the wheel. Protect the upper longitudinal rows and the transition to the corner of the light assembly. If the arch relief defines the whole volume of the wing, include its outer boundary in the guide from the start.
2. Mark the start of the pressing and the edge of the opening independently. Measure the distance between them in several local sections. Check how far the lip projects in plan and end views. Only fit a circle to the arc after checking its endpoints and apex.
3. Lay one row along the inner arc at the boundary of the cut-out and a second along the crease. Connect corresponding junctions, allowing for width and turning. Turn only the adjoining strips towards the arc. Keep the longitudinal rows above on their original paths. Spread the turn over a longer run if the highlight pinches. Remove the temporary fill from the working panel, keeping the original guide accessible.
4. Form the turned-in metal edge and inner wheel well. Check tyre position, the edge of the door and the join to the sill. Compare both curves with their own smoothed rows, then check the stripe of light along the side and the joint with the light assembly. Measure the lip angle in section after smoothing. Compare it with the intended turn. Check the loaded tyre envelope as well as the unloaded placeholder where relevant, including combined travel if specified.

### 3DM.Auto.21:5 - Archetypal Grounding

On the W124, sampling distances to the entire surface could give a good result even though the row along the pressing behind the wheel strayed 1.65 mm from its curve. Checking it separately from the opening revealed which strip needed correcting.

### 3DM.Auto.21:6 - Bias‑Annotation

The rear arch and door opening may meet differently. Check them afresh before reusing the solution.

### 3DM.Auto.21:7 - Conformance Checklist

The three original sections outside the intended change, the path of the shoulder and the position of the lights have been preserved. The opening contour, crease and tyre fit can be inspected separately.

### 3DM.Auto.21:8 - Common Anti‑Patterns and How to Avoid Them

If the door rises, reduce the area affected by the arc. If the tyre catches the wheel well, first check wheel size and offset.

### 3DM.Auto.21:9 - Consequences

The local arc may need a different interval count while the neighbouring crown remains controllable.

### 3DM.Auto.21:10 - Architectural Rationale

Separate contours prevent an error in the pressing from being cancelled out by moving the wheel opening.

### 3DM.Auto.21:11 - SoTA-Echoing

This combines the preliminary wing shape used on the W124 with Lile’s approach of building a ring along the edge of the arch. Cutting first fixes the opening quickly but can pull the shoulder down when a support loop is added. Compare a section through the apex with the uncut guide. Keep the early cut if the shoulder survives. Restore the guide and reroute the turn if the shoulder moves.

### 3DM.Auto.21:12 - Relations

3DM.Auto.15 supplies the main surface and 3DM.Auto.20 the wheel. Check with 3DM.Auto.19.

### 3DM.Auto.21:End

## 3DM.Auto.22 - How to fit the glass, opening and pillars together

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.22:1 - Problem frame

The glass outline is already on the body drawing, yet the pillars look thicker from the front than on the original.

### 3DM.Auto.22:2 - Problem

How do you distinguish the edge of the opening, outer frame, seal and transparent area?

### 3DM.Auto.22:3 - Forces

A dark band may be paint on the glass, a gap in shadow or raised trim. Equal widths in a photograph can require different widths in space.

### 3DM.Auto.22:4 - Solution

1. Trace the edge of the metal and the limit of the visible glass separately. Locate the corners at the pillars and the midpoints of the upper and lower edges. Check the arc by the roof in plan and end views.
2. Create a temporary glass surface with a margin to spare. Define the centre profile, two side arcs and intermediate sections. For a smooth change spanning a pillar, try a retained NURBS patch with a few editable controls. For an irregular local return that must share specific vertices with the seal, try a mesh directly. If unsure, keep the same opening and try the same pillar adjustment on both. Convert a copy of the NURBS surface at two resolutions. Check the edge between vertices, the crown and a moving reflection on the finished surfaces. Undo the edit and compare with the original opening. Keep the simpler route that survives the required edit. Retain the source whenever you convert.
3. Set the edge of the glass relative to its seating ledge. Sweep a separate seal profile along the 3D boundary and check the orientation of its section in the corners. Close the inner faces of the pillars and the reveals of the opening. Where needed, add glass thickness inwards.
4. Compare the edges using an opaque material. Restore transparency and check from outside and from the driver’s seat. Make sure the dashboard, headlining and mirror do not pass through the glass.

### 3DM.Auto.22:5 - Archetypal Grounding

At the base of the rear pillar on the W124 the lower window line and shoulder run separately. Merging them into one vertex narrows the band of metal by the rear door.

**A controlled pillar edit.** In Blender 5.3.1 a synthetic 60 × 40 mm pane used a clamped cubic NURBS patch with 4 × 4 controls of unit weight. For fractions u and v across and up the pane, the initial position in millimetres was X = 60u, Y = 40v, Z = 16u(1 − u) + 4v(1 − v). Move the right edge out by 2 mm at mid-height while fixing its ends. Apply ΔX = 8uv(1 − v). On the NURBS source, move the two inner control rows in X by (8/3)u, using u = 0, 1/3, 2/3 and 1. On a mesh sampled before the edit, apply the formula to the vertices using their original coordinates.

With 12 samples per edge, six controls moved on the source and 110 vertices moved on the mesh. Each edit can be scripted in one pass. The two resulting meshes agreed within 0.00002 mm at their vertices. For a fixed incident ray along negative Z, the directions reflected from corresponding flat faces differed by less than 0.001°. Undoing the changes restored both sets of sampled positions. Yet the worst horizontal error at the midpoints of the converted right edge segments was 0.0165 mm. At 24 and 48 samples it fell to 0.0038 and 0.0009 mm. Checking vertices alone would have missed the difference from the curved target.

### 3DM.Auto.22:6 - Bias‑Annotation

Black material can conceal an excessive gap. A photo with the sunroof ajar does not establish the closed roofline. The pane measures tessellation error and a simple reflection diagnostic. Counts of moved points say nothing about operator time. A trimmed windscreen with a seal requires its own fit and highlight test.

### 3DM.Auto.22:7 - Conformance Checklist

The glass rests on the intended ledge around its perimeter. The pillar retains the required visible width from two angles. There are no unintended gaps visible from inside. Check between vertices at the tightest turn. For a converted surface name the resolution and show whether refining it changes the decision.

### 3DM.Auto.22:8 - Common Anti‑Patterns and How to Avoid Them

If the edge fits but the reflection looks flat in the middle, correct the transverse crown.

### 3DM.Auto.22:9 - Consequences

You can replace the glass and trim without moving the roof.

### 3DM.Auto.22:10 - Architectural Rationale

Checking the boundaries and crown separately distinguishes the size of the clear opening from the curvature of the glass.

### 3DM.Auto.22:11 - SoTA-Echoing

Darrin Lile’s Nash-Healey windscreen sequence uses a NURBS source followed by a mesh. In the pillar trial, the retained source permits finer conversion after an edit. A direct mesh with the same sampling reproduces the broad change just as closely and avoids a conversion when attachment vertices must stay fixed. A denser conversion costs more faces and can invalidate an existing seal attachment. Recheck the choice whenever an opening, attachment or required viewing distance changes.

### 3DM.Auto.22:12 - Relations

3DM.Auto.15 sets the pillars and roof. Check the fit in conjunction with 3DM.Auto.23 and, for a physical build, 3DM.Auto.26. The choice between editing a pillar and checking the seal is discussed in 3DM.Auto.28:5.

### 3DM.Auto.22:End

## 3DM.Auto.23 - How to build the interior and check visibility

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.23:1 - Problem frame

The interior is visible through the windows or must be accessible with the roof removed. Exterior views and some interior photographs are available.

### 3DM.Auto.23:2 - Problem

How can you establish the depth of the interior when close-ups do not show where the parts sit in the body?

### 3DM.Auto.23:3 - Forces

A high seating position can look convincing through the side window yet conflict with the roof. A perspective photo can easily lead you to set the steering wheel too high or shift the centre console.

### 3DM.Auto.23:4 - Solution

1. Mark the floor, tunnel, inner door surfaces, base of the windscreen and headlining. Estimate front and rear seat positions from a side view through the windows. Check the width between the door trim and tunnel in plan.
2. Build one seat from the cushion, backrest, side bolsters and head restraint. Compare its profile and clearance to the roof lining. Instance it for the second seat and check levers and adjusters separately. Check for intrusion of the wheel wells into the rear row.
3. From the bottom edge of the windscreen, trace the top of the dashboard, bring its face down and join the console to the tunnel. Locate the column, steering wheel, instrument cluster, selector, trim panels and rear-view mirror relative to these surfaces. Check which side the steering wheel is on and where the instruments appear through its rim. Fix the eye position in car coordinates and record the seat and steering settings. Use a specified eye point or identify it as an assumption. Repeat from the extremes of the requested range before generalising a sightline.
4. Add visible seams, inserts and controls at the level of detail required by the viewing distance. Produce an interior view, a view through each group of windows and a section through the seat, floor and roof.

### 3DM.Auto.23:5 - Archetypal Grounding

If the head restraints disappear when viewed through the rear window, remove the glass on a copy. Check seat height and backrest angle with the side camera. If the shape is correct, restore the glass and check the material.

### 3DM.Auto.23:6 - Bias‑Annotation

An interior from a different trim level is useful only for matching assemblies. Record upholstery and instrument variants separately.

### 3DM.Auto.23:7 - Conformance Checklist

All specified areas are visible as required. The cushions do not extend into the doors. The fit of the interior against the floor and glazing has been checked. Name the eye points tested. If a small change of eye position hides an instrument, limit the visibility claim to the tested positions. These views do not establish ergonomic suitability.

### 3DM.Auto.23:8 - Common Anti‑Patterns and How to Avoid Them

If the cabin floor and underbody conflict, do not scale down the seats as a whole. Check the floor levels and the space available for the seat bases.

### 3DM.Auto.23:9 - Consequences

You can stop at the required level of detail and explicitly list simplifications in hidden areas.

### 3DM.Auto.23:10 - Architectural Rationale

The overall layout and inner surfaces of the body constrain the interior on both sides.

### 3DM.Auto.23:11 - SoTA-Echoing

This combines Lile’s progressive development of the cabin with Chernobrov’s early seat layout. A view through the side window is enough to locate a silhouette. It can hide a collision between the seat and tunnel. For a view from the cabin, spend the extra pass on sections through the seat and a fixed sightline before modelling switches. Reopen if the seat or driving position changes.

### 3DM.Auto.23:12 - Relations

Start with 3DM.Auto.11–12. Coordinate with 3DM.Auto.22 and 3DM.Auto.24.

### 3DM.Auto.23:End

## 3DM.Auto.24 - How to close the underside and position hidden assemblies

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.24:1 - Problem frame

The car can be viewed from below. Partial views of the suspension are available, but the shape of the central floor is unknown.

### 3DM.Auto.24:2 - Problem

How can you finish the underside without implying unwarranted precision about the car’s construction?

### 3DM.Auto.24:3 - Forces

A solid plate covers a void but may pass through the interior or wheels. A detailed suspension from another variant gives a false impression of accuracy.

### 3DM.Auto.24:4 - Solution

1. Check the required underside view and motion. For a simplified static model, identify the underside of the floor, wheel wells, sills, visible ends of major assemblies and any exhaust present on the selected variant. Determine whether hidden assemblies and mounts are needed.
2. Take sections through the wheel axles and the middle of the cabin. Build the floor from the inner edge of the sill to the tunnel, turn the walls back towards the wheel wells and close the front and rear boundaries. Check thickness and ground clearance. Use the specified load state from 3DM.Auto.20. Repeat the check at the required ride heights and steering positions.
3. Match photographs of individual assemblies by their mounting points. If only part of an axle assembly is visible, build that portion from the hubs and mark the hidden connection as an assumption. Only for a vehicle with a confirmed exhaust, sweep a pipe profile along the exhaust route, fit the silencer and tailpipe tips and check the exit under the bumper.
4. Inspect from below, diagonally at road level and in section. For a wheel conflict, compare the full range of motion required. Distinguish a common base for a toy from the construction of the full-size car.

### 3DM.Auto.24:5 - Archetypal Grounding

Exterior photographs confirm two exhaust tips on the left. You can recover their positions and model a simplified pipe run under the floor. The number of chambers in the silencer remains unknown.

### 3DM.Auto.24:6 - Bias‑Annotation

A spare-part photograph without a scale or mounting points helps establish shape but cannot determine position.

### 3DM.Auto.24:7 - Conformance Checklist

The specified areas are closed. The wheel wells, cabin floor and ground clearance have been checked. Simplified assemblies have been identified. Mark a missing observation separately from a confirmed absence. Keep the route of an unseen pipe or cable provisional.

### 3DM.Auto.24:8 - Common Anti‑Patterns and How to Avoid Them

If the underbody obscures part of the tread, revisit the wheel well boundary and floor thickness before moving the axle.

### 3DM.Auto.24:9 - Consequences

The model can now be viewed from below in its own right. Information about hidden parts can be refined later.

### 3DM.Auto.24:10 - Architectural Rationale

A section constrains the depth of a part where an exterior projection reveals almost nothing.

### 3DM.Auto.24:11 - SoTA-Echoing

Checking the underside against the wheels comes from Lile. Zachary Allen’s use of individual component photographs on a motorcycle is carried over as a hypothesis for a car. An exterior view can justify a visible outlet alone. Inventing a continuous route can consume space needed for suspension travel. Build the route only when requested, verify it against mounts and swept volumes, and return to a provisional envelope when the mounts are unknown.

### 3DM.Auto.24:12 - Relations

Start from 3DM.Auto.12 and 3DM.Auto.20. Check together with 3DM.Auto.21, 3DM.Auto.23 and, where needed, 3DM.Auto.26.

### 3DM.Auto.24:End

## 3DM.Auto.25 - How to finish the rear end, bumpers and exterior details

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.25:1 - Problem frame

The main body is assembled. The most conspicuous omissions are at the rear, at the bumper ends, along the sides and on small parts.

### 3DM.Auto.25:2 - Problem

How can you bring the rear up to the same standard of fit as the front while retaining characteristic differences between the two sides?

### 3DM.Auto.25:3 - Forces

A common horizontal line across the boot lid and rear lights often crosses real seams. Decorative trim may hide a step in the metal.

### 3DM.Auto.25:4 - Solution

1. On the rear view, trace the centreline, upper edges of the rear lights, edge of the boot lid, corners of the number plate recess and bumper band. Connect them to the shoulder of the rear wing in plan. In profile, check the projection of the lid, rake of the lights and return of the bumper towards the arch.
2. Extend the rear quarter guide surface around the light to the rear face. Create the lid and opening and form the number plate recess with inward returns. Check diagonal joints and the direction of the line above the plate. Take sections around the corner of the light and identify steps and coloured sections.
3. For each bumper define the outer contour, centreline section, sections at the corners and returns to the arches. Fit separate inserts, mouldings and number plate mounts. Compare the view with and without trim.
4. Fit the exterior mirrors and bases, handles, wipers, filler flap, aerial, emblems and number plates according to the variant map. Check each side against its own original. Assess relief in a neutral material. Then apply paint, rubber, metal and glass under the same lighting.

If a dark insert only looks like an air intake when the material is enabled, use 3DM.Auto.28 to establish what the original shows. Look for the outer edge of a trim piece, the inward turn and bottom of a recess, or the inner walls of a through-opening and the parts visible behind them. In an oblique view, check how the near edge obscures the far edge. If several depths are possible, compare two shapes with the same frontal outline.

For a recess, build the edge into the bumper surface, take the next rows inwards along the sections and form the bottom. For a confirmed through-opening, cut the corresponding area of the outer panel and finish the inner walls. Set the grille at the required depth between them. In a cross-section showing thickness, check whether a solid panel left in place blocks the opening. Temporarily hide the insert and finish, then restore them and compare the affected end and both sides, including the return to the adjacent arch. If only a dark outline is visible, keep the construction behind it hypothetical.

### 3DM.Auto.25:5 - Archetypal Grounding

On the W124 the upper edge of the rear lights continues above the number plate. Four steps in the lens wrap onto the side and fade out. The exterior mirrors differ in shape. Mirroring them blindly would lose this distinction.

### 3DM.Auto.25:6 - Bias‑Annotation

Symmetry of the main body does not establish symmetry of the equipment.

### 3DM.Auto.25:7 - Conformance Checklist

Both end views and both sides are shown in full. Continuations across seams, recess depth, asymmetric parts and overall dimensions including plates and mirrors have been checked.

### 3DM.Auto.25:8 - Common Anti‑Patterns and How to Avoid Them

If the bumper hides a break beneath a rear light, temporarily hide the bumper and restore the metal.

### 3DM.Auto.25:9 - Consequences

You can work with different trim options while keeping the main geometry unchanged.

### 3DM.Auto.25:10 - Architectural Rationale

Checking both states distinguishes the geometry of the shell from the decorative layer.

### 3DM.Auto.25:11 - SoTA-Echoing

Lile’s practice of revisiting earlier assemblies and Thibaut Reimel’s reversible editing are supplemented by a check on the rear of the W124. A dark material can match a recess head-on and still fail as the camera moves. Try an oblique view and a section before cutting. Keep a reversible shallow recess if a back wall is confirmed. Spend the extra geometry on a through-opening only when the view or construction supports it. Recheck the opposite side independently.

### 3DM.Auto.25:12 - Relations

3DM.Auto.11 defines the scope. 3DM.Auto.15 defines the form. Apply the techniques of 3DM.Auto.16–19 to the rear after identifying its own boundaries.

### 3DM.Auto.25:End

# VI. Verification and handover

## 3DM.Auto.9 - What to correct when the model differs from a photograph

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.9:1 - Problem frame

Freeze the current model and camera when you see a discrepancy with a photograph. State which two physical features you are comparing. The diagnosis should yield one justified change or an explanation of why the cause cannot yet be distinguished.

### 3DM.Auto.9:2 - Problem

A small error along a line can hide incorrect depth. A large error can result from checking a different edge.

### 3DM.Auto.9:3 - Forces

Moving vertices is quick. Every subsequent measurement then combines the original error with the effects of the edit.

### 3DM.Auto.9:4 - Solution

1. Compare the same side of the same physical object. A moulding has a top, a bottom and a thickness of its own. A gap has two edges and a centreline. Do not substitute one property for another. Check that the surface is visible from this camera and unobstructed by a wheel or a second panel.
2. Recheck the camera against widely spaced features outside the disputed area. Residuals pointing the same way on several fixed parts call for checking an image shift. If the error varies from nose to tail, check the field of view and perspective. These clues suggest a test. They do not establish the cause on their own.
3. Extract the actual smoothed surface. In a Blender script, get the current dependency graph, the evaluated object via evaluated_get, the temporary mesh via to_mesh and world coordinates via matrix_world. After reading the mesh, release it with to_mesh_clear. Use the same frame, modifier level and scale.
4. Define the common visible region and register the views on landmarks outside the disputed region. In registered coordinates, compare v at equal u for a gently sloping line, and u at equal v for a nearly vertical one. For an oblique curve, a distance along its image-plane normal within a limited neighbourhood may be appropriate. Check an unused landmark and keep the registration residual. For a pure image translation by (a, b), compare column u in the original with u + a in the shifted view. At a fixed column the vertical offset b cancels, but the measured gap is now w(u − a), where w is the original vertical gap as a function of column. A horizontal shift can therefore imitate or hide a width error. For nearly vertical edges exchange the roles of rows and columns. With scale, distortion or perspective changes, verify the camera and identify corresponding physical sections. If registration uncertainty could reverse the decision, retain the seam and request a better view. Aligning by two wheels gives an approximate check of the profile. It neither recovers perspective nor verifies lateral projection. Define the signed difference as model minus original. Report the point count, units, mean absolute error, signed offset and worst area. Repeat with a small change to the initial markup. If the search jumps to a different contrast edge, stop fitting.

   If the original line is thick, check its leading and trailing boundaries separately. Use several transverse brightness profiles to identify the transition that belongs to the chosen part. Shift the search window by a fraction of the stroke width, change the threshold slightly and repeat. Report separately the results for all visible samples and for those where the repeated search picked the same transition. Do not exclude an awkward area solely because it differs greatly from the model.
5. If you picked the wrong line, repeat the measurement on the unchanged surface. If the error spans the view, compare a camera change with a framework error using independent landmarks, a known dimension and another view where available. Correct the camera and recalculate dependent points only if that explanation survives. Otherwise return to 3DM.Auto.28 and keep unresolved alternatives open. If the profile is wrong away from the seam too, take two sections in the same world plane, one through the guide and one through the outer panel. Undo the last edit on a copy and compare both sections with the target. If the guide itself is wrong, correct it and reassess the panels. If the guide is right and only the panel deviates, preserve the guide and check where the projection lands, its limits and the modifier order. If both profiles are right but the physical joint has shifted, move the part boundaries, keeping the gap width unchanged. Check neighbouring features and another view.
6. If you used the held-out image only to fit the camera pose against separate landmarks, record that fact. If you used it to change the shape, exclude it from independent checks of that shape.

### 3DM.Auto.9:5 - Archetypal Grounding

In the W124 trial, the original seam differed from the observation in the check photo by an average of 0.55 pixels. Moving the boundaries by 0.377 mm on the model to follow the generator’s markup worsened the result to 1.16 pixels. Searching the original gave a correction of 0.002 mm, practically indistinguishable from zero. We kept the original seam. In a separate trial, changing only the curvature increased the deviation to 2.12 pixels without moving the seam lengthwise.

**Test the comparison before editing.** In pixels let two edges be v₁ = 0.1u and v₂ = 10 + 0.3u. The gap at column 100 is 30. Shift the image 5 pixels right and 4 down. The gap at column 100 is now 29. At column 105 it remains 30. Move the second edge one more pixel down. The old column now reports 30 and hides the real widening to 31 at the corresponding location. Repeat with two parallel lines as a control. A constant gap cannot validate the registration on a taper.

### 3DM.Auto.9:6 - Bias‑Annotation

Long visible stretches have more influence on the mean. Show the error at a short corner separately. Points on one line are not independent measurements of different cars.

### 3DM.Auto.9:7 - Conformance Checklist

The frame, feature and sampling can be reproduced. Excluded areas and image resolution are specified. For a profile error, the first surface on which it appears has been identified. A separate trial has tested the cause or the cause remains a hypothesis. For paired edges, show the registration landmarks, correspondence, residual on a withheld landmark and sensitivity of the width to plausible registration error. Without a reliable match, withhold the correction.

### 3DM.Auto.9:8 - Common Anti‑Patterns and How to Avoid Them

A search for the strongest brightness change can select a neighbouring stripe. Repeat with a different initial offset and check the identity of both endpoints.

### 3DM.Auto.9:9 - Consequences

You can rule out some edits before rebuilding geometry. The cost is keeping the initial state and projecting again.

### 3DM.Auto.9:10 - Architectural Rationale

Each measurement depends on the physical object, camera, correspondence and sampling method. When varying one condition, hold the others fixed.

### 3DM.Auto.9:11 - SoTA-Echoing

Where should correction start? In a W124 trial that transferred a 12 × 7 mesh literally, changing the measured line gave 0.66 instead of 31.00 pixels at the same 461 positions. So check correspondence before optimising shape. Once it is established, repeating the manual markup adds little. Check again if the framing or the part changes. Fixed columns save a registration step only when correspondence is already verified or the width is invariant over the possible horizontal displacement. Test a taper before relying on cancellation.

### 3DM.Auto.9:12 - Relations

3DM.Auto.2 establishes the nature of the line and 3DM.Auto.3 the camera. 3DM.Auto.10 helps distinguish a guide error from a defect in the finished panel. Correct the guide with 3DM.Auto.5 and the panel attachment and joint position with 3DM.Auto.8.

### 3DM.Auto.9:End

## 3DM.Auto.10 - How to find a defect between correct lines

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.10:1 - Problem frame

The edges match the original, yet a strange ripple runs across the door. Select the same region on the guide and the derived panel. Establish where the change of slope appears and whether the design of the part allows it.

### 3DM.Auto.10:2 - Problem

The appearance of a highlight depends on the lighting, surroundings and viewpoint. Mesh smoothness and likeness to a particular car require different tests.

### 3DM.Auto.10:3 - Forces

Excessive smoothing removes a characteristic edge. A single view can miss a dent, while noisy measurements can produce spurious oscillations.

### 3DM.Auto.10:4 - Solution

1. State how you expect the surface to run. A simple convex sheet, a transition with a change in curvature and a pressed feature call for different indicators. Mark the boundaries to protect, transverse sections through the suspect area and two known neighbouring sections.
2. On a body side, select the intended sheet first. If a ray crosses several sheets, follow the connected patch from a known point and flag ambiguous hits. Measure X at matching values of Y and Z. For a bonnet use height over the plan instead, exchanging axes consistently. In a transverse section record the slopes ΔX/ΔZ. At equal spacing h, estimate the rate of change of slope using (Xᵢ₊₁ − 2Xᵢ + Xᵢ₋₁)/h². This estimates the second derivative. Computing curvature also requires the slope. Check a suspicious sign change with a different step size and a neighbouring section position.
3. Colour the surface in stripes according to the direction of its normals. For example, choose a fixed unit direction D and alternate black and white according to the sign of sin(c·N·D + φ), where N·D is the dot product of unit vectors in the same coordinate system, c controls frequency and φ shifts the stripes. Repeat at another phase and direction. Alternatively, move a long light source over a neutral glossy material and watch the continuity of the reflection.
4. If the kink recurs on the shared guide, check the rows and transverse profile. If it appears only on the panel, disable modifiers one at a time on a copy. If it is visible only under particular shading, check the normals and material before editing the shape. Compare with the real view, allowing for the unknown surroundings.
5. Make one small reversible edit. Repeat the tests on the original and edited versions and compare the edges. Keep the edit only if the target property improves and protected areas remain intact. When both shapes agree with the sources, keep the second as an alternative.

### 3DM.Auto.10:5 - Archetypal Grounding

In a W124 door trial, a test depression reached 0.535 mm at 1:20 scale. The seams remained relatively insensitive to the change. In a synthetic scene under specified lighting, you can compare a known defect with its reflection. In a photograph the visible bright stripe also depends on the building being reflected. We therefore kept a smooth guide as the working hypothesis. We did not assign a depth from the cleaned-up image.

### 3DM.Auto.10:6 - Bias‑Annotation

Finite differences amplify noise. A narrow defect can slip between widely spaced sections. Overly dense stripes produce moiré.

### 3DM.Auto.10:7 - Conformance Checklist

Sections and the response to changing lighting conditions have been checked. There are before and after results, a repeat check of the boundaries and a clear distinction between the surface quality of the model and confirmation of the shape of the original.

### 3DM.Auto.10:8 - Common Anti‑Patterns and How to Avoid Them

A perfectly smooth door that projects by the wrong amount passes the stripe test. Revisit width constraints and exterior views.

### 3DM.Auto.10:9 - Consequences

You can distinguish a mesh defect, a panel attachment error and an image property. A geometric check cannot recover unknown lighting conditions.

### 3DM.Auto.10:10 - Architectural Rationale

Identical boundaries can enclose different normal fields. Slopes and controlled reflections reveal changes of shape between them even before finishing.

### 3DM.Auto.10:11 - SoTA-Echoing

How should you check convexity? For the W124 trial with a test depression, we retain synthetic stripe diagnostics and add sections. Fitting a highlight from a single photograph is cheaper but ambiguous without the environment and camera. With known lighting and a measured scene, reconsider the decision to forgo quantitative reflection fitting.

### 3DM.Auto.10:12 - Relations

3DM.Auto.6 provides the trial edit. 3DM.Auto.7 and 3DM.Auto.8 define the protected areas. 3DM.Auto.9 independently checks features of the original.

### 3DM.Auto.10:End

## 3DM.Auto.26 - How to turn a visual assembly into scale model geometry

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.26:1 - Problem frame

The brief calls for a scale model for eventual physical manufacture. The master scene contains open surfaces, materials, modifiers and temporary volumes.

### 3DM.Auto.26:2 - Problem

What should you convert and verify in the geometry before handing it over for separate production preparation?

### 3DM.Auto.26:3 - Forces

A thin part visible in a render may disappear when scaled down. Intersecting surfaces look connected. Merging the entire car would immobilise its wheels and block access to the interior.

### 3DM.Auto.26:4 - Solution

1. Record scale, overall dimensions, the intended set of solids and the purpose of each connection. Distinguish a one-piece model, a static assembly and a model with moving parts. Where the decision is open, keep assemblies separate and flag the choice of connection as outstanding.
2. On a derived copy, convert dimensions once. Check the actual length of a known span after all transformations. For each shell define the inside, thickness, edge returns and fits. Close the intended solids. Exclude guides, lights, background images and duplicate variants from the geometry you hand over.
3. Inspect the slats, badge, mirrors, wipers, seams, headlight fluting and tyre tread under a neutral material. For important features, replace the material effect with geometry or explicitly state the simplification accepted. Measure narrow spots in section, including thin edges after subdivision. If a justified minimum has been specified, compare it with the measurement.
4. On the evaluated mesh of each intended solid, check for degenerate faces, open boundaries, non-manifold edges and vertices, orientation, self-intersections, connected components and nested shells. On an ordinary closed solid each edge has two consistently oriented adjacent faces and each vertex has one continuous fan of faces around it. Also check for overlaps between faces sharing a vertex if the test in use skips them. Before relying on a checker, run it on a known clean solid and a copy with a deliberate defect near the smallest feature of interest. Include a fully enclosed loose shell and a thin wall of known thickness. If the relevant control goes undetected, change the test or leave that property unresolved.
5. For each neighbouring pair specify a union, contact, fit, clearance or prohibition on intersection. For a one-piece model check the actual result of the union, bridge thickness and outer shell. For separate parts, check access for assembly. For moving parts, check clearance margins along the full travel required. Supplement triangle intersection tests with a check for complete containment. Compare the observed contact graph with the purpose of each connection.

### 3DM.Auto.26:5 - Archetypal Grounding

In two states of a BMW at 1∶20, the length, body width excluding mirrors, height and wheelbase agreed to a hundredth of a millimetre. In the first state the check flagged 15 objects with possible self-intersections and nine contact groups. In the next state examined, no flags remained and there was one group. This is insufficient to declare the assembly a single solid. As a separate scaling example, a part 1 mm thick on the full-size car becomes 0.05 mm at 1∶20. Determining whether it can be made requires information about the process.

### 3DM.Auto.26:6 - Bias‑Annotation

There is no universal minimum thickness or clearance here. Without a manufacturing brief you can build and measure the geometry, but whether it can be reproduced remains open.

### 3DM.Auto.26:7 - Conformance Checklist

List the physical solids, thin areas, purpose of the connections, remaining intersections, unchecked clearances and deliberate simplifications. For each unresolved issue identify the affected function.

### 3DM.Auto.26:8 - Common Anti‑Patterns and How to Avoid Them

If you checked only the original polygons, repeat on the evaluated geometry. One connected contact graph with separate shells does not justify claiming a single solid.

### 3DM.Auto.26:9 - Consequences

You retain the editable original and a physical version that can be checked. Build plate layout, supports, slicing and printer settings fall outside this method.

### 3DM.Auto.26:10 - Architectural Rationale

Verify volume through geometry and the function of a connection through its purpose and the relative positions of the parts.

### 3DM.Auto.26:11 - SoTA-Echoing

This transition was developed for a scale toy in light of the limits of the visual W124 and BMW experiments. It needs a separate check against the manufacturing process. A contact graph quickly finds disconnected parts but a touching pair can still separate. For a single-piece print, spend the extra computation on the union and section its narrowest bridges. For an assembly, a union would destroy intended clearances. Check the separate swept volumes and insertion order instead. Repeat the controls when scale, process or mesh resolution changes.

### 3DM.Auto.26:12 - Relations

3DM.Auto.11 defines purpose and 3DM.Auto.12 dimensions. After changing the suspension or assembly, repeat the relevant checks from 3DM.Auto.20–25 and 3DM.Auto.27.

### 3DM.Auto.26:End

## 3DM.Auto.27 - How to check and hand over the whole model after edits

> **Type:** Method
> **Status:** Experimental

### 3DM.Auto.27:1 - Problem frame

The model consists of interdependent assemblies. One edit has fixed a conspicuous defect. You need to hand the result over to another practitioner. The recipient wants to know where the tested operation can be repeated without refitting. If motion is required, an obstruction may remain between two successful positions.

### 3DM.Auto.27:2 - Problem

How can you establish that the saved scene is complete, the edit is reversible, neighbouring parts are undamaged and the assemblies fit together in the required positions and throughout the claimed motion?

### 3DM.Auto.27:3 - Forces

A single projection misses depth. A good overall render hides missing back faces. External files or modifier values may be lost after saving. Reversibility of a mesh edit and freedom of movement of a part require separate checks.

### 3DM.Auto.27:4 - Solution

**Checking the whole scene**

1. Match each assembly in the original scope to a scene object, variant and check result. For anything missing, give the reason for its exclusion or mark it unfinished. Remove temporary volumes from the delivered view while retaining necessary dependencies. Use results obtained during the build. Pay particular attention to properties tested only on a convenient example. To draw a conclusion about the whole assembly, identify what could fail even when every part is sound. Check that property on the entire assembly after the last change. For example, in a static miniature a bulb may sit in its socket while the entire unit has no support. Use 3DM.Auto.26 to trace the mounting path from each dependent assembly to its support. At a break, check the actual fit. Allow for intended separable joints, clearances and individual fasteners. Coincident surfaces alone do not prove strength.
2. Save a separate version and reopen it in a fresh Blender session. Check units, access to source files, transforms, visibility, SubD levels, object references, active variants and initial shape key values. Verify that geometry matches in the agreed viewport and render modes. Repeat the position and travel check below on the saved parts with their final modifiers.
3. Measure overall dimensions and specify the parts included. For a complete model provide a side view, plan, both end views, two opposing perspectives, views of the interior, underside and front corner, the control mesh and the smoothed body with light stripes. Check the previously held-out photograph separately. Assess residuals where registration did not force a match.
4. On a copy, change one parameter such as the lateral projection of the shoulder or the radius of the surround. Compare the evaluated surface in the target area and on protected neighbours. Restore the original value and measure any residual change. If topology changes, use physical landmarks and sections in place of old vertex indices. Recheck affected derived parts, including clearances and physical solids. Establish exactly what the trial supports. Use 3DM.Auto.28:4 to choose the location where an untested condition has the greatest influence on the decision. If the trial already covers it, use that result. Compare the response, preservation of neighbouring features during the edit and return to the initial state. If editing hides a seam or opens a joint, correct the dependency or explicitly restrict the permitted editing technique where the brief allows.
5. Review the original views again, working from the entire car down to characteristic areas. Check for omissions, extra parts and transitions between assemblies. Identify the most significant remaining difference. If its cause is clear, correct it and repeat the affected checks. If choosing a correction requires a separate construction or investigation, apply 3DM.Auto.28. After each accepted edit, reassess the whole and the saved scene. Do not finish with a known material defect you can still correct and check within the brief.
6. Deliver the scene and a short account of the result. For each material conclusion, state the measure, area, units, observation and exclusions. Distinguish confirmed properties, defects found and untested claims. If another photograph could change a substantial edit, specify the angle needed. For a disputed area, briefly show what you found, what you changed or rejected and what happened when you returned to the whole.

**Checking the position and travel of an assembly**

Apply this check to simple geometry while you can still change the fit, then to the evaluated assembly after detailing. The engineer chooses which assembly to develop. The extent of the check depends on the brief.

| What the result includes | What to check |
|---|---|
| One fixed position | Fit, working direction where it matters, interfaces and clearances in that position. No drive mechanism is required |
| Several discrete variants | Each variant with its neighbours. Show which state the file opens in. The ability to move between variants remains unverified |
| Motion for inspection | The path defined in the scene, intermediate positions and restoration of the initial state. Identify any simulated part deformation |
| Physical movement of a part | Also check mounting, axis or guide, stops, preservation of rigid part shapes and the required margins throughout travel. If the kinematics are unknown, limit the conclusion to tested positions |

**How to check the path in Blender**

1. Establish what moves together, what stays fixed and what can move relative to other parts. Specify the pairs to check, permitted contacts and required clearances using 3DM.Auto.26. On a headlight, the moving part may include the outer lens, a protruding rim and the cover. Check neighbouring parts including the edge of the opening, sides of the recess and seal. If the design includes both steering and suspension travel, check combinations of these movements.
2. Save the initial control values and the position of a check point away from the rotation axis. Drive the motion as you would in the scene being delivered. After each change, update the evaluated scene and bring the geometry of both sides into common coordinates. Use the check point to confirm that the mechanism actually moved. Monitor the relative positions of parts that should form a rigid unit.
3. Sweep the full specified range, taking intermediate samples. Increase sample density near the edge of the opening, where the closest pair changes, where parts approach quickly and on both sides of the first detected contact. To choose the step size, compare how far the outermost edge moves per step with the local clearance margin. An edge follows an arc as it rotates even when its starting and finishing positions are close together.
4. At each sample, check for intersections and estimate clearance. In Blender, for example, build a bounding volume hierarchy for each part from the triangles of the evaluated mesh and find intersecting triangle pairs. To locate tight spots, measure distances from the vertices of one mesh to the surface of the other in both directions. Inspect a suspect spot in a section through both parts. Distinguish permitted contact from penetration and insufficient clearance. For solids, allow for complete containment without intersecting shells. Vertex sampling can miss a close approach between two edges. To establish a specified clearance, account for edges and face interiors as well.
5. Name the pair, position and smallest observed margin or the conflict found. If the margin is unknown, state exactly what was checked and which condition is missing. Whatever the outcome, restore the initial control settings and compare the part positions before the trial and after restoration. If a requirement is violated, check the fit, path and profile of the obstructing part. Preserve verified boundaries of neighbouring parts. After correcting the problem, repeat the entire affected motion including the return.

Checking discrete positions leaves the intervals between them untested. To make a claim about the entire path, check distance continuously or bound the possible approach in each interval. For example, when a rigid cover turns about a fixed axis, no point travels further than the largest radius of rotation multiplied by the angle traversed in radians. Count the entire angle travelled, including reversals. If the neighbour moves, add an upper bound on its movement.

Take a verified lower bound on the distance at the start of the interval, accounting for error. Subtract the upper bound on the approach. If the bound does not establish the required clearance, subdivide the interval and check again. If a violation is found, proceed to correction. Where even touching is forbidden, the remainder must be strictly positive. A vertex estimate alone cannot support such a conclusion. Without sufficient grounds, limit the conclusion to the samples. Deforming a part with Blender shape keys does not in itself demonstrate the feasibility of a rigid mechanism.

### 3DM.Auto.27:5 - Archetypal Grounding

In two checks of the BMW upper profile at 222 longitudinal positions, the mean absolute height deviation from the aligned drawing fell from about 0.76 to 0.23 mm. The maximum changed from 2.01 to 1.12 mm. Alignment imposed the wheelbase and height matches. This check determines neither the width nor the curvature of the wing.

In another assembly the closed headlight outline stood about 0.13 mm above the bonnet. Raising the bonnet locally by about 0.20 mm put the outline below the surface in the selected section. Undoing the edit fully restored the original position. The next edit would require the edge and panel to move together or the outline to be refitted to the changed shape.

On the BMW E31 v12 we checked the outer lens of the pop-up headlight against the body. At control values of 0, 0.5 and 1 we found no intersections for that pair. Sampling at intervals of 0.05 gave a signal at seven positions from 0.55 to 0.85. Further checks also detected it at 0.53 and 0.87. At 0 a separate signal appeared between the cover and the body. The conclusion about the lens did not extend to the whole assembly.

**Bounding a short interval.** Suppose the verified distance at the start is at least 1.2 mm after allowing for measurement error. A rigid cover with a maximum radius of 20 mm travels through 0.02 radians next to a fixed rim. The distance stays at least 1.2 − 20 × 0.02 = 0.8 mm. This supports a required 0.5 mm clearance for that interval. If the rim can approach by another 0.4 mm, the bound falls to 0.4 mm. Subdivide and recompute both bounds or report the interval unresolved. A loose bound alone does not establish a collision. For independent steering and suspension settings, cover the requested combinations or restrict the claim to the tested path.

After changes to the fit and shape of the parts in v13, we checked 46 moving objects against the outer shell at 21 positions and at eight more near the smallest observed distance from lens vertices to the body. We found no intersection signals for those pairs. Returning the control restored the original coordinates. The path is designed for inspecting the model and some parts change shape.

### 3DM.Auto.27:6 - Bias‑Annotation

When the same view is used for fitting and evaluation, state that dependency. Transfer to another variant is a separate task. The number of positions in the example depends on this particular geometry. A fraction of control travel may differ from the fraction of the rotation angle or distance covered.

### 3DM.Auto.27:7 - Conformance Checklist

The reopened scene has been checked against the declared scope. At least one reversible edit needed for subsequent work has been performed on the editable model. Both the changed state with its neighbours and the result of undoing it have been checked. Every conclusion covering several areas has a basis for transfer or an explicit limit on the checks. After significant edits, properties that emerge only in the complete assembly have been checked again. Open discrepancies are visible in the conclusion about the entire model. Without Blender, limit the assessment to the reference materials and plan. Each declared variant has been checked in its own state. For motion, specify the path, pairs, method of finding a critical position, result of the return and limits of the check between samples.

### 3DM.Auto.27:8 - Common Anti‑Patterns and How to Avoid Them

If a shape key is already at the target value, the absence of movement tells you nothing. Restore the baseline and repeat the trial. If both extremes are clear, track protruding edges near the opening throughout the motion. If you checked only one pair, name it and check the other relevant pairs before drawing a conclusion about the whole.

### 3DM.Auto.27:9 - Consequences

Another practitioner can see which conclusions hold after a change and what needs to be repeated.

### 3DM.Auto.27:10 - Architectural Rationale

The saved file, the shape under test and the agreed scope form a single object of verification. Successful undo confirms restoration of the baseline. Judging the usefulness of the edit also requires examining the changed shape.

### 3DM.Auto.27:11 - SoTA-Echoing

Lile’s final pass over assemblies is supplemented by a measured trial edit and reopening the scene, drawing on W124 and E31 experience. The whole sequence in the new edition requires separate testing. On the E31 pop-up headlight, checking the full assembly revealed the difference between fitting at individual positions and clearing the path. A continuous bound needs a verified starting distance and motion limits. Without them, a denser sample can locate interference but cannot certify the intervals. Reopen on a new path, moving neighbour or deformation.

### 3DM.Auto.27:12 - Relations

3DM.Auto.11 defines the scope. 3DM.Auto.9 and 3DM.Auto.10 cover shape diagnosis. Use 3DM.Auto.18 for the orientation of light components, 3DM.Auto.19 for front end interfaces and 3DM.Auto.26 for the physical result. 3DM.Auto.28 connects the choice of trial location with the decision to transfer a solution and return to the whole.

### 3DM.Auto.27:End
