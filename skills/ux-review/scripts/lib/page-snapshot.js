export function pageSnapshot() {
  const MAX = { interactive: 400, text: 600, images: 200, links: 400 };
  const round = (n) => Math.round(n * 100) / 100;
  const rectOf = (el) => {
    const r = el.getBoundingClientRect();
    return { x: round(r.x + scrollX), y: round(r.y + scrollY), w: round(r.width), h: round(r.height) };
  };
  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const s = getComputedStyle(el);
    if (s.visibility === "hidden" || s.display === "none" || Number(s.opacity) === 0) return false;
    for (let p = el.parentElement; p; p = p.parentElement) {
      const ps = getComputedStyle(p);
      if (ps.display === "none" || ps.visibility === "hidden" || Number(ps.opacity) === 0) return false;
      if (p.getAttribute("aria-hidden") === "true") return false;
    }
    return true;
  };
  const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
  const selectorOf = (el) => {
    if (el.id) return `#${CSS.escape(el.id)}`;
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && parts.length < 5; n = n.parentElement) {
      if (n.id) {
        parts.unshift(`#${CSS.escape(n.id)}`);
        break;
      }
      const same = n.parentElement ? [...n.parentElement.children].filter((c) => c.tagName === n.tagName) : [];
      const nth = same.length > 1 ? `:nth-of-type(${same.indexOf(n) + 1})` : "";
      parts.unshift(n.tagName.toLowerCase() + nth);
    }
    return parts.join(" > ");
  };
  const parseColor = (c) => {
    const m = /rgba?\(([^)]+)\)/.exec(c || "");
    if (!m) return null;
    const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const blend = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a),
    a: 1,
  });
  const backgroundOf = (el) => {
    const layers = [];
    let certain = true;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage && s.backgroundImage !== "none") certain = false;
      const c = parseColor(s.backgroundColor);
      if (c && c.a > 0) {
        layers.push(c);
        if (c.a === 1) break;
      }
    }
    let base = { r: 255, g: 255, b: 255, a: 1 };
    for (const layer of layers.reverse()) base = blend(layer, base);
    return { color: base, certain };
  };
  const luminance = ({ r, g, b }) => {
    const f = (v) => {
      const x = v / 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return round((hi + 0.05) / (lo + 0.05));
  };
  const hex = ({ r, g, b }) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const textById = (ids) =>
    clean(
      (ids || "")
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent || "")
        .join(" "),
    );
  const accessibleName = (el) => {
    const labelledby = el.getAttribute("aria-labelledby");
    if (labelledby && textById(labelledby)) return { name: textById(labelledby), source: "aria-labelledby" };
    const aria = clean(el.getAttribute("aria-label"));
    if (aria) return { name: aria, source: "aria-label" };
    if (el.matches("input, select, textarea")) {
      if (el.labels && el.labels.length) {
        const wrapped = el.labels[0].contains(el);
        return { name: clean(el.labels[0].textContent), source: wrapped ? "label-wrap" : "label-for" };
      }
      if (el.matches("input[type=submit], input[type=button], input[type=reset]") && el.value)
        return { name: clean(el.value), source: "value" };
      if (el.title) return { name: clean(el.title), source: "title" };
      if (el.placeholder) return { name: clean(el.placeholder), source: "placeholder" };
      return { name: "", source: "none" };
    }
    const text = clean(el.textContent);
    if (text) return { name: text, source: "content" };
    const img = el.querySelector("img[alt]");
    if (img && clean(img.alt)) return { name: clean(img.alt), source: "img-alt" };
    const svgTitle = el.querySelector("svg title");
    if (svgTitle && clean(svgTitle.textContent)) return { name: clean(svgTitle.textContent), source: "svg-title" };
    if (el.title) return { name: clean(el.title), source: "title" };
    return { name: "", source: "none" };
  };
  const landmarkOf = (el) => {
    const hit = el.closest("nav, main, header, footer, aside, form, dialog, [role=navigation], [role=main], [role=banner], [role=contentinfo], [role=dialog], [role=search]");
    return hit ? hit.getAttribute("role") || hit.tagName.toLowerCase() : null;
  };
  const styleBits = (el) => {
    const s = getComputedStyle(el);
    return {
      color: s.color,
      backgroundColor: s.backgroundColor,
      fontSize: parseFloat(s.fontSize),
      fontWeight: Number(s.fontWeight) || 400,
      fontFamily: s.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
      lineHeight: s.lineHeight === "normal" ? null : parseFloat(s.lineHeight),
      textDecoration: s.textDecorationLine,
      textTransform: s.textTransform,
      textAlign: s.textAlign,
      letterSpacing: s.letterSpacing,
      cursor: s.cursor,
      outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`,
      boxShadow: s.boxShadow,
      border: `${s.borderTopStyle} ${s.borderTopWidth} ${s.borderTopColor}`,
      borderRadius: s.borderTopLeftRadius,
      padding: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
    };
  };

  const interactiveSelector =
    "a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=tab], [role=checkbox], [role=radio], [role=switch], [role=menuitem], [role=option], [role=combobox], [tabindex]:not([tabindex='-1']), [onclick], [contenteditable=true]";
  const interactive = [];
  let uid = 0;
  for (const el of document.querySelectorAll(interactiveSelector)) {
    if (interactive.length >= MAX.interactive) break;
    const visible = isVisible(el);
    const id = `u${uid++}`;
    el.setAttribute("data-uxr-id", id);
    const tag = el.tagName.toLowerCase();
    const native = ["a", "button", "input", "select", "textarea", "summary"].includes(tag);
    const { name, source } = accessibleName(el);
    const bg = visible ? backgroundOf(el) : null;
    const st = styleBits(el);
    const fg = parseColor(st.color);
    interactive.push({
      id,
      selector: selectorOf(el),
      tag,
      type: el.getAttribute("type"),
      role: el.getAttribute("role"),
      native,
      name: name.slice(0, 160),
      nameSource: source,
      text: clean(el.textContent).slice(0, 160),
      href: tag === "a" ? el.getAttribute("href") : null,
      target: el.getAttribute("target"),
      visible,
      disabled: el.disabled === true || el.getAttribute("aria-disabled") === "true",
      tabindex: el.getAttribute("tabindex"),
      ariaExpanded: el.getAttribute("aria-expanded"),
      ariaPressed: el.getAttribute("aria-pressed"),
      ariaCurrent: el.getAttribute("aria-current"),
      hasIconOnly: !clean(el.textContent) && !!el.querySelector("svg, img, i"),
      landmark: landmarkOf(el),
      inParagraph: !!el.closest("p, li, td, dd"),
      rect: rectOf(el),
      style: st,
      contrast: visible && fg && bg ? contrast(blend(fg, bg.color), bg.color) : null,
      backgroundCertain: bg ? bg.certain : null,
      effectiveBackground: bg ? hex(bg.color) : null,
    });
  }

  const fields = [];
  for (const el of document.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), select, textarea")) {
    const { name, source } = accessibleName(el);
    const describedby = textById(el.getAttribute("aria-describedby"));
    const group = el.closest("fieldset");
    const label = el.labels && el.labels[0];
    const labelRect = label ? rectOf(label) : null;
    const r = rectOf(el);
    fields.push({
      id: el.getAttribute("data-uxr-id"),
      selector: selectorOf(el),
      tag: el.tagName.toLowerCase(),
      type: el.getAttribute("type") || (el.tagName === "INPUT" ? "text" : el.tagName.toLowerCase()),
      nameAttr: el.getAttribute("name"),
      label: name.slice(0, 160),
      labelSource: source,
      labelPosition: labelRect ? (labelRect.y + labelRect.h <= r.y + 2 ? "above" : labelRect.x + labelRect.w <= r.x + 2 ? "left" : labelRect.x >= r.x + r.w - 2 ? "right" : "other") : null,
      placeholder: el.getAttribute("placeholder"),
      autocomplete: el.getAttribute("autocomplete"),
      inputmode: el.getAttribute("inputmode"),
      required: el.required === true || el.getAttribute("aria-required") === "true",
      markedOptional: /optional|facultatif/i.test(name),
      disabled: el.disabled === true,
      checked: el.checked === true,
      readOnly: el.readOnly === true,
      maxlength: el.getAttribute("maxlength"),
      pattern: el.getAttribute("pattern"),
      hint: describedby.slice(0, 200),
      ariaInvalid: el.getAttribute("aria-invalid"),
      fieldsetLegend: group ? clean(group.querySelector("legend")?.textContent) : null,
      optionCount: el.tagName === "SELECT" ? el.options.length : null,
      formIndex: el.form ? [...document.forms].indexOf(el.form) : null,
      visible: isVisible(el),
      rect: r,
      fontSize: parseFloat(getComputedStyle(el).fontSize),
    });
  }

  const forms = [...document.forms].map((f, i) => ({
    index: i,
    selector: selectorOf(f),
    action: f.getAttribute("action"),
    method: f.getAttribute("method"),
    novalidate: f.noValidate,
    autocomplete: f.getAttribute("autocomplete"),
    fieldCount: f.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea").length,
    submitButtons: [...f.querySelectorAll("button:not([type=button]):not([type=reset]), input[type=submit]")].map((b) => ({
      id: b.getAttribute("data-uxr-id"),
      text: clean(b.textContent || b.value),
      disabled: b.disabled === true,
    })),
    resetButtons: f.querySelectorAll("button[type=reset], input[type=reset]").length,
    visible: isVisible(f),
  }));

  const headings = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6, [role=heading]")].filter(isVisible).map((h) => ({
    level: Number(h.getAttribute("aria-level")) || Number(h.tagName[1]) || 2,
    text: clean(h.textContent).slice(0, 160),
    rect: rectOf(h),
    fontSize: parseFloat(getComputedStyle(h).fontSize),
    fontWeight: Number(getComputedStyle(h).fontWeight),
  }));

  const landmarkEls = [...document.querySelectorAll("main, nav, header, footer, aside, [role=main], [role=navigation], [role=banner], [role=contentinfo], [role=complementary], [role=search], search")];
  const landmarks = landmarkEls.map((l) => ({
    kind: l.getAttribute("role") || l.tagName.toLowerCase(),
    label: clean(l.getAttribute("aria-label")) || textById(l.getAttribute("aria-labelledby")),
    visible: isVisible(l),
    rect: rectOf(l),
    linkCount: l.querySelectorAll("a[href]").length,
  }));

  const textBlocks = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode() && textBlocks.length < MAX.text) {
    const node = walker.currentNode;
    const text = clean(node.nodeValue);
    if (text.length < 2) continue;
    const el = node.parentElement;
    if (!el || seen.has(el) || el.closest("script, style, noscript, template, svg")) continue;
    if (!isVisible(el)) continue;
    seen.add(el);
    const s = getComputedStyle(el);
    const fg = parseColor(s.color);
    const bg = backgroundOf(el);
    const r = rectOf(el);
    const fontSize = parseFloat(s.fontSize);
    const lineHeight = s.lineHeight === "normal" ? fontSize * 1.2 : parseFloat(s.lineHeight);
    const range = document.createRange();
    range.selectNodeContents(el);
    const lineTops = new Set([...range.getClientRects()].map((x) => Math.round(x.top)));
    const nested = el.querySelector("div, p, form, ul, ol, table, section, article, button, input, select, textarea, h1, h2, h3, h4, h5, h6, li, label");
    const full = nested ? clean([...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join(" ")) : clean(el.textContent);
    textBlocks.push({
      selector: selectorOf(el),
      tag: el.tagName.toLowerCase(),
      text: full.slice(0, 300),
      length: full.length,
      lines: lineTops.size,
      charsPerLine: lineTops.size ? Math.round(full.length / lineTops.size) : full.length,
      fontSize,
      fontWeight: Number(s.fontWeight) || 400,
      fontFamily: s.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
      lineHeightRatio: round(lineHeight / fontSize),
      textAlign: s.textAlign,
      textTransform: s.textTransform,
      fontStyle: s.fontStyle,
      color: fg ? hex(blend(fg, bg.color)) : null,
      background: hex(bg.color),
      backgroundCertain: bg.certain,
      contrast: fg ? contrast(blend(fg, bg.color), bg.color) : null,
      inInteractive: !!el.closest("a, button, [role=button], label, summary"),
      landmark: landmarkOf(el),
      rect: r,
    });
  }

  const images = [...document.querySelectorAll("img, [role=img], svg:not([aria-hidden=true])")].slice(0, MAX.images).map((img) => ({
    selector: selectorOf(img),
    tag: img.tagName.toLowerCase(),
    alt: img.getAttribute("alt"),
    hasAlt: img.hasAttribute("alt"),
    ariaLabel: img.getAttribute("aria-label"),
    ariaHidden: img.getAttribute("aria-hidden"),
    hasTitle: img.tagName.toLowerCase() === "svg" ? !!img.querySelector("title") : !!img.getAttribute("title"),
    src: (img.currentSrc || img.getAttribute("src") || "").slice(0, 200),
    inLink: !!img.closest("a, button"),
    loading: img.getAttribute("loading"),
    hasDimensions: img.hasAttribute("width") && img.hasAttribute("height"),
    natural: img.naturalWidth ? { w: img.naturalWidth, h: img.naturalHeight } : null,
    visible: isVisible(img),
    rect: rectOf(img),
  }));

  const tables = [...document.querySelectorAll("table")].filter(isVisible).map((t) => ({
    selector: selectorOf(t),
    caption: clean(t.querySelector("caption")?.textContent),
    headerCells: t.querySelectorAll("th").length,
    scopedHeaders: t.querySelectorAll("th[scope]").length,
    rows: t.rows.length,
    columns: t.rows[0] ? t.rows[0].cells.length : 0,
    role: t.getAttribute("role"),
    numericRightAligned: [...t.querySelectorAll("td")].filter((td) => /^[\s$€£]?-?[\d.,\s]+%?$/.test(td.textContent.trim()) && td.textContent.trim()).every((td) => ["right", "end"].includes(getComputedStyle(td).textAlign)),
    rect: rectOf(t),
  }));

  const count = (map, key) => map.set(key, (map.get(key) || 0) + 1);
  const spacing = new Map();
  const radii = new Map();
  const shadows = new Map();
  let sampled = 0;
  for (const el of document.body.querySelectorAll("*")) {
    if (sampled > 3000) break;
    if (!isVisible(el)) continue;
    sampled++;
    const s = getComputedStyle(el);
    for (const prop of ["marginTop", "marginBottom", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "rowGap", "columnGap"]) {
      const v = parseFloat(s[prop]);
      if (v > 0) count(spacing, round(v));
    }
    const rad = parseFloat(s.borderTopLeftRadius);
    if (rad > 0 && rad < 500) count(radii, round(rad));
    if (s.boxShadow && s.boxShadow !== "none") count(shadows, s.boxShadow);
  }
  const tally = (items) => {
    const m = new Map();
    for (const i of items) count(m, i);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([value, uses]) => ({ value, uses }));
  };
  const top = (m, n = 40) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, uses]) => ({ value, uses }));

  const idCounts = new Map();
  for (const el of document.querySelectorAll("[id]")) count(idCounts, el.id);
  const first = document.querySelector(interactiveSelector);
  const viewportMeta = document.querySelector("meta[name=viewport]")?.getAttribute("content") || null;
  const animated = [...document.getAnimations()].filter((a) => a.playState === "running");

  return {
    url: location.href,
    title: document.title,
    lang: document.documentElement.getAttribute("lang"),
    dir: document.documentElement.getAttribute("dir"),
    viewport: { w: innerWidth, h: innerHeight },
    document: { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight },
    horizontalScroll: document.documentElement.scrollWidth > innerWidth + 1,
    viewportMeta,
    metaDescription: document.querySelector("meta[name=description]")?.getAttribute("content") || null,
    skipLink: first && first.tagName === "A" && (first.getAttribute("href") || "").startsWith("#") ? { text: clean(first.textContent), href: first.getAttribute("href") } : null,
    interactive,
    fields,
    forms,
    headings,
    landmarks,
    textBlocks,
    images,
    tables,
    dialogs: [...document.querySelectorAll("dialog, [role=dialog], [role=alertdialog]")].map((d) => ({
      selector: selectorOf(d),
      open: isVisible(d),
      modal: d.getAttribute("aria-modal"),
      labelled: !!(d.getAttribute("aria-label") || d.getAttribute("aria-labelledby")),
      hasClose: !!d.querySelector("button, [role=button]"),
      rect: rectOf(d),
    })),
    liveRegions: [...document.querySelectorAll("[aria-live], [role=status], [role=alert], output")].map((l) => ({
      selector: selectorOf(l),
      live: l.getAttribute("aria-live") || l.getAttribute("role") || "output",
      text: clean(l.textContent).slice(0, 160),
    })),
    iframes: [...document.querySelectorAll("iframe")].map((f) => ({ title: f.getAttribute("title"), src: (f.getAttribute("src") || "").slice(0, 160) })),
    media: [...document.querySelectorAll("video, audio")].map((m) => ({ tag: m.tagName.toLowerCase(), autoplay: m.autoplay, muted: m.muted, controls: m.controls, loop: m.loop })),
    animations: { running: animated.length, infinite: animated.filter((a) => a.effect?.getTiming().iterations === Infinity).length },
    duplicateIds: [...idCounts.entries()].filter(([, n]) => n > 1).map(([id]) => id).slice(0, 30),
    positiveTabindex: document.querySelectorAll("[tabindex]:not([tabindex='0']):not([tabindex='-1'])").length,
    styleStats: {
      fontSizes: tally(textBlocks.map((t) => t.fontSize)),
      fontFamilies: tally(textBlocks.map((t) => t.fontFamily)),
      fontWeights: tally(textBlocks.map((t) => t.fontWeight)),
      textColors: tally(textBlocks.map((t) => t.color)),
      backgrounds: tally(textBlocks.map((t) => t.background)),
      spacing: top(spacing),
      radii: top(radii, 15),
      shadows: top(shadows, 15),
    },
    counts: {
      elements: document.querySelectorAll("*").length,
      words: clean(document.body.innerText).split(" ").length,
      links: document.querySelectorAll("a[href]").length,
      buttons: document.querySelectorAll("button, [role=button], input[type=submit]").length,
    },
  };
}

export function focusProbe() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const s = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return {
    id: el.getAttribute("data-uxr-id"),
    tag: el.tagName.toLowerCase(),
    text: (el.textContent || el.getAttribute("aria-label") || el.value || "").replace(/\s+/g, " ").trim().slice(0, 80),
    rect: { x: Math.round(r.x + scrollX), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) },
    inViewport: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth,
    outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`,
    outlineVisible: s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0,
    boxShadow: s.boxShadow,
    border: `${s.borderTopStyle} ${s.borderTopWidth} ${s.borderTopColor}`,
    backgroundColor: s.backgroundColor,
    color: s.color,
    textDecoration: s.textDecorationLine,
  };
}
