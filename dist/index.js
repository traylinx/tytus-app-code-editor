import { jsxs as l, jsx as s, Fragment as A } from "react/jsx-runtime";
import { forwardRef as W, createElement as H, useState as y, useRef as j, useCallback as h, useEffect as E, useMemo as D } from "react";
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ue = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), me = (r) => r.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (a, c, d) => d ? d.toUpperCase() : c.toLowerCase()
), U = (r) => {
  const a = me(r);
  return a.charAt(0).toUpperCase() + a.slice(1);
}, X = (...r) => r.filter((a, c, d) => !!a && a.trim() !== "" && d.indexOf(a) === c).join(" ").trim(), he = (r) => {
  for (const a in r)
    if (a.startsWith("aria-") || a === "role" || a === "title")
      return !0;
};
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var fe = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ye = W(
  ({
    color: r = "currentColor",
    size: a = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: d,
    className: u = "",
    children: m,
    iconNode: w,
    ...f
  }, g) => H(
    "svg",
    {
      ref: g,
      ...fe,
      width: a,
      height: a,
      stroke: r,
      strokeWidth: d ? Number(c) * 24 / Number(a) : c,
      className: X("lucide", u),
      ...!m && !he(f) && { "aria-hidden": "true" },
      ...f
    },
    [
      ...w.map(([n, k]) => H(n, k)),
      ...Array.isArray(m) ? m : [m]
    ]
  )
);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x = (r, a) => {
  const c = W(
    ({ className: d, ...u }, m) => H(ye, {
      ref: m,
      iconNode: a,
      className: X(
        `lucide-${ue(U(r))}`,
        `lucide-${r}`,
        d
      ),
      ...u
    })
  );
  return c.displayName = U(r), c;
};
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ve = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], xe = x("chevron-down", ve);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ge = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], be = x("chevron-right", ge);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const we = [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
], V = x("code-xml", we);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ke = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Ne = x("file-text", ke);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ce = [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
], Se = x("folder-open", Ce);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $e = [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
], Fe = x("folder", $e);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _e = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], q = x("plus", _e);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Me = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], ze = x("save", Me);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Te = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], J = x("search", Te);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const je = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], De = x("x", je), Ae = {
  js: "javascript",
  ts: "typescript",
  html: "html",
  css: "css",
  json: "json",
  py: "python",
  md: "markdown",
  go: "go",
  rs: "rust",
  java: "java",
  c: "c",
  cpp: "cpp",
  h: "c",
  sh: "shell",
  yaml: "yaml",
  yml: "yaml",
  xml: "xml"
};
function He(r) {
  const a = r.split(".").pop()?.toLowerCase() || "";
  return Ae[a] || "plaintext";
}
function Ee(r, a) {
  const c = (k) => k.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), d = {
    javascript: ["const", "let", "var", "function", "return", "if", "else", "for", "while", "class", "import", "export", "from", "default", "async", "await", "new", "this", "try", "catch", "throw", "switch", "case", "break", "continue", "typeof", "instanceof"],
    typescript: ["const", "let", "var", "function", "return", "if", "else", "for", "while", "class", "interface", "type", "import", "export", "from", "default", "async", "await", "new", "this", "try", "catch", "throw", "switch", "case", "break", "continue", "typeof", "instanceof", "extends", "implements", "enum", "namespace"],
    python: ["def", "return", "if", "elif", "else", "for", "while", "class", "import", "from", "as", "try", "except", "raise", "with", "lambda", "and", "or", "not", "in", "is", "None", "True", "False", "pass", "break", "continue"],
    go: ["func", "return", "if", "else", "for", "range", "import", "package", "type", "struct", "interface", "map", "chan", "go", "defer", "select", "case", "default", "var", "const"],
    rust: ["fn", "let", "mut", "return", "if", "else", "for", "while", "loop", "match", "impl", "struct", "enum", "trait", "use", "mod", "pub", "crate", "async", "await", "const", "static", "ref", "move"],
    java: ["public", "private", "protected", "static", "final", "class", "interface", "extends", "implements", "return", "if", "else", "for", "while", "new", "this", "void", "int", "String", "import", "package"],
    c: ["int", "char", "float", "double", "void", "return", "if", "else", "for", "while", "struct", "typedef", "include", "define", "const", "static", "extern", "sizeof", "break", "continue", "switch", "case"]
  }, u = d[a] || d.javascript || [], m = new RegExp(`\\b(${u.join("|")})\\b`, "g"), w = /(".*?"|'.*?'|`[\s\S]*?`)/g, f = /\b(\d+(?:\.\d+)?)\b/g, g = a === "python" ? /(#.*$)/gm : /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm;
  let n = c(r);
  return n = n.replace(g, '<span style="color:var(--syntax-comment)">$1</span>'), n = n.replace(w, '<span style="color:var(--syntax-string)">$1</span>'), n = n.replace(f, '<span style="color:var(--syntax-number)">$1</span>'), n = n.replace(m, '<span style="color:var(--syntax-keyword)">$1</span>'), (a === "html" || a === "markdown") && (n = n.replace(/(&lt;\/?)([\w-]+)/g, '<span style="color:var(--syntax-tag)">$1$2</span>'), n = n.replace(/(\s)([\w-]+)(=)/g, '$1<span style="color:var(--syntax-attribute)">$2</span>$3')), a === "css" && (n = n.replace(/([\w-]+)(\s*:)/g, '<span style="color:var(--syntax-attribute)">$1</span>$2'), n = n.replace(/(:\s*)([^;{}]+)/g, '$1<span style="color:var(--syntax-string)">$2</span>')), n;
}
function Z({
  parentId: r,
  host: a,
  childrenCache: c,
  expanded: d,
  onToggle: u,
  onLoadChildren: m,
  onOpen: w,
  depth: f = 0
}) {
  E(() => {
    c.has(r) || m(r);
  }, [r, c, m]);
  const g = (c.get(r) ?? []).filter(
    (n) => !n.name.startsWith(".")
  );
  return /* @__PURE__ */ s("div", { children: g.map((n) => /* @__PURE__ */ l("div", { children: [
    /* @__PURE__ */ l(
      "div",
      {
        className: "flex items-center gap-1 px-2 py-1 cursor-pointer hover:bg-[var(--bg-hover)] transition-colors",
        style: { paddingLeft: 8 + f * 12 },
        onClick: () => {
          n.isDirectory ? u(n.id) : w(n.id, n.name);
        },
        children: [
          n.isDirectory ? /* @__PURE__ */ l(A, { children: [
            d.has(n.id) ? /* @__PURE__ */ s(xe, { size: 12 }) : /* @__PURE__ */ s(be, { size: 12 }),
            /* @__PURE__ */ s(Fe, { size: 14, className: "text-[var(--accent-warning)]" })
          ] }) : /* @__PURE__ */ l(A, { children: [
            /* @__PURE__ */ s("span", { className: "w-3" }),
            /* @__PURE__ */ s(Ne, { size: 14, className: "text-[var(--text-secondary)]" })
          ] }),
          /* @__PURE__ */ s(
            "span",
            {
              className: "text-xs truncate",
              style: { color: "var(--text-primary)" },
              children: n.name
            }
          )
        ]
      }
    ),
    n.isDirectory && d.has(n.id) && /* @__PURE__ */ s(
      Z,
      {
        parentId: n.id,
        host: a,
        childrenCache: c,
        expanded: d,
        onToggle: u,
        onLoadChildren: m,
        onOpen: w,
        depth: f + 1
      }
    )
  ] }, n.id)) });
}
function Le({ host: r }) {
  const [a, c] = y([]), [d, u] = y(null), [m, w] = y(!0), [f, g] = y(!1), [n, k] = y(""), [L, _] = y(1), [P, G] = y({ line: 1, col: 1 }), [B, R] = y(null), [N, Q] = y(null), S = j(/* @__PURE__ */ new Map()), [Y, ee] = y(/* @__PURE__ */ new Set()), [, te] = y(0), $ = h(() => te((e) => e + 1), []), C = j(null), M = j(null), o = a.find((e) => e.id === d), v = h((e, t = 2e3) => {
    R(e), setTimeout(() => R(null), t);
  }, []), re = h(
    async (e) => {
      try {
        const t = await r.fs.list(e);
        S.current.set(e, t), $();
      } catch (t) {
        v(`Load failed: ${t.message}`, 3e3);
      }
    },
    [r, $, v]
  ), F = h(
    async (e) => {
      try {
        const t = await r.fs.list(e);
        S.current.set(e, t), $();
      } catch {
      }
    },
    [r, $]
  ), ne = h((e) => {
    ee((t) => {
      const i = new Set(t);
      return i.has(e) ? i.delete(e) : i.add(e), i;
    });
  }, []);
  E(() => {
    let e = !1;
    return (async () => {
      try {
        const t = await r.fs.ensureUserFolder("documents");
        if (e) return;
        Q(t);
      } catch (t) {
        if (e) return;
        v(`Folder unavailable: ${t.message}`, 3e3);
      }
    })(), () => {
      e = !0;
    };
  }, [r, v]), E(() => {
    if (!N) return;
    const e = r.fs.watch(
      N,
      (t) => {
        S.current.has(t.parentId) && F(t.parentId);
      },
      { recursive: !0 }
    );
    return () => e();
  }, [r, N, F]);
  const se = h(
    async (e, t) => {
      const i = a.find((p) => p.fileNodeId === e);
      if (i) {
        u(i.id);
        return;
      }
      try {
        const p = await r.fs.read(e), b = typeof p == "string" ? p : new TextDecoder().decode(p), O = {
          id: Date.now().toString() + Math.random().toString(36).slice(2),
          name: t,
          content: b,
          language: He(t),
          isDirty: !1,
          fileNodeId: e
        };
        c((pe) => [...pe, O]), u(O.id), _(b.split(`
`).length);
      } catch (p) {
        v(`Open failed: ${p.message}`, 3e3);
      }
    },
    [r, a, v]
  ), I = h(() => {
    const e = {
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      name: "untitled.txt",
      content: "",
      language: "plaintext",
      isDirty: !1
    };
    c((t) => [...t, e]), u(e.id), _(1);
  }, []), ae = h(
    (e) => {
      const t = a.findIndex((i) => i.id === e);
      if (c((i) => i.filter((p) => p.id !== e)), d === e) {
        const i = a.filter((p) => p.id !== e);
        if (i.length > 0) {
          const p = Math.min(t, i.length - 1);
          u(i[p].id);
        } else
          u(null);
      }
    },
    [a, d]
  ), z = h(async () => {
    if (o)
      try {
        if (o.fileNodeId)
          await r.fs.write(o.fileNodeId, o.content), c(
            (e) => e.map(
              (t) => t.id === o.id ? { ...t, isDirty: !1 } : t
            )
          ), v(`Saved ${o.name}`);
        else {
          const e = await r.fs.ensureUserFolder("documents"), t = await r.fs.createFile(
            e,
            o.name,
            o.content
          );
          c(
            (i) => i.map(
              (p) => p.id === o.id ? { ...p, fileNodeId: t, isDirty: !1 } : p
            )
          ), F(e), v(`Saved to Documents/${o.name}`);
        }
      } catch (e) {
        v(`Save failed: ${e.message}`, 3e3);
      }
  }, [o, r, F, v]), T = h((e, t) => {
    c(
      (p) => p.map(
        (b) => b.id === e ? { ...b, content: t, isDirty: !0 } : b
      )
    );
    const i = t.split(`
`).length;
    _(i);
  }, []), oe = h(
    (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s" && (e.preventDefault(), z()), (e.ctrlKey || e.metaKey) && e.key === "f" && (e.preventDefault(), g((t) => !t)), e.key === "Tab") {
        e.preventDefault();
        const t = C.current;
        if (!t) return;
        const i = t.selectionStart, p = t.selectionEnd, b = t.value;
        t.value = b.substring(0, i) + "  " + b.substring(p), t.selectionStart = t.selectionEnd = i + 2, o && T(o.id, t.value);
      }
    },
    [z, o, T]
  ), K = h(() => {
    const e = C.current;
    if (!e) return;
    const i = e.value.substring(0, e.selectionStart).split(`
`);
    G({
      line: i.length,
      col: i[i.length - 1].length + 1
    });
  }, []), ie = h(() => {
    C.current && M.current && (M.current.scrollTop = C.current.scrollTop);
  }, []), le = D(() => Array.from(
    { length: Math.max(L, 1) },
    (e, t) => t + 1
  ), [L]), ce = D(() => {
    if (!f || !n || !o) return [];
    const e = [];
    let t = o.content.indexOf(n);
    for (; t !== -1; )
      e.push(t), t = o.content.indexOf(n, t + 1);
    return e;
  }, [f, n, o]), de = D(() => o ? Ee(o.content, o.language) : "", [o]);
  return /* @__PURE__ */ l(
    "div",
    {
      className: "h-full flex flex-col",
      style: { background: "var(--bg-window)" },
      children: [
        /* @__PURE__ */ l(
          "div",
          {
            className: "flex items-center gap-1 px-2 shrink-0",
            style: {
              height: 32,
              background: "var(--bg-titlebar)",
              borderBottom: "1px solid var(--border-subtle)",
              color: "var(--text-primary)"
            },
            children: [
              /* @__PURE__ */ l(
                "button",
                {
                  onClick: I,
                  className: "flex items-center gap-1 px-2 py-1 rounded-sm hover:bg-[var(--bg-hover)] transition-colors",
                  title: "New File",
                  children: [
                    /* @__PURE__ */ s(q, { size: 14 }),
                    /* @__PURE__ */ s("span", { className: "text-xs", children: "New" })
                  ]
                }
              ),
              /* @__PURE__ */ l(
                "button",
                {
                  onClick: () => w((e) => !e),
                  className: "flex items-center gap-1 px-2 py-1 rounded-sm hover:bg-[var(--bg-hover)] transition-colors",
                  title: "Toggle Sidebar",
                  children: [
                    /* @__PURE__ */ s(Se, { size: 14 }),
                    /* @__PURE__ */ s("span", { className: "text-xs", children: "Explorer" })
                  ]
                }
              ),
              /* @__PURE__ */ l(
                "button",
                {
                  onClick: () => g((e) => !e),
                  className: "flex items-center gap-1 px-2 py-1 rounded-sm hover:bg-[var(--bg-hover)] transition-colors",
                  title: "Find (Ctrl+F)",
                  children: [
                    /* @__PURE__ */ s(J, { size: 14 }),
                    /* @__PURE__ */ s("span", { className: "text-xs", children: "Find" })
                  ]
                }
              ),
              /* @__PURE__ */ l(
                "button",
                {
                  onClick: () => void z(),
                  className: "flex items-center gap-1 px-2 py-1 rounded-sm hover:bg-[var(--bg-hover)] transition-colors",
                  title: "Save (Ctrl+S)",
                  children: [
                    /* @__PURE__ */ s(ze, { size: 14 }),
                    /* @__PURE__ */ s("span", { className: "text-xs", children: "Save" })
                  ]
                }
              ),
              /* @__PURE__ */ l("div", { className: "ml-auto flex items-center gap-2", children: [
                B && /* @__PURE__ */ s(
                  "span",
                  {
                    style: { fontSize: 11, color: "var(--text-secondary)" },
                    children: B
                  }
                ),
                o && /* @__PURE__ */ s(
                  "span",
                  {
                    className: "text-xs px-2 py-0.5 rounded-sm",
                    style: { background: "var(--bg-hover)" },
                    children: o.language
                  }
                )
              ] })
            ]
          }
        ),
        f && /* @__PURE__ */ l(
          "div",
          {
            className: "flex items-center gap-2 px-3 py-1 shrink-0",
            style: {
              background: "var(--bg-titlebar)",
              borderBottom: "1px solid var(--border-subtle)"
            },
            children: [
              /* @__PURE__ */ s(J, { size: 14, className: "text-[var(--text-secondary)]" }),
              /* @__PURE__ */ s(
                "input",
                {
                  value: n,
                  onChange: (e) => k(e.target.value),
                  placeholder: "Find in file...",
                  className: "flex-1 text-xs px-2 py-1 rounded-sm outline-none",
                  style: {
                    background: "var(--bg-input)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border-default)"
                  },
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  onClick: () => g(!1),
                  className: "text-xs px-2 py-0.5 rounded-sm hover:bg-[var(--bg-hover)]",
                  children: "Esc"
                }
              ),
              n && /* @__PURE__ */ l(
                "span",
                {
                  className: "text-xs",
                  style: { color: "var(--text-secondary)" },
                  children: [
                    ce.length,
                    " matches"
                  ]
                }
              )
            ]
          }
        ),
        a.length > 0 && /* @__PURE__ */ s(
          "div",
          {
            className: "flex items-center gap-0 overflow-x-auto shrink-0",
            style: {
              height: 32,
              background: "var(--bg-titlebar)",
              borderBottom: "1px solid var(--border-subtle)"
            },
            children: a.map((e) => /* @__PURE__ */ l(
              "div",
              {
                className: "flex items-center gap-1 px-3 py-1 cursor-pointer text-xs border-b-2 transition-colors",
                style: {
                  borderColor: e.id === d ? "var(--accent-primary)" : "transparent",
                  background: e.id === d ? "var(--bg-window)" : "transparent",
                  color: "var(--text-primary)"
                },
                onClick: () => u(e.id),
                children: [
                  /* @__PURE__ */ s(V, { size: 12 }),
                  e.isDirty && /* @__PURE__ */ s("span", { className: "w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" }),
                  /* @__PURE__ */ s("span", { className: "truncate max-w-[120px]", children: e.name }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      onClick: (t) => {
                        t.stopPropagation(), ae(e.id);
                      },
                      className: "ml-1 p-0.5 rounded-sm hover:bg-[var(--bg-hover)]",
                      children: /* @__PURE__ */ s(De, { size: 10 })
                    }
                  )
                ]
              },
              e.id
            ))
          }
        ),
        /* @__PURE__ */ l("div", { className: "flex flex-1 overflow-hidden", children: [
          m && /* @__PURE__ */ l(
            "div",
            {
              className: "shrink-0 overflow-y-auto custom-scrollbar",
              style: {
                width: 180,
                background: "var(--bg-window)",
                borderRight: "1px solid var(--border-subtle)"
              },
              children: [
                /* @__PURE__ */ s(
                  "div",
                  {
                    className: "px-2 py-1 text-xs font-semibold",
                    style: { color: "var(--text-secondary)" },
                    children: "EXPLORER"
                  }
                ),
                N && /* @__PURE__ */ s(
                  Z,
                  {
                    parentId: N,
                    host: r,
                    childrenCache: S.current,
                    expanded: Y,
                    onToggle: ne,
                    onLoadChildren: re,
                    onOpen: (e, t) => void se(e, t)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ s(
            "div",
            {
              className: "flex-1 flex flex-col overflow-hidden relative",
              style: { background: "var(--bg-window)" },
              children: o ? /* @__PURE__ */ l(A, { children: [
                /* @__PURE__ */ l("div", { className: "flex-1 flex overflow-hidden relative", children: [
                  /* @__PURE__ */ s(
                    "div",
                    {
                      ref: M,
                      className: "shrink-0 overflow-hidden text-right py-2 select-none",
                      style: {
                        width: 48,
                        background: "var(--bg-window)",
                        color: "var(--text-disabled)",
                        fontSize: 12,
                        fontFamily: "'JetBrains Mono', monospace",
                        lineHeight: "20px"
                      },
                      children: le.map((e) => /* @__PURE__ */ s("div", { className: "pr-3", style: { height: 20 }, children: e }, e))
                    }
                  ),
                  /* @__PURE__ */ l("div", { className: "flex-1 relative overflow-auto", children: [
                    /* @__PURE__ */ s(
                      "div",
                      {
                        className: "absolute inset-0 py-2 px-1 pointer-events-none whitespace-pre",
                        style: {
                          fontSize: 13,
                          fontFamily: "'JetBrains Mono', monospace",
                          lineHeight: "20px",
                          color: "var(--text-primary)"
                        },
                        dangerouslySetInnerHTML: {
                          __html: de + `
`
                        }
                      }
                    ),
                    /* @__PURE__ */ s(
                      "textarea",
                      {
                        ref: C,
                        value: o.content,
                        onChange: (e) => T(o.id, e.target.value),
                        onKeyDown: oe,
                        onClick: K,
                        onKeyUp: K,
                        onScroll: ie,
                        spellCheck: !1,
                        className: "absolute inset-0 w-full h-full py-2 px-1 resize-none outline-none bg-transparent whitespace-pre",
                        style: {
                          fontSize: 13,
                          fontFamily: "'JetBrains Mono', monospace",
                          lineHeight: "20px",
                          color: "transparent",
                          caretColor: "var(--text-primary)"
                        }
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ l(
                  "div",
                  {
                    className: "flex items-center justify-between px-3 py-0.5 shrink-0",
                    style: {
                      background: "var(--bg-titlebar)",
                      borderTop: "1px solid var(--border-subtle)"
                    },
                    children: [
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: "text-xs",
                          style: { color: "var(--text-secondary)" },
                          children: [
                            "Ln ",
                            P.line,
                            ", Col ",
                            P.col
                          ]
                        }
                      ),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: "text-xs",
                          style: { color: "var(--text-secondary)" },
                          children: [
                            o.language,
                            " | UTF-8 | ",
                            o.content.length,
                            " ",
                            "chars"
                          ]
                        }
                      )
                    ]
                  }
                )
              ] }) : /* @__PURE__ */ l("div", { className: "flex-1 flex flex-col items-center justify-center gap-4", children: [
                /* @__PURE__ */ s(
                  V,
                  {
                    size: 48,
                    className: "text-[var(--text-disabled)]"
                  }
                ),
                /* @__PURE__ */ s(
                  "p",
                  {
                    className: "text-sm",
                    style: { color: "var(--text-secondary)" },
                    children: "Open a file from the explorer or create a new file"
                  }
                ),
                /* @__PURE__ */ s("div", { className: "flex gap-2", children: /* @__PURE__ */ l(
                  "button",
                  {
                    onClick: I,
                    className: "flex items-center gap-1 px-3 py-1.5 rounded-sm text-xs",
                    style: {
                      background: "var(--accent-primary)",
                      color: "white"
                    },
                    children: [
                      /* @__PURE__ */ s(q, { size: 14 }),
                      " New File"
                    ]
                  }
                ) })
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function Re(r) {
  return function() {
    return /* @__PURE__ */ s(Le, { host: r.host });
  };
}
export {
  Re as default
};
//# sourceMappingURL=index.js.map
