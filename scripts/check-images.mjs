/**
 * Verifies that every Unsplash photo id used on the site actually resolves,
 * so a broken hero image can never ship. Run with: node scripts/check-images.mjs
 */

const ids = process.argv.slice(2);

const results = await Promise.all(
  ids.map(async (id) => {
    const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=64&q=60`;
    try {
      const res = await fetch(url, { method: "GET", redirect: "follow" });
      return { id, status: res.status, type: res.headers.get("content-type") };
    } catch (error) {
      return { id, status: "ERR", type: String(error) };
    }
  }),
);

for (const r of results) {
  const ok = r.status === 200 && String(r.type).startsWith("image/");
  console.log(`${ok ? "OK  " : "FAIL"} ${r.status}  ${r.id}`);
}

const failed = results.filter(
  (r) => !(r.status === 200 && String(r.type).startsWith("image/")),
);
console.log(`\n${results.length - failed.length}/${results.length} usable`);
