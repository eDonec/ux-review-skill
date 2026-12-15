export function parseArgs(argv, spec) {
  const out = { _: [] };
  for (const [key, def] of Object.entries(spec)) out[key] = def.default;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith("--")) {
      out._.push(arg);
      continue;
    }
    const key = arg.slice(2);
    const def = spec[key];
    if (!def) throw new Error(`Unknown option --${key}`);
    if (def.type === "boolean") out[key] = true;
    else if (def.type === "list") out[key] = [...(out[key] || []), argv[++i]];
    else out[key] = argv[++i];
  }
  return out;
}

export function usage(name, summary, spec) {
  const lines = [`Usage: node ${name} ${summary}`, "", "Options:"];
  for (const [key, def] of Object.entries(spec)) {
    const dflt = def.default !== undefined && def.default !== false ? ` (default ${JSON.stringify(def.default)})` : "";
    lines.push(`  --${key.padEnd(16)} ${def.help}${dflt}`);
  }
  return lines.join("\n");
}
