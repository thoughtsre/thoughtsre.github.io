# thoughtsre.github.io

The source of [thoughtsre.com](https://thoughtsre.com): Binghao Ng's projects, guides and writing.

It is plain HTML and CSS. There is no build step. The only JavaScript is the light and dark switch, and the buttons and version number on the rho page.

## Files

| Path | What it is |
|---|---|
| `index.html` | The homepage |
| `resources/*.html` | Two guides and the coding loop case study |
| `rho/` | The rho product page, with its images, video and social card |
| `css/tokens.css` | Colours, spacing and type sizes, from the design system |
| `css/components.css` | Component styles, from the design system |
| `css/site.css` | Page frame, header and footer, used by every page |
| `css/guide.css` | Layout and text styles for the guides |
| `css/rho.css` | Layout for the rho page |
| `js/theme.js` | The light and dark switch |
| `js/rho.js` | The install, copy and play buttons on the rho page, and its version number, which comes from GitHub |
| `favicon.svg` | Tab icon, from the design system |
| `apple-touch-icon.png` | Phone home-screen icon (180×180), from the design system |
| `og.png` | Social card (1200×630) |
| `CNAME` | Tells GitHub Pages to serve the site at thoughtsre.com |

Pages open in light. Visitors can switch to dark, and the browser remembers it. Use the variables in `tokens.css` for every colour, so both themes keep working.

## Preview locally

```shell
python3 -m http.server
```

Then open <http://localhost:8000>. Opening the files directly won't work, because pages link to `/css/`.

## Publish

GitHub Pages deploys the `main` branch. Anything merged to `main` goes live.

## Copy changes from the design system

The look comes from the [thoughtsre design system](https://claude.ai/artifact/QbAqLyAbwYW93t3xAMusn7). To bring in an update:

1. **`tokens.css`:** copy the new values into `css/tokens.css`. Keep the two changes listed at the top of that file.
2. **`components/bundle.css`:** replace `css/components.css` with it, then delete the `@import` line. Pages load the fonts with `<link>` instead.
3. **Icon group:** copy `thoughtsre-favicon-light.svg` to `favicon.svg`. Resize `thoughtsre-icon-light.png` to 180×180 for `apple-touch-icon.png`.
4. Check all five pages in light and dark, at desktop and phone widths.

The footer uses brand icons from [Simple Icons](https://simpleicons.org). This is an exception to the design system, which writes names out.

Don't edit `css/components.css` for this site alone. Put site styles in `css/site.css` or `css/guide.css`.

## DNS

The domain registrar holds these records for `thoughtsre.com`:

```
Type    Name    Value
A       @       185.199.108.153
A       @       185.199.109.153
A       @       185.199.110.153
A       @       185.199.111.153
CNAME   www     thoughtsre.github.io
```
