# Andrew's website

The source of <https://agnflame.github.io>. GitHub rebuilds the site a minute or two after each change to the `main` branch.

## Changing the words

Each page's text is in one small file in the [`_data`](_data) folder. Open it on GitHub, click the pencil, edit, then click **Commit changes**.

| To change | Edit |
| --- | --- |
| Greeting, intro, email, footer links | `_data/profile.yml` |
| Research | `_data/research.yml` |
| Publications | `_data/publications.yml` |
| Interests | `_data/interests.yml` |
| CV page | `_data/cv.yml` |

Keep the quote marks and the spaces at the start of each line. If your text contains a double quote mark, type `\"`. Anything in [square brackets] is a placeholder.

## Adding your photo and CV

Open the [`files`](files) folder, choose **Add file**, then **Upload files**. Then put the file names in `_data/cv.yml`. This repository is public, so leave your home address and phone number off the PDF.

## Changing the look

- Colours are at the top of `assets/css/site.css`.
- Pixel art is in `assets/img`.
- The moving banner is `_includes/hero.html`.

If a change breaks the site, the last working version stays online and the **Actions** tab shows what went wrong.

Fonts: Manrope and Press Start 2P, both under the SIL Open Font License (see `assets/fonts`).
