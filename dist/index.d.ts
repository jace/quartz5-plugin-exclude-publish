import type { QuartzFilterPlugin } from "@quartz-community/types"

/**
 * Filter: excludes a page when its frontmatter has `publish: false` (boolean or
 * "false"). The opt-out mirror of Quartz's opt-in explicit-publish. Per-file;
 * does not prune folder subtrees.
 */
export declare const ExcludePublish: QuartzFilterPlugin
export default ExcludePublish
