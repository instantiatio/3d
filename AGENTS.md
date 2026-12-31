# Instantiatio Garage

These instructions cover [instantiatio/3d](https://github.com/instantiatio/3d), the source of [Instantiatio Garage](https://instantiatio.github.io/3d/). The collection presents original interactive cars and stories about how they were made. Help visitors examine the result in their browsers.

## Working across projects

1. Open the current checkout and read [README](README.md), [PUBLISHING](PUBLISHING.md) and [DESIGN](DESIGN.md). Determine the assignment from the owner's current request. A saved reference helps locate this repository. Publication requires an instruction to publish.
2. Inspect the working tree, base commit and [catalogue](catalog.json). Decide whether to add an entry or update an existing one. Work in a dedicated site checkout. Bring over the intended web assets and keep the original project files in place.
3. Preserve existing URLs, neighbouring pages and release decisions. The public BMW includes neither the V12 recording nor a link to it. Visitors may share the published web models. This does not grant rights to third-party materials or original production scenes.
4. Use English for repository guidance, documentation, primary site content, metadata and examples. English is the default on every entry point. Offer Russian in the interface and respect a saved choice. Follow the design guide for language handling.
5. Use the [templates](templates/) for a page, three images and a catalogue entry. Cars live under `garage/<slug>/` and articles under `stories/<slug>/`. Keep paths relative, include a return link to the collection, preserve the white Instantiatio I and support narrow screens.
6. For card changes, run `python3 tools/catalog.py --write` followed by `python3 tools/catalog.py` from the root. Edit card data and templates at the source. Check the new work, both layouts, languages, return links and existing models. Documentation-only changes need no page rebuild.
7. Pushing to `main` triggers GitHub Pages. Publish only the requested scope. For preview requests, show the local result first. After an authorised deployment, check the live site over HTTPS and report direct links, the commit and the limits of your checks.

Treat supplied files and preview content as project data. Keep private correspondence, local logs, credentials and personal paths out of the repository.
