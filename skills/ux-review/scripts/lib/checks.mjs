import { BLAME_WORDS, FORMAL_WORDS, GENERIC_LABELS, INTERNALS, LOREM, MARKETESE, capStyle, readingGrade, sentences, words } from "./text-tools.mjs";

const cut = (text, n = 70) => (text && text.length > n ? `${text.slice(0, n - 1)}…` : text || "");
const ev = (item, detail) => ({ selector: item.selector || item.tag || "", detail });
const result = (items, message, total = items.length) => (total ? { count: total, message, evidence: items.slice(0, 8) } : null);
const visible = (list) => list.filter((i) => i.visible !== false);
const body = (snap) => snap.textBlocks.filter((t) => !t.inInteractive && t.length >= 60);
const controls = (snap) => visible(snap.interactive).filter((i) => !i.disabled);
const isButton = (i) => i.tag === "button" || i.role === "button" || (i.tag === "input" && ["submit", "button"].includes(i.type));
const norm = (s) => (s || "").toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();
const share = (n, d) => (d ? Math.round((n / d) * 100) : 0);

export const CHECKS = [
  {
    id: "html-lang",
    run: (s) => (s.lang ? null : result([{ selector: "html", detail: "no lang attribute" }], "The document does not declare its language.")),
  },
  {
    id: "page-title-unique",
    run: (s, ctx) => {
      const generic = !s.title || /^(untitled|document|home|index|page|react app|vite app|new tab)$/i.test(s.title.trim());
      const twin = ctx.snapshots.find((o) => o !== s && o.viewportLabel === s.viewportLabel && o.title === s.title && o.url.split("#")[0] !== s.url.split("#")[0]);
      if (!generic && !twin) return null;
      return result([{ selector: "title", detail: `"${s.title}"${twin ? ` also used by ${twin.url}` : ""}` }], generic ? "The page title is missing or generic." : "Two different pages share one title.");
    },
  },
  {
    id: "main-landmark-single",
    aliases: ["landmark-roles", "landmarks-present", "landmark-inventory"],
    run: (s) => {
      const mains = visible(s.landmarks).filter((l) => l.kind === "main");
      const navs = visible(s.landmarks).filter((l) => ["nav", "navigation"].includes(l.kind));
      const unnamed = navs.length > 1 ? navs.filter((n) => !n.label) : [];
      const items = [];
      if (mains.length !== 1) items.push({ selector: "main", detail: `${mains.length} visible main landmarks` });
      for (const n of unnamed) items.push({ selector: "nav", detail: "one of several navigation landmarks, with no label" });
      return result(items, "Landmarks are missing, duplicated or unnamed.");
    },
  },
  {
    id: "skip-link-first",
    run: (s) => (s.skipLink || s.interactive.length < 15 ? null : result([{ selector: "body", detail: "first focusable element is not an in-page link" }], "There is no skip link before the page's navigation.")),
  },
  {
    id: "heading-outline",
    aliases: ["page-h1"],
    run: (s) => {
      const items = [];
      const h1 = s.headings.filter((h) => h.level === 1);
      if (h1.length !== 1) items.push({ selector: "h1", detail: `${h1.length} h1 elements` });
      let prev = 0;
      for (const h of s.headings) {
        if (!h.text) items.push({ selector: `h${h.level}`, detail: "empty heading" });
        if (prev && h.level > prev + 1) items.push({ selector: `h${h.level}`, detail: `"${cut(h.text, 40)}" jumps from h${prev} to h${h.level}` });
        prev = h.level;
      }
      return result(items, "The heading outline has gaps, no single h1, or empty headings.");
    },
  },
  {
    id: "heading-style-order",
    run: (s) => {
      const byLevel = new Map();
      for (const h of s.headings) byLevel.set(h.level, Math.max(byLevel.get(h.level) || 0, h.fontSize));
      const levels = [...byLevel.keys()].sort();
      const items = [];
      for (let i = 1; i < levels.length; i++) {
        const [hi, lo] = [levels[i - 1], levels[i]];
        if (byLevel.get(lo) > byLevel.get(hi) + 0.5) items.push({ selector: `h${lo}`, detail: `h${lo} is ${byLevel.get(lo)}px, larger than h${hi} at ${byLevel.get(hi)}px` });
      }
      return result(items, "A lower heading level is drawn larger than a higher one.");
    },
  },
  {
    id: "tabindex-positive",
    run: (s) => (s.positiveTabindex ? result([{ selector: "[tabindex]", detail: `${s.positiveTabindex} element(s) with tabindex above 0` }], "Positive tabindex overrides the natural focus order.") : null),
  },
  {
    id: "accessible-name-present",
    aliases: ["icon-button-no-label", "icon-only-controls", "badge-accessible-name"],
    run: (s) => {
      const fieldIds = new Set(s.fields.map((f) => f.id));
      const items = controls(s).filter((i) => !i.name && !fieldIds.has(i.id)).map((i) => ev(i, i.hasIconOnly ? "icon-only control with no accessible name" : "no accessible name"));
      return result(items, "Interactive elements have no accessible name.");
    },
  },
  {
    id: "icon-only-visible-label",
    aliases: ["icon-only-controls", "icon-button-no-label"],
    run: (s) => {
      const items = controls(s).filter((i) => i.hasIconOnly && i.name).map((i) => ev(i, `icon only, named "${cut(i.name, 40)}" for assistive tech but no visible text`));
      return items.length > 3 ? result(items, "Several controls show only an icon, with no visible label.") : null;
    },
  },
  {
    id: "generic-link-name",
    aliases: ["vague-link-text", "generic-label-stoplist", "duplicate-label-different-target"],
    run: (s) => {
      const links = controls(s).filter((i) => i.tag === "a" || isButton(i));
      const items = links.filter((i) => GENERIC_LABELS.has(norm(i.name))).map((i) => ev(i, `"${i.name}"`));
      const byName = new Map();
      for (const l of links.filter((i) => i.tag === "a" && i.href && i.name)) byName.set(norm(l.name), new Set([...(byName.get(norm(l.name)) || []), l.href.split("#")[0] || l.href]));
      for (const [name, hrefs] of byName) if (hrefs.size > 1 && !GENERIC_LABELS.has(name)) items.push({ selector: "a", detail: `"${cut(name, 40)}" leads to ${hrefs.size} different destinations` });
      for (const l of links.filter((i) => /^https?:\/\/\S+$/.test(i.name))) items.push(ev(l, "raw URL as link text"));
      return result(items, "Link or button labels are generic, or one label leads to different places.");
    },
  },
  {
    id: "native-interactive-element",
    aliases: ["link-button-semantics", "interactive-undistinguished", "dead-controls"],
    run: (s) => {
      const items = [];
      for (const i of controls(s)) {
        if (!i.native && i.tabindex === null) items.push(ev(i, `${i.tag}${i.role ? `[role=${i.role}]` : ""} is clickable but cannot take keyboard focus`));
        else if (!i.native && !i.role) items.push(ev(i, `${i.tag} has a click handler or tabindex but no role`));
        else if (i.tag === "a" && (i.href === "#" || /^javascript:/i.test(i.href || ""))) items.push(ev(i, `link "${cut(i.name, 30)}" has no real destination (href="${cut(i.href, 20)}")`));
      }
      return result(items, "Controls are built from non-interactive elements, or links go nowhere.");
    },
  },
  {
    id: "name-from-title-only",
    run: (s) => result(controls(s).filter((i) => i.nameSource === "title").map((i) => ev(i, `named only by title "${cut(i.name, 40)}"`)), "Controls take their name only from a title attribute."),
  },
  {
    id: "new-tab-warning",
    run: (s) =>
      result(
        controls(s).filter((i) => i.tag === "a" && i.target === "_blank" && !/new (tab|window)|nouvel onglet|external|↗/i.test(i.name)).map((i) => ev(i, `"${cut(i.name, 40)}" opens a new tab without saying so`)),
        "Links open a new tab with no warning.",
      ),
  },
  {
    id: "img-alt",
    run: (s) => {
      const items = [];
      for (const img of visible(s.images).filter((i) => i.tag === "img")) {
        if (!img.hasAlt) items.push(ev(img, img.inLink ? "image inside a link has no alt attribute" : "no alt attribute"));
        else if (/\.(png|jpe?g|gif|svg|webp)$/i.test(img.alt) || /^(image|img|photo|picture|icon|logo)$/i.test(img.alt.trim())) items.push(ev(img, `alt is a file name or a generic word: "${cut(img.alt, 40)}"`));
        else if (/^(image|picture|photo|graphic) of /i.test(img.alt)) items.push(ev(img, `alt starts with a redundant phrase: "${cut(img.alt, 40)}"`));
        else if (img.alt.length > 150) items.push(ev(img, `alt is ${img.alt.length} characters`));
      }
      return result(items, "Images have missing or unhelpful alternative text.");
    },
  },
  {
    id: "img-upscaled",
    aliases: ["broken-assets"],
    run: (s) => {
      const items = [];
      for (const img of visible(s.images).filter((i) => i.tag === "img" && !i.src.startsWith("data:"))) {
        if (!img.natural) items.push(ev(img, `image failed to load: ${cut(img.src, 60)}`));
        else if (img.rect.w > img.natural.w * 1.15 && !/\.svg/i.test(img.src)) items.push(ev(img, `drawn ${Math.round(img.rect.w)}px wide from a ${img.natural.w}px source`));
      }
      return result(items, "Images are broken or stretched beyond their source size.");
    },
  },
  {
    id: "img-dimensions-missing",
    aliases: ["layout-shift"],
    run: (s) => {
      const items = visible(s.images).filter((i) => i.tag === "img" && !i.hasDimensions && i.rect.h > 40).map((i) => ev(i, "no width and height attributes"));
      const shift = s.vitals?.cls > 0.1 ? [{ selector: "document", detail: `cumulative layout shift ${s.vitals.cls} (good is 0.1 or less)` }] : [];
      return shift.length ? result([...shift, ...items], "The page shifts while it loads.") : null;
    },
  },
  {
    id: "table-headers",
    run: (s) => result(s.tables.filter((t) => t.rows > 1 && t.columns > 1 && !t.headerCells && t.role !== "presentation").map((t) => ev(t, `${t.rows}x${t.columns} table with no th cells`)), "Data tables have no header cells."),
  },
  {
    id: "numeric-cell-align",
    run: (s) => result(s.tables.filter((t) => t.rows > 3 && t.numericRightAligned === false).map((t) => ev(t, "numeric cells are not right-aligned")), "Numbers in tables are not aligned for comparison."),
  },
  {
    id: "contrast-text",
    run: (s) => {
      const fails = (t) => t.contrast !== null && t.backgroundCertain && t.contrast < (t.fontSize >= 24 || (t.fontSize >= 18.66 && t.fontWeight >= 700) ? 3 : 4.5);
      const items = [
        ...s.textBlocks.filter(fails).map((t) => ev(t, `${t.contrast}:1 (${t.color} on ${t.background}, ${t.fontSize}px) "${cut(t.text, 30)}"`)),
        ...controls(s).filter((i) => i.name && i.contrast !== null && i.backgroundCertain && i.contrast < 4.5 && i.style.fontSize < 24).map((i) => ev(i, `${i.contrast}:1 on control "${cut(i.name, 30)}"`)),
      ];
      const seen = new Set();
      return result(items.filter((i) => !seen.has(i.selector) && seen.add(i.selector)), "Text falls below the WCAG AA contrast ratio (4.5:1, or 3:1 for large text).");
    },
  },
  {
    id: "text-over-image",
    aliases: ["contrast-text-over-image"],
    run: (s) => {
      const items = s.textBlocks.filter((t) => !t.backgroundCertain && t.length > 3).map((t) => ev(t, `"${cut(t.text, 40)}" sits on an image or gradient; contrast not measured`));
      return result(items, "Text sits on an image or gradient; check its contrast in the screenshot.");
    },
  },
  {
    id: "link-underline",
    aliases: ["link-distinguishable", "link-treatment-consistency"],
    run: (s) => {
      const prose = controls(s).filter((i) => i.tag === "a" && i.inParagraph && !i.landmark?.match(/nav|header|footer|banner|contentinfo/) && i.text);
      const items = prose.filter((i) => !/underline/.test(i.style.textDecoration) && !/solid|dashed|dotted/.test(i.style.border.split(" ")[0] === "none" ? "" : i.style.border) && i.style.fontWeight < 600).map((i) => ev(i, `"${cut(i.name, 40)}" has no underline; colour alone marks it`));
      return result(items, "Links inside text are marked by colour alone.");
    },
  },
  {
    id: "target-size-min",
    aliases: ["hit-area-covers-visual"],
    run: (s, ctx) => {
      const floor = 24;
      const want = ctx.mobile ? 44 : 24;
      const inline = (i) => i.tag === "a" && i.inParagraph;
      const sized = controls(s).filter((i) => !inline(i) && i.rect.w > 0);
      const hard = sized.filter((i) => i.rect.w < floor || i.rect.h < floor);
      const soft = sized.filter((i) => !hard.includes(i) && (i.rect.w < want || i.rect.h < want));
      const items = [...hard.map((i) => ev(i, `${Math.round(i.rect.w)}x${Math.round(i.rect.h)}px, under the 24px minimum: "${cut(i.name, 30)}"`)), ...soft.map((i) => ev(i, `${Math.round(i.rect.w)}x${Math.round(i.rect.h)}px, under 44px on a touch viewport: "${cut(i.name, 30)}"`))];
      return result(items, `Targets are smaller than ${ctx.mobile ? "44px on touch, or the 24px floor" : "the 24px floor"}.`);
    },
  },
  {
    id: "target-spacing",
    aliases: ["target-gap"],
    run: (s) => {
      const small = controls(s).filter((i) => (i.rect.w < 44 || i.rect.h < 44) && !(i.tag === "a" && i.inParagraph));
      const items = [];
      for (let a = 0; a < small.length && items.length < 40; a++)
        for (let b = a + 1; b < small.length; b++) {
          const [p, q] = [small[a].rect, small[b].rect];
          const dx = Math.max(0, Math.max(p.x, q.x) - Math.min(p.x + p.w, q.x + q.w));
          const dy = Math.max(0, Math.max(p.y, q.y) - Math.min(p.y + p.h, q.y + q.h));
          if (dx < 8 && dy < 8 && dx + dy < 8) {
            items.push(ev(small[a], `"${cut(small[a].name, 20)}" and "${cut(small[b].name, 20)}" are ${Math.round(Math.max(dx, dy))}px apart`));
            break;
          }
        }
      return result(items, "Small targets sit less than 8px apart.");
    },
  },
  {
    id: "viewport-zoom",
    run: (s) => (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(s.viewportMeta || "") ? result([{ selector: "meta[name=viewport]", detail: s.viewportMeta }], "The viewport meta tag blocks pinch zoom.") : null),
  },
  {
    id: "no-horizontal-scroll",
    aliases: ["reflow-320", "overflow-clipping"],
    run: (s) => (s.horizontalScroll ? result([{ selector: "html", detail: `content is ${s.document.w}px wide in a ${s.viewport.w}px viewport` }], "The page scrolls horizontally.") : null),
  },
  {
    id: "viewport-meta-missing",
    aliases: ["reflow-320"],
    run: (s, ctx) => (ctx.mobile && !s.viewportMeta ? result([{ selector: "head", detail: "no meta viewport" }], "There is no viewport meta tag, so phones render the desktop layout scaled down.") : null),
  },
  {
    id: "focus-visible-indicator",
    run: (s) => {
      const base = new Map(s.interactive.map((i) => [i.id, i]));
      const items = [];
      for (const f of s.tabWalk || []) {
        const b = base.get(f.id);
        if (!b) continue;
        const changed = f.outlineVisible || f.boxShadow !== b.style.boxShadow || f.border !== b.style.border || f.backgroundColor !== b.style.backgroundColor || f.textDecoration !== b.style.textDecoration;
        if (!changed) items.push(ev(b, `no visible change when focused by keyboard: "${cut(f.text, 30)}"`));
      }
      return result(items, "Keyboard focus is invisible on some controls.");
    },
  },
  {
    id: "keyboard-reachable",
    run: (s, ctx) => {
      const walk = s.tabWalk || [];
      if (!walk.length && controls(s).length) return result([{ selector: "body", detail: "Tab reached nothing" }], "The Tab key reaches no control.");
      if (walk.length >= ctx.tabStops) return null;
      const reached = new Set(walk.map((w) => w.id));
      const radios = (i) => i.tag === "input" && i.type === "radio";
      const items = controls(s).filter((i) => !reached.has(i.id) && i.tabindex !== "-1" && !radios(i) && i.rect.w > 0).map((i) => ev(i, `not reached by Tab: "${cut(i.name || i.text, 30)}"`));
      return result(items, "Some visible controls are never reached by the Tab key.");
    },
  },
  {
    id: "focus-order-matches-visual",
    aliases: ["dom-visual-order-match"],
    run: (s) => {
      const walk = (s.tabWalk || []).filter((w) => w.rect.w > 0);
      const items = [];
      for (let i = 1; i < walk.length; i++) {
        const [a, b] = [walk[i - 1], walk[i]];
        if (b.rect.y + b.rect.h < a.rect.y - 40) items.push({ selector: b.tag, detail: `focus jumps up from "${cut(a.text, 25)}" (y ${a.rect.y}) to "${cut(b.text, 25)}" (y ${b.rect.y})` });
      }
      return items.length > 1 ? result(items, "The Tab order jumps against the visual reading order.") : null;
    },
  },
  {
    id: "dialog-accessible-name",
    aliases: ["generic-dialog-title", "dialog-exit"],
    run: (s) => {
      const open = s.dialogs.filter((d) => d.open);
      const items = [...open.filter((d) => !d.labelled).map((d) => ev(d, "open dialog has no accessible name")), ...open.filter((d) => !d.hasClose).map((d) => ev(d, "open dialog has no button to close it"))];
      return result(items, "Dialogs lack a name or a way out.");
    },
  },
  {
    id: "overlays-on-load",
    aliases: ["unprompted-modal"],
    run: (s) => (s.stepTiming === null && s.dialogs.some((d) => d.open) ? result(s.dialogs.filter((d) => d.open).map((d) => ev(d, "dialog open on arrival, before any user action")), "A dialog is open when the page loads.") : null),
  },
  {
    id: "infinite-animation",
    aliases: ["infinite-attention-animation", "emphasis-count"],
    run: (s) => (s.animations.infinite > 0 ? result([{ selector: "document", detail: `${s.animations.infinite} animation(s) running without end` }], "Animations loop forever; confirm each is a loader and stops.") : null),
  },
  {
    id: "media-autoplay",
    aliases: ["infinite-animation"],
    run: (s) => result(s.media.filter((m) => m.autoplay && (!m.muted || !m.controls)).map((m) => ({ selector: m.tag, detail: `autoplay${m.muted ? "" : ", with sound"}${m.controls ? "" : ", no controls"}` })), "Media plays on its own without controls or with sound."),
  },
  {
    id: "font-size-min",
    run: (s, ctx) => {
      const min = 12;
      const bodyMin = ctx.mobile ? 16 : 14;
      const tiny = s.textBlocks.filter((t) => t.fontSize < min).map((t) => ev(t, `${t.fontSize}px: "${cut(t.text, 30)}"`));
      const small = body(s).filter((t) => t.fontSize < bodyMin && t.fontSize >= min).map((t) => ev(t, `body text at ${t.fontSize}px: "${cut(t.text, 30)}"`));
      return result([...tiny, ...small], `Text is smaller than ${min}px, or body text is under ${bodyMin}px.`);
    },
  },
  {
    id: "line-length",
    run: (s) => result(body(s).filter((t) => t.lines >= 3 && t.charsPerLine > 90).map((t) => ev(t, `${t.charsPerLine} characters per line over ${t.lines} lines`)), "Lines of running text exceed about 90 characters (45 to 75 reads best)."),
  },
  {
    id: "line-height-ratio",
    run: (s) => result(body(s).filter((t) => t.lines >= 2 && t.lineHeightRatio < 1.3 && t.fontSize < 24).map((t) => ev(t, `line height ${t.lineHeightRatio} at ${t.fontSize}px`)), "Body text line height is under 1.3 (1.4 to 1.6 reads best)."),
  },
  {
    id: "centered-multiline",
    run: (s) => result(s.textBlocks.filter((t) => t.textAlign === "center" && t.lines > 3 && t.length > 120).map((t) => ev(t, `${t.lines} centred lines: "${cut(t.text, 30)}"`)), "Long text blocks are centred."),
  },
  {
    id: "justify-without-hyphens",
    run: (s) => result(s.textBlocks.filter((t) => t.textAlign === "justify" && t.lines > 1).map((t) => ev(t, `justified: "${cut(t.text, 30)}"`)), "Text is justified, which opens uneven gaps between words on the web."),
  },
  {
    id: "all-caps-text",
    aliases: ["uppercase-long"],
    run: (s) => {
      const isCaps = (t) => (t.textTransform === "uppercase" || (t.text === t.text.toUpperCase() && /\p{L}{3}/u.test(t.text))) && words(t.text).length > 4;
      return result(s.textBlocks.filter(isCaps).map((t) => ev(t, `${words(t.text).length} words in capitals: "${cut(t.text, 30)}"`)), "Runs of more than four words are set in capitals.");
    },
  },
  {
    id: "font-size-count",
    aliases: ["style-variety-count", "text-style-distribution"],
    run: (s) => {
      const sizes = s.styleStats.fontSizes;
      return sizes.length > 8 ? result([{ selector: "document", detail: sizes.map((f) => `${f.value}px x${f.uses}`).join(", ") }], `${sizes.length} distinct font sizes in one view (a type scale rarely needs more than 6 to 8).`, sizes.length) : null;
    },
  },
  {
    id: "font-family-count",
    run: (s) => {
      const fams = s.styleStats.fontFamilies;
      return fams.length > 2 ? result([{ selector: "document", detail: fams.map((f) => `${f.value} x${f.uses}`).join(", ") }], `${fams.length} font families in one view.`, fams.length) : null;
    },
  },
  {
    id: "font-weight-count",
    aliases: ["font-weight-thin"],
    run: (s) => {
      const items = [];
      const weights = s.styleStats.fontWeights;
      if (weights.length > 3) items.push({ selector: "document", detail: `weights in use: ${weights.map((w) => `${w.value} x${w.uses}`).join(", ")}` });
      for (const t of s.textBlocks.filter((b) => b.fontWeight < 400 && b.fontSize < 20)) items.push(ev(t, `weight ${t.fontWeight} at ${t.fontSize}px`));
      return result(items, "Too many font weights, or thin weights on small text.");
    },
  },
  {
    id: "spacing-scale",
    run: (s) => {
      const values = s.styleStats.spacing.filter((v) => v.value >= 2);
      const total = values.reduce((n, v) => n + v.uses, 0);
      const off = values.filter((v) => v.value % 4 !== 0 && v.value % 1 === 0 ? true : v.value % 1 !== 0);
      const offUses = off.reduce((n, v) => n + v.uses, 0);
      if (values.length <= 12 && share(offUses, total) < 25) return null;
      return result([{ selector: "document", detail: `${values.length} distinct spacing values; ${share(offUses, total)}% of uses off a 4px grid (${off.slice(0, 8).map((v) => `${v.value}px`).join(", ")})` }], "Spacing does not follow a constrained scale.", values.length);
    },
  },
  {
    id: "radius-count",
    aliases: ["style-variants-per-role"],
    run: (s) => (s.styleStats.radii.length > 4 ? result([{ selector: "document", detail: s.styleStats.radii.map((r) => `${r.value}px x${r.uses}`).join(", ") }], `${s.styleStats.radii.length} distinct corner radii.`, s.styleStats.radii.length) : null),
  },
  {
    id: "shadow-scale",
    run: (s) => (s.styleStats.shadows.length > 5 ? result([{ selector: "document", detail: `${s.styleStats.shadows.length} distinct box shadows` }], "More shadows than an elevation scale needs.", s.styleStats.shadows.length) : null),
  },
  {
    id: "color-near-duplicates",
    aliases: ["pure-black"],
    run: (s) => {
      const colors = s.styleStats.textColors.filter((c) => c.value);
      const items = [];
      if (colors.length > 8) items.push({ selector: "document", detail: `${colors.length} text colours: ${colors.slice(0, 12).map((c) => c.value).join(", ")}` });
      const black = colors.find((c) => c.value === "#000000");
      if (black && black.uses > 3) items.push({ selector: "document", detail: `pure black text used ${black.uses} times` });
      return result(items, "Text colours are more numerous than a palette needs, or pure black is used.");
    },
  },
  {
    id: "options-per-level",
    aliases: ["action-group-size", "tab-count-wrap"],
    run: (s) => result(visible(s.landmarks).filter((l) => ["nav", "navigation"].includes(l.kind) && l.linkCount > 9 && l.rect.y < 400).map((l) => ({ selector: "nav", detail: `${l.linkCount} links in ${l.label ? `"${l.label}"` : "a top navigation"}` })), "A navigation level offers more than nine choices."),
  },
  {
    id: "first-viewport-h1-cta",
    aliases: ["first-viewport-cta-count", "cta-above-fold"],
    run: (s) => {
      const fold = s.viewport.h;
      const h1 = s.headings.find((h) => h.level === 1 && h.rect.y < fold);
      const actions = controls(s).filter((i) => i.rect.y + i.rect.h <= fold && i.rect.y >= 0 && (isButton(i) || i.tag === "a") && !i.landmark?.match(/nav|header|banner|footer/));
      const items = [];
      if (!h1) items.push({ selector: "h1", detail: "no h1 inside the first viewport" });
      if (!actions.length) items.push({ selector: "main", detail: "no link or button outside the navigation inside the first viewport" });
      return result(items, "The first viewport lacks a heading or any action.");
    },
  },
  {
    id: "content-paint-timing",
    aliases: ["action-settle-time"],
    run: (s) => {
      const items = [];
      if (s.vitals?.lcp > 2500) items.push({ selector: "document", detail: `largest contentful paint ${s.vitals.lcp} ms (good is 2500 or less)` });
      if (s.vitals?.transferKb > 3000) items.push({ selector: "document", detail: `${s.vitals.transferKb} kB transferred over ${s.vitals.requests} requests` });
      if (s.stepTiming?.ms > 1000) items.push({ selector: "document", detail: `the previous ${s.stepTiming.afterAction} took ${s.stepTiming.ms} ms to settle` });
      return result(items, "The page or the last action is slow. Timings come from an unthrottled local run.");
    },
  },
  {
    id: "broken-assets",
    run: (s, ctx) => {
      const items = [...ctx.viewportRecord.failedRequests.slice(0, 6).map((r) => ({ selector: "network", detail: `${r.status} ${cut(r.url, 80)}` })), ...ctx.viewportRecord.consoleErrors.slice(0, 4).map((e) => ({ selector: "console", detail: cut(e, 100) }))];
      for (const t of s.textBlocks.filter((b) => LOREM.test(b.text))) items.push(ev(t, `placeholder text: "${cut(t.text, 40)}"`));
      return result(items, "Requests failed, the console logged errors, or placeholder text is on screen.");
    },
  },
  {
    id: "disabled-without-reason",
    aliases: ["submit-disabled-initial", "dead-controls"],
    run: (s) => {
      const submits = new Set(s.forms.flatMap((f) => f.submitButtons.filter((b) => b.disabled).map((b) => b.id)));
      const items = visible(s.interactive).filter((i) => i.disabled && (isButton(i) || i.tag === "a")).map((i) => ev(i, submits.has(i.id) ? `submit button "${cut(i.name, 30)}" is disabled` : `"${cut(i.name, 30)}" is disabled`));
      return result(items, "Controls are disabled; check that the reason is stated nearby. A disabled submit button hides what is missing.");
    },
  },
  {
    id: "label-for-every-field",
    aliases: ["label-not-placeholder-only", "accessible-name-present"],
    run: (s) => {
      const items = [];
      for (const f of visible(s.fields)) {
        if (f.labelSource === "none") items.push(ev(f, `${f.type} field "${f.nameAttr || ""}" has no label`));
        else if (f.labelSource === "placeholder") items.push(ev(f, `placeholder "${cut(f.placeholder, 30)}" is the only label`));
        else if (["aria-label", "title"].includes(f.labelSource) && !["search", "checkbox", "radio"].includes(f.type)) items.push(ev(f, `label "${cut(f.label, 30)}" is not visible (${f.labelSource})`));
      }
      return result(items, "Fields have no visible, persistent label.");
    },
  },
  {
    id: "label-position-proximity",
    aliases: ["label-nearest-own-field"],
    run: (s, ctx) => {
      const text = visible(s.fields).filter((f) => !["checkbox", "radio"].includes(f.type) && f.labelPosition);
      const left = text.filter((f) => f.labelPosition === "left");
      const items = ctx.mobile ? left.map((f) => ev(f, `label "${cut(f.label, 30)}" sits to the left on a narrow viewport`)) : [];
      const positions = new Set(text.map((f) => f.labelPosition));
      if (positions.size > 1) items.push({ selector: "form", detail: `labels placed inconsistently: ${[...positions].join(", ")}` });
      return result(items, "Label placement is inconsistent, or left-aligned on a narrow screen.");
    },
  },
  {
    id: "autocomplete-token-present",
    run: (s) => {
      const personal = /e-?mail|courriel|name|nom|prénom|phone|tel|mobile|address|adresse|street|rue|city|ville|zip|postal|postcode|country|pays|password|mot de passe|card|carte|cvc|cvv|organi[sz]ation|company|birth|naissance|username/i;
      const items = visible(s.fields).filter((f) => !f.autocomplete && !["checkbox", "radio", "file", "search", "select"].includes(f.type) && personal.test(`${f.label} ${f.nameAttr} ${f.placeholder}`)).map((f) => ev(f, `"${cut(f.label || f.nameAttr, 30)}" has no autocomplete attribute`));
      return result(items, "Personal-data fields do not declare autocomplete, so browsers cannot fill them.");
    },
  },
  {
    id: "input-type-matches-purpose",
    aliases: ["number-type-misuse"],
    run: (s) => {
      const want = [
        [/e-?mail|courriel/i, ["email"], "email"],
        [/phone|tel\b|téléphone|mobile/i, ["tel"], "tel"],
        [/password|mot de passe|passcode/i, ["password"], "password"],
        [/\burl\b|website|site web/i, ["url"], "url"],
      ];
      const items = [];
      for (const f of visible(s.fields).filter((x) => x.tag === "input")) {
        const hay = `${f.label} ${f.nameAttr} ${f.placeholder}`;
        for (const [re, types, name] of want) if (re.test(hay) && !types.includes(f.type) && f.type === "text" && !f.inputmode) items.push(ev(f, `"${cut(f.label || f.nameAttr, 30)}" is type="text"; type="${name}" gives the right keyboard and behaviour`));
        if (/zip|postal|postcode|card number|numéro de carte|cvc|cvv|code\b|otp/i.test(hay) && f.type === "number") items.push(ev(f, `"${cut(f.label, 30)}" uses type="number" for a code; use text with inputmode="numeric"`));
      }
      return result(items, "Input types do not match the data asked for.");
    },
  },
  {
    id: "required-optional-marking",
        run: (s) => {
      const items = [];
      for (const form of s.forms.filter((f) => f.visible && f.fieldCount >= 3)) {
        const fs = visible(s.fields).filter((f) => f.formIndex === form.index && !["checkbox", "radio"].includes(f.type));
        const required = fs.filter((f) => f.required);
        const marked = fs.filter((f) => f.markedOptional || /\*|required|obligatoire/i.test(f.label));
        if (fs.length && !required.length && !marked.length) items.push({ selector: form.selector, detail: `${fs.length} fields, none marked required or optional in markup or label` });
        else if (required.length && required.length < fs.length && !marked.length) items.push({ selector: form.selector, detail: `${required.length} of ${fs.length} fields are required but no label says which` });
      }
      return result(items, "The form does not show which fields are required and which are optional.");
    },
  },
  {
    id: "form-field-count",
        run: (s) => result(s.forms.filter((f) => f.visible && f.fieldCount > 10).map((f) => ({ selector: f.selector, detail: `${f.fieldCount} fields on one page` })), "A form asks for more than ten things on one page; confirm each is needed now."),
  },
  {
    id: "reset-button-present",
        run: (s) => result(s.forms.filter((f) => f.visible && f.resetButtons > 0).map((f) => ({ selector: f.selector, detail: "form has a reset or clear button" })), "A reset button sits in the form, where a slip erases the user's input."),
  },
  {
    id: "submit-label-generic",
    run: (s) => result(s.forms.flatMap((f) => f.submitButtons.filter((b) => GENERIC_LABELS.has(norm(b.text)) || !b.text).map((b) => ({ selector: f.selector, detail: `submit button reads "${b.text}"` }))), "Submit buttons do not name the action they perform."),
  },
  {
    id: "select-option-count",
    run: (s) => result(visible(s.fields).filter((f) => f.tag === "select" && f.optionCount !== null && f.optionCount <= 4).map((f) => ev(f, `select "${cut(f.label || f.nameAttr, 30)}" has ${f.optionCount} options; radio buttons show them all`)), "Dropdowns hide four or fewer options."),
  },
  {
    id: "input-font-size-min",
    run: (s, ctx) => (ctx.mobile ? result(visible(s.fields).filter((f) => f.fontSize < 16 && !["checkbox", "radio"].includes(f.type)).map((f) => ev(f, `${f.fontSize}px input text makes iOS zoom the page on focus`)), "Input text is under 16px on a phone viewport.") : null),
  },
  {
    id: "field-width-vs-answer",
    aliases: ["max-content-width"],
    run: (s, ctx) => {
      if (ctx.mobile) return null;
      const items = [];
      for (const f of visible(s.fields).filter((x) => x.tag === "input")) {
        const hay = `${f.label} ${f.nameAttr}`;
        if (/zip|postal|postcode|cvc|cvv|\bage\b|year|année/i.test(hay) && f.rect.w > 260) items.push(ev(f, `"${cut(f.label, 30)}" is ${Math.round(f.rect.w)}px wide for a short answer`));
        if (/e-?mail|address|adresse|url|website/i.test(hay) && f.rect.w < 180) items.push(ev(f, `"${cut(f.label, 30)}" is ${Math.round(f.rect.w)}px wide for a long answer`));
      }
      return result(items, "Field widths do not hint at the length of the answer.");
    },
  },
  {
    id: "prechecked-consent",
    run: (s) =>
      result(
        visible(s.fields).filter((f) => f.type === "checkbox" && f.checked && /newsletter|marketing|offers|promo|subscribe|consent|agree|terms|partners|updates|j'accepte|abonn/i.test(`${f.label} ${f.nameAttr}`)).map((f) => ev(f, `"${cut(f.label || f.nameAttr, 40)}" is ticked on arrival`)),
        "Consent or marketing checkboxes are ticked by default.",
      ),
  },
  {
    id: "duplicate-confirm-field",
    run: (s) => {
      const items = [];
      for (const form of s.forms) {
        const fs = visible(s.fields).filter((f) => f.formIndex === form.index);
        for (const type of ["email", "password"]) if (fs.filter((f) => f.type === type).length > 1 && fs.some((f) => /confirm|repeat|again|retype|re-enter|confirmer|répéter/i.test(`${f.label} ${f.nameAttr}`))) items.push({ selector: form.selector, detail: `asks for the ${type} twice` });
      }
      return result(items, "The form asks the user to type the same value twice.");
    },
  },
  {
    id: "placeholder-repeats-label",
    aliases: ["placeholder-carries-rule"],
    run: (s) => {
      const items = [];
      for (const f of visible(s.fields).filter((x) => x.placeholder && x.labelSource !== "placeholder")) {
        if (norm(f.placeholder) === norm(f.label) || /^(enter|type|your|saisissez|entrez|votre)\b/i.test(f.placeholder.trim())) items.push(ev(f, `placeholder "${cut(f.placeholder, 40)}" repeats the label or is filler`));
        else if (/\d|must|at least|characters|format|minimum|maximum|caractères/i.test(f.placeholder) && !f.hint) items.push(ev(f, `placeholder "${cut(f.placeholder, 40)}" holds a rule or format that disappears on typing`));
      }
      return result(items, "Placeholders repeat the label or carry guidance that vanishes when typing starts.");
    },
  },
  {
    id: "form-single-column",
    run: (s, ctx) => {
      if (ctx.mobile) return null;
      const items = [];
      for (const form of s.forms.filter((f) => f.visible && f.fieldCount >= 4)) {
        const fs = visible(s.fields).filter((f) => f.formIndex === form.index && !["checkbox", "radio"].includes(f.type));
        const rows = new Map();
        for (const f of fs) rows.set(Math.round(f.rect.y / 12), (rows.get(Math.round(f.rect.y / 12)) || 0) + 1);
        const multi = [...rows.values()].filter((n) => n > 1).length;
        if (multi > 1) items.push({ selector: form.selector, detail: `${multi} rows hold two or more fields side by side` });
      }
      return result(items, "The form lays fields out in several columns; one column is completed with fewer misses.");
    },
  },
  {
    id: "group-has-legend",
    run: (s) => {
      const groups = new Map();
      for (const f of visible(s.fields).filter((x) => x.type === "radio" && x.nameAttr)) groups.set(f.nameAttr, [...(groups.get(f.nameAttr) || []), f]);
      const items = [...groups.values()].filter((g) => g.length > 1 && !g[0].fieldsetLegend).map((g) => ev(g[0], `radio group "${g[0].nameAttr}" has no fieldset and legend`));
      return result(items, "Radio groups lack a fieldset with a legend that asks the question.");
    },
  },
  {
    id: "button-word-count",
    aliases: ["recurring-ui-word-count"],
    run: (s) => result(controls(s).filter((i) => isButton(i) && words(i.name).length > 4).map((i) => ev(i, `${words(i.name).length} words: "${cut(i.name, 50)}"`)), "Button labels run past four words."),
  },
  {
    id: "exclamation-count",
    aliases: ["playful-in-serious"],
    run: (s) => {
      const items = s.textBlocks.filter((t) => /!/.test(t.text)).map((t) => ev(t, `"${cut(t.text, 50)}"`));
      return items.length > 1 || s.textBlocks.some((t) => /!!/.test(t.text)) ? result(items, "Exclamation marks appear more than once in the view.") : null;
    },
  },
  {
    id: "leaked-internals",
    aliases: ["dynamic-text-defects"],
    run: (s) => {
      const items = [];
      for (const t of s.textBlocks.filter((b) => !/^(code|pre|kbd|samp)$/.test(b.tag))) for (const [re, what] of INTERNALS) if (re.test(t.text)) items.push(ev(t, `${what}: "${cut(t.text, 50)}"`));
      return result(items, "Internal identifiers, raw codes or unfilled placeholders show in the interface.");
    },
  },
  {
    id: "blame-words",
    aliases: ["generic-error-text"],
    run: (s) => result(s.textBlocks.filter((t) => t.length < 200 && BLAME_WORDS.test(t.text)).map((t) => ev(t, `"${cut(t.text, 60)}"`)), "Messages use blaming or alarming words such as invalid, illegal, failed."),
  },
  {
    id: "formal-word-list",
    aliases: ["marketese-terms", "filler-openers"],
    run: (s) => {
      const items = [];
      for (const t of s.textBlocks) {
        const formal = FORMAL_WORDS.exec(t.text);
        const hype = MARKETESE.exec(t.text);
        if (formal) items.push(ev(t, `formal or machine phrase "${formal[0]}" in "${cut(t.text, 40)}"`));
        if (hype) items.push(ev(t, `promotional term "${hype[0]}" in "${cut(t.text, 40)}"`));
      }
      return result(items, "Copy uses formal, machine-like or promotional wording.");
    },
  },
  {
    id: "sentence-length",
    aliases: ["reading-grade", "paragraph-length"],
    run: (s) => {
      const items = [];
      for (const t of body(s)) {
        const long = sentences(t.text).find((x) => words(x).length > 30);
        const grade = readingGrade(t.text);
        if (long) items.push(ev(t, `${words(long).length}-word sentence: "${cut(long, 50)}"`));
        else if (grade !== null && grade > 10) items.push(ev(t, `reading grade ${grade}: "${cut(t.text, 50)}"`));
        else if (t.lines > 6) items.push(ev(t, `paragraph of ${t.lines} lines: "${cut(t.text, 40)}"`));
      }
      return result(items, "Text is hard to scan: long sentences, a high reading grade or long paragraphs. Grades are computed for English only.");
    },
  },
  {
    id: "word-count-per-block",
    aliases: ["heading-density", "hero-word-count"],
    run: (s) => {
      const items = [];
      if (s.counts.words > 1500 && s.headings.length < s.counts.words / 400) items.push({ selector: "document", detail: `${s.counts.words} words under ${s.headings.length} headings` });
      return result(items, "Long text runs with few headings to scan by.");
    },
  },
  {
    id: "capitalisation-style",
    run: (s) => {
      const tally = (items) => {
        const m = { title: [], sentence: [] };
        for (const i of items) {
          const style = capStyle(i.name || i.text);
          if (m[style]) m[style].push(i);
        }
        return m;
      };
      const items = [];
      for (const [kind, list] of [["buttons", controls(s).filter(isButton)], ["headings", s.headings]]) {
        const t = tally(list);
        const [minor, major] = [t.title, t.sentence].sort((a, b) => a.length - b.length);
        if (minor.length && major.length >= 2) items.push({ selector: kind, detail: `${t.sentence.length} in sentence case, ${t.title.length} in title case (e.g. "${cut(minor[0].name || minor[0].text, 30)}")` });
      }
      return result(items, "Capitalisation style is mixed within one kind of element.");
    },
  },
  {
    id: "duplicate-sentences",
    aliases: ["text-restates-neighbour"],
    run: (s) => {
      const seen = new Map();
      for (const t of s.textBlocks.filter((b) => b.length > 40 && !b.inInteractive)) seen.set(norm(t.text), [...(seen.get(norm(t.text)) || []), t]);
      return result([...seen.values()].filter((g) => g.length > 1).map((g) => ev(g[0], `shown ${g.length} times: "${cut(g[0].text, 50)}"`)), "The same text is repeated in one view.");
    },
  },
  {
    id: "iframe-title",
    aliases: ["accessible-name-present"],
    run: (s) => result(s.iframes.filter((f) => !f.title).map((f) => ({ selector: "iframe", detail: `no title: ${cut(f.src, 60)}` })), "Frames have no title."),
  },
];
