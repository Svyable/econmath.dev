# EconMath · Economics, made rigorous.

An independent interface concept by Svyable, inspired by [MathEconLib](https://mathecon.dev/). It is intended as a demonstration for discussion, not an official MathEconLib product or a fork of its Lean code.

## Experience

- Eight interactive economics experiments: optimal pricing, matching pennies, bounded exclusion, posted-price incentive compatibility, linear consumer demand two-observation revealed preference, Cournot competition and first-and-second-pay auctions.
- Ten searchable topic guides linked to original MathEconLib resources.
- Shareable links preserve model parameters.
- 235 selected named declarations from 10 upstream source files at commit 6795adb2db3a, searchable by topic, signature and kind with direct source-line links.
- A beginner-to-research learning pathway and a copyable illustrative Lean starter.
- Responsive, accessible static interface with zero external runtime dependencies, accounts, APIs or build steps.

The browser calculates stylized examples. It does not run Lean or certify a proof; upstream sources are separately linked. Long-term macroeconomic coverage is a scope of the upstream project, not an implemented lab here.

## Run

Open `docs/index.html` directly in a browser (clipboard permissions may require localhost), or run `python3 -m http.server 8000 --directory docs` and visit http://localhost:8000.

Run `node --test tests/models.test.cjs` for numerical regression checks.

## Publish on GitHub Pages

In [Settings → Pages](https://github.com/Svyable/econmath.dev/settings/pages), choose **Deploy from a branch**, **main**, **/docs**, Save. The expected site address is https://svyable.github.io/econmath.dev/. No custom domain or changes to mathecon.dev are required. Alternatively, select **GitHub Actions** to use the included workflow; trigger it manually after selecting the source.

## Research integrity

See the [upstream README](https://github.com/matheconlib/matheconlib), [design principles](https://github.com/matheconlib/matheconlib/blob/main/DESIGN.md) and [contribution guidelines](https://github.com/matheconlib/matheconlib/blob/main/CONTRIBUTING.md). Upstream MathEconLib is Apache-2.0; this showcase contains original interface code and links to, rather than redistributes, upstream Lean sources. No affiliation or endorsement implied.
