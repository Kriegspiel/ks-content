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
