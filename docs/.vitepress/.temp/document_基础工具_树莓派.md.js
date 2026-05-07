import { ssrRenderAttrs, ssrRenderStyle } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"树莓派","description":"","frontmatter":{},"headers":[],"relativePath":"document/基础工具/树莓派.md","filePath":"document/基础工具/树莓派.md"}');
const _sfc_main = { name: "document/基础工具/树莓派.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="树莓派" tabindex="-1">树莓派 <a class="header-anchor" href="#树莓派" aria-label="Permalink to &quot;树莓派&quot;">​</a></h1><h4 id="摄像头" tabindex="-1">摄像头 <a class="header-anchor" href="#摄像头" aria-label="Permalink to &quot;摄像头&quot;">​</a></h4><p>USB免驱摄像头</p><div class="language-python vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">python</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">lsusb	查看插入</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("document/基础工具/树莓派.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
