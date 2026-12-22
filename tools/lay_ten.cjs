// In JSON ten moi boi canh / dao cu co that trong code (kiem_tra.py dung).
const p = require("path"), R = p.join(__dirname, "..", "remotion");
const r = require(p.join(R, "node_modules/esbuild")).buildSync({ stdin: { contents: 'export {SETS} from "./Sets";export {NEW_SETS} from "./SetsNew";export {SETS2,PROPS} from "./Short2";export {SETS3,PROPS3} from "./BoiCanh";', resolveDir: p.join(R, "src"), loader: "ts" }, bundle: true, write: false, platform: "node", format: "cjs", nodePaths: [p.join(R, "node_modules")] });
const m = { exports: {} }; new Function("module", "exports", "require", r.outputFiles[0].text)(m, m.exports, require); const e = m.exports, k = Object.keys;
console.log(JSON.stringify({ cu: [...k(e.SETS), ...k(e.NEW_SETS)], moi: [...k(e.SETS2), ...k(e.SETS3)], dao_cu: [...k(e.PROPS), ...k(e.PROPS3)] }));
