# Publishing to Instantiatio Garage

[Overview](README.md) · [Agent instructions](AGENTS.md) · [Design](DESIGN.md) · [Catalogue](catalog.json)

## 1. Start from the current project

Confirm whether the request calls for a preview, a proposed change or a live publication. Keep the source project separate. Read the instructions in the current [instantiatio/3d](https://github.com/instantiatio/3d) checkout and record the starting commit.

```sh
git clone https://github.com/instantiatio/3d.git
cd 3d
git status --short --branch
git rev-parse HEAD
python3 tools/catalog.py
```

In an existing checkout, inspect the status and fetch the current remote branch with `git fetch origin`. Use `git pull --ff-only` on a clean branch that is behind. Preserve other work. If histories have diverged, prepare a fresh checkout and bring over only the intended changes.

## 2. Prepare the public files

| Item | Destination | Starting point |
| --- | --- | --- |
| Interactive car | `garage/<slug>/index.html` and its assets | [Model entry](templates/model.json) |
| Article, experiment or making-of story | `stories/<slug>/index.html` and its assets | [Story entry](templates/story.json) |
| Three card images | `assets/<name>.jpg` | `bmw-1.jpg`, `bmw-2.jpg`, `bmw-11.jpg` |

Choose a stable, unique slug using lowercase ASCII letters, digits and single hyphens between words. When updating a published work, preserve its URL and edit the existing entry.

Use a self-contained HTML viewer such as the Caterham, or a page with local resources such as the BMW. For a new page, copy [the starter](templates/page.html) to the destination folder. Replace the placeholders, supply the viewer or article, update the title, remove the temporary `noindex` directive and add a description, canonical URL and preview image.

Write the page and metadata in English first. Provide a Russian translation, respect the visitor's saved preference and include a return link to the collection. Follow [the design guide](DESIGN.md) for the language key and navigation. Use relative links because the site lives under `/3d/`. A path beginning with `/assets/` would point outside the site.

Visitors may download and share the web models. Check embedded HTML data, image metadata, attribution and third-party permissions before publishing. Include dependency licences. Keep working scenes, credentials, private paths, raw recordings, build dependencies and local reports out of the public repository. The BMW release excludes both the V12 recording and its source link.

Keep heavy geometry and viewer resources on individual pages. The home page only needs the interface and card images.

## 3. Add the catalogue entry

Copy the appropriate template object into the `entries` array of [catalog.json](catalog.json). Array order determines display order. List the newest car projects first. Keep the order of builds inside each viewer independent of the catalogue.

| Field | Meaning |
| --- | --- |
| `slug` | The final folder name without slashes. The generator derives the route from the entry kind. |
| `kind` | Use `comparison` for multiple builds sharing a camera, `configurator`, `exploded` or `viewer` for a car. Use `story` for an article. |
| `title` | English title or shared model name. |
| `title_ru` | Russian translation when the title differs. Omit for shared names. |
| `specs` | Two short details that work in both languages. |
| `gallery` | Three distinct JPEG stems without paths or extensions. The first is the cover. |

The current catalogue uses version 2. To import a version 1 draft with a translated title, put its English `title_en` in `title`, move the previous Russian title to `title_ru` and remove `title_en`. Shared model names need no change.

```sh
python3 tools/catalog.py --write
python3 tools/catalog.py
git diff -- index.html catalog.json
```

The generator updates `#stories` and `#cars` on both homepages. Story entries require an English index and a `ru/index.html`. Their `specs` hold the English and Russian category labels, in that order. [Story template](templates/story-card.html) and [model template](templates/card.html). Repeating a build with the same data should produce identical bytes. A check without `--write` flags stale cards, duplicate routes, missing pages and missing images. Test layout and WebGL separately.

Review the home page title, description, social preview, About copy and README when the collection changes. Update any counts and examples that have become outdated. Link each story to its featured car.

## 4. Check the browser experience

From the root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open the [local collection](http://127.0.0.1:8000/).

1. Check a fresh visit and direct links in English. Select Russian, open another page, return and confirm the choice persists. Switch back to English. Check both grid and list view and browse all three images.
2. Check labels, cropping, orientation, control access and navigation on wide and narrow screens. For 3D, test orbit, zoom, the primary action, reset and the error state. For a story, check reading flow, captions, permitted media playback and links.
3. Revisit both existing cars. Raise the BMW headlights and change wheels. Move the Caterham slider to **Wheels** and back. Look for broken requests and console errors. Distinguish real device results from a narrow desktop viewport.

## 5. Release and verify

Inspect `git status --short` and stage the intended files by name. Review `git diff --cached --stat` and the actual staged changes. For HTML with large embedded payloads, compare the embedded blocks and their checksums with the intended source. Run the catalogue check again.

For a preview, stop before pushing. For an authorised release, commit the reviewed changes and run `git push origin main` from the current local `main` if branch rules permit. If review is required, open a pull request within the requested scope and report its status. Avoid force pushes.

GitHub Pages serves the root of `main`. Keep `.nojekyll`. Confirm the remote commit, wait for deployment and open the [live collection](https://instantiatio.github.io/3d/). Verify the new entry, direct URL, existing pages and return links over HTTPS. Compare the served assets with the reviewed files. If content is stale, check caching and asset versions. A successful push confirms only the Git update.

After a connection failure, check the remote branch and Pages state before retrying. For a regression, issue a corrective commit or revert only your own change with `git revert` when authorised. Preserve others' changes. Report the public links, commit, checks performed and any remaining limitations.
