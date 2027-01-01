# Instantiatio Garage design guide

## Identity

Use the [white I](assets/instantiatio-white.svg) on dark surfaces, including the collection header and About dialog. Use the [navy tile](assets/favicon-instantiatio-white.svg) on light surfaces and as the favicon. Keep the SVG proportions and built-in spacing. The collection mark measures 40 × 40 pixels on wide screens and 32 × 32 on narrow screens.

Give each page a visible route back to Garage. A car badge can sit beside the navigation, as it does on the Caterham page.

| Element | Value |
| --- | --- |
| Collection background | `#101113` |
| Card surface | `#1b1c1f` |
| Primary text | `#f5f5f3` |
| Secondary text | `#a3a6ad` |
| Header and footer link hover | `#ade2ff` |
| Icon tile | `#092f65` |

Reuse [the shared stylesheet](assets/garage.css) and the bundled Latin and Cyrillic Manrope fonts. Each 3D viewer may use its own lighting and background. Check control contrast in every lighting mode.

## Cards

Set the full stop in **Garage.** in the same colour as the heading. Keep card controls monochrome in both grid and list layouts. On hover, keyboard focus or press, the circular link uses a dark arrow on the primary text colour. Keep a visible focus outline.

Choose three JPEGs in display order. For a car, try a three-quarter view, a second angle and a distinctive detail. For a story, show the result, an intermediate step and a comparison.

The first image is the cover. Keep the full car near the centre, with room for a mode label at the top left and the image indicator at the bottom. Check the crop at about 1.6:1. Keep titles and controls in HTML.

Use a short name and two concise, language-neutral details that remain legible in list view. For example, use **BMW 850i** with **E31** and **5.0 L V12**. The entry's `kind` selects the label and icon. When adding a new mode, update both labels and the icon in the generator and document the mode in the publishing guide. Visitors should be able to browse photos without opening the viewer and reach the card by keyboard.

## Language and navigation

- English is the primary language for the site, page metadata, catalogue titles, templates and project documentation. Write initial content in English and set `<html lang="en">`. Provide Russian as a selectable translation.
- The root and each story open in English. Append `ru/` to open the Russian edition directly. A language switch changes the URL. Preserve the section when switching stories. Model links carry the selected language explicitly, and direct viewer visits honour the saved preference when available.
- Translate accessible names, tooltips, help, loading states, controls and errors. Update the document language when the visitor switches. Retain the active view and model settings during a language change. Long articles may have linked editions.
- Use relative links. From a model or English story page, the home link is `../../`. A Russian story returns to `../../../ru/`. On a model page the home link follows the active language and the favicon is `../../assets/favicon-instantiatio-white.svg`. Refresh the filename or version parameter when changing cached scripts or styles.

## Models and stories

Show the result first. Give viewers a clear first action, a reset control and a useful fallback when WebGL is unavailable. Support pointer, touch and keyboard input.

For a story, identify a decision that changed the result and show the difference with an image, video or interactive example. Label approximations and link to the corresponding car.
