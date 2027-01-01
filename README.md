# Instantiatio Garage

[Explore the collection](https://instantiatio.github.io/3d/) · [Publish a project](PUBLISHING.md) · [Design guide](DESIGN.md) · [Agent instructions](AGENTS.md)

Instantiatio Garage is a public collection of interactive 3D cars and stories about how they were built. See how light changes a paint finish, look under a car or separate its assemblies to find out how they fit together.

| Car | Try it |
| --- | --- |
| [Caterham Super Seven 2000](https://instantiatio.github.io/3d/garage/caterham-seven/) | Open **Views → Steering** and turn the wheel to see the rack move. Select **Wheels** to explore the disassembly. The animation illustrates the layout. It does not describe a workshop procedure. |
| [BMW 850i E31](https://instantiatio.github.io/3d/garage/bmw-e31/) | Raise the headlights, switch wheels and compare the same paint in the studio and at sunrise. |
| [Mercedes-Benz 230 E](https://instantiatio.github.io/3d/garage/w124/) | Compare six W124 builds. Orbit, zoom or pan, then press 1–6 to change models without moving the camera. |

Work on the W124 Body 10a gave rise to DPF Auto (3DM.Auto). We went on to use it for the BMW 850i E31 featured in FIRST LIGHT and the Caterham Super Seven.

The models run in a browser with WebGL 2. The root opens in English. [Open in Russian](ru/) or use the language switcher. Each article has both editions. The selected language follows you into the viewers.

You may download and share the Instantiatio web models. The original Blender scenes, modelling tools and working files stay in their source projects. Third-party assets, software, fonts and trademarks remain subject to their respective terms.

## Read about the modelling process

- [How I modelled cars with Astra](stories/dpf-auto/) · [Русская версия](stories/dpf-auto/ru/)
- [How to model a car in Blender with DPF Auto](stories/dpf-auto-guide/) · [Русская версия](stories/dpf-auto-guide/ru/)

The guide includes an interactive curve viewer, examples for chat and `AGENTS.md`, and the English DPF Auto 0.5 skill with a README in the language of the article. Earlier modelling trials used GPT 6.3 Astra. Tests of this experimental edition cover individual tasks. A complete build with 0.5 remains to be tested.

## Bring a project to Garage

Start with [AGENTS.md](https://github.com/instantiatio/3d/blob/main/AGENTS.md) on the current main branch and the path to your finished work. For a preview, you can give your agent this instruction.

> Prepare the model in the supplied folder for Instantiatio Garage. Read AGENTS.md in the latest main branch of https://github.com/instantiatio/3d and follow the publishing and design guides. Show me a local preview before publishing.

When you want to go live, ask the agent to publish the approved version and verify its public URL. This requires write access to the repository.

[The catalogue](catalog.json) controls the cards and their order. Interactive pages live in `garage/<slug>/` and stories in `stories/<slug>/`. The [templates](templates/) directory contains example entries, a page starter and the card template used by the generator.

## Local preview

Run these commands from the repository root with Python 3.10 or newer.

```sh
python3 tools/catalog.py
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the [local collection](http://127.0.0.1:8000/). No JavaScript build is needed. After editing the catalogue, run `python3 tools/catalog.py --write` and check the result before committing. GitHub Pages serves the root of `main` under `/3d/`.
