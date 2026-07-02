# quartz5-plugin-exclude-publish

A [Quartz v5](https://quartz.jzhao.xyz/) filter that **excludes a page when its
frontmatter has `publish: false`**. Everything else is published.

This is the opt-**out** mirror of Quartz's opt-**in**
[`explicit-publish`](https://github.com/quartz-community/explicit-publish) filter
(which publishes only pages with `publish: true`). Use it when your site
publishes everything by default and you want to withhold individual pages.

```yaml
---
publish: false
---
```

## `publish: false` vs `draft: true`

They are different concepts, and this filter deliberately handles only the
first:

| Frontmatter      | Meaning                    | Filter                          |
| ---------------- | -------------------------- | ------------------------------- |
| `publish: false` | deliberately withheld      | **this plugin**                 |
| `draft: true`    | work in progress           | [`remove-draft`](https://github.com/quartz-community/remove-draft) |

Enable both filters to support both. A page is published only if every enabled
filter keeps it.

## Behaviour

- Excluded **iff** `frontmatter.publish` is `false` (boolean) or `"false"`
  (string). Absent, `true`, or any other value → published.
- **Per-file only.** It excludes just the page carrying the flag; it does not
  prune a folder's subtree. A folder index with `publish: false` hides only that
  index page — exactly as Quartz treats any other note (Quartz evaluates filters
  per file and does not prune trees).

## Install

```bash
npx quartz plugin add github:jace/quartz5-plugin-exclude-publish
```

or in `quartz.config.yaml`:

```yaml
plugins:
  - source: github:jace/quartz5-plugin-exclude-publish
    enabled: true
```

## Packaging

`dist/` is committed on purpose. Quartz installs git/local plugin sources by
cloning and imports `dist/index.js` at runtime — there is no build step for
those sources, so the prebuilt output must be tracked. The plugin has no runtime
dependencies (it imports only TYPES from `@quartz-community/types`), so
`dist/index.js` is hand-written plain ESM. The documented source is in
`src/index.ts`; keep the two in sync.

## License

MIT © Kiran Jonnalagadda
