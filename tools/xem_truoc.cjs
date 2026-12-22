// node tools/xem_truoc.cjs <bundle> <viec.json>  -> chup cac khung hinh. viec.json: [{tl, frame, out, scale}]
const p = require("path"), fs = require("fs"), R = p.join(__dirname, "..", "remotion");
const { selectComposition, renderStill, openBrowser } = require(p.join(R, "node_modules/@remotion/renderer"));
(async () => {
  const [, , b, f] = process.argv, viec = JSON.parse(fs.readFileSync(f)), br = await openBrowser("chrome"), nho = new Map();
  const comp = async (tl) => { if (!nho.has(tl)) nho.set(tl, (async () => { const inputProps = { tl: JSON.parse(fs.readFileSync(tl)) }; return { inputProps, composition: await selectComposition({ serveUrl: b, id: inputProps.tl.id.startsWith("film") ? "NhapPhim" : "Nhap", inputProps, puppeteerInstance: br }) }; })()); return nho.get(tl); };
  const chay = async () => { while (viec.length) { const v = viec.shift(), c = await comp(v.tl); await renderStill({ serveUrl: b, ...c, frame: Math.min(v.frame, c.composition.durationInFrames - 1), output: v.out, scale: v.scale || 0.3, puppeteerInstance: br }); } };
  await Promise.all([chay(), chay(), chay()]); await br.close({ silent: true });
})().catch((e) => { console.error(e); process.exit(1); });
