// @jackerhack/quartz5-plugin-exclude-publish — runtime build (plain ESM).
//
// Hand-written JS: the plugin has zero runtime dependencies (it imports only
// TYPES from @quartz-community/types, which are erased). Quartz imports plugins
// at runtime via a dynamic import() that esbuild leaves external, so the entry
// point must be plain .js. Authoritative source is ../src/index.ts.

/** True when the frontmatter explicitly opts a page out of publication. */
function isUnpublished(publish) {
  return publish === false || publish === "false"
}

export const ExcludePublish = () => ({
  name: "ExcludePublish",
  shouldPublish(_ctx, [, file]) {
    const frontmatter = file.data?.frontmatter
    return !isUnpublished(frontmatter?.publish)
  },
})

export default ExcludePublish
