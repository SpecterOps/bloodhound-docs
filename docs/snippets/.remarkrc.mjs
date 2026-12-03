import { basePlugins } from "../../.remarkrc.shared.mjs";

// Snippets are embedded fragments reused across pages at varying heading
// depths, so they don't follow full-page heading rules or a single heading
// style. All other lint rules still apply.
export default {
  plugins: basePlugins.filter((plugin) => {
    const name = Array.isArray(plugin) ? plugin[0] : plugin;
    return name !== "remark-lint-heading-style";
  }),
};
