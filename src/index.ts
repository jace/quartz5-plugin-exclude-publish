import type { QuartzFilterPlugin } from "@quartz-community/types"

/**
 * Exclude Publish
 * ===============
 *
 * A Quartz v5 filter that drops a page when its frontmatter has
 * `publish: false`. Everything else is published.
 *
 * This is the opt-OUT mirror of Quartz's opt-IN `explicit-publish` filter
 * (which publishes ONLY pages with `publish: true`). Use this when your site
 * publishes everything by default and you want to hide individual pages by
 * setting `publish: false` on them.
 *
 * `publish: false` is a distinct concept from `draft: true` (handled by the
 * `remove-draft` filter): "draft" means work-in-progress, "not published" means
 * deliberately withheld. Enable both filters to support both.
 *
 * Scope: strictly the `publish` key, and strictly per-file. It excludes only the
 * page that carries the flag — it does NOT prune a folder's subtree (Quartz
 * evaluates filters per file; a folder index with `publish: false` hides just
 * that page, exactly as it would for any other note).
 *
 * A page is excluded iff `frontmatter.publish` is `false` (boolean) or `"false"`
 * (string). Absent, `true`, or any other value → published.
 */

/** True when the frontmatter explicitly opts a page out of publication. */
function isUnpublished(publish: unknown): boolean {
  return publish === false || publish === "false"
}

export const ExcludePublish: QuartzFilterPlugin = () => ({
  name: "ExcludePublish",
  shouldPublish(_ctx, [, file]) {
    const frontmatter = file.data?.frontmatter as Record<string, unknown> | undefined
    return !isUnpublished(frontmatter?.publish)
  },
})

export default ExcludePublish
