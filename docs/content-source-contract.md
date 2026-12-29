# Content Source Contract (Slice 910)

Kriegspiel/ks-content is the source of truth for website collections consumed by ks-home.

## Collections

- blog/ -> blog index + /blog/:slug (`blog/YYYY-MM-DD_<slug>/README.md`)
- changelog/ -> changelog index + /changelog/:slug
- rules/ -> rules index and rule details
- site/home/README.md -> homepage/index copy and section content for /
- site/privacy/README.md -> privacy policy page copy for /privacy
- site/terms/README.md -> terms of use page copy for /terms

## Required frontmatter

- title
- slug
- summary
- publishedAt
- updatedAt
- author
- tags
- draft
- version (required for changelog and rules)

## Home page content fields

`site/home/README.md` must include the homepage copy keys consumed by `ks-home`, including hero, flow, features, CTA, and trust-snapshot fields plus CTA href/label values. Trust body copy may include `{{rulesCount}}` and `{{blogCount}}` placeholders, which `ks-home` resolves at build time from source-of-truth collection counts.

`site/privacy/README.md` and `site/terms/README.md` are canonical public policy pages. Their markdown body is rendered by ks-home, while frontmatter supplies the route slug and page metadata.

## Contract checks

Validated from ks-home via:

- npm run content:schema:check
- npm run content:source-contract:check

## Dutch / Can-I source and comparison

`rules/dutch.md` owns the English explanation and the plain-text comparison
fields consumed by `ks-home`: `comparisonIllegal`, `comparisonCaptures`,
`comparisonChecks`, `comparisonPawnCaptures`, `comparisonPromotions`,
`comparisonReserves`, and `comparisonContext`. Its `summary` also supplies the
Dutch rules-index description. Keep these fields consistent with the rule text.

The original three-page BSG scan is preserved without modification at
`binary/sources/bsg-wedstrijdboekje-1983-can-i.pdf`. The site build explicitly
publishes it at `/sources/bsg-wedstrijdboekje-1983-can-i.pdf`; it does not publish
arbitrary files from the content repository. Attribution belongs on the rules
page; private correspondence is not part of the public source asset.

## Changelog

Use the `milestone` tag for one article per product milestone. Its title names
the main change, its summary explains the impact and its Markdown body lists
the highlights since the previous milestone. Keep the version in `version`.
The index displays these articles in version order. Other notes stay in the
archive. All published notes keep their individual URLs and feed entries.

For a retrospective, set `releasedAt` to the original release date. Keep
`publishedAt` as the date the article was first published.

`site/changelog/README.md` supplies the page title, description and current
plans. Set `inProgress` to the series under development and use the body for
planned changes. This section appears only on the index.
