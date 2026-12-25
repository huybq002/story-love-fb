// "Rig" kieu Rive: cac input so lien tuc (0..1). Khi tao file .riv, dat state machine cung ten input -> thay the 1-1.
import type { Eyes, Brow } from "./Char";

export type Pose = { lid: number; wide: number; happy: number; cry: number; angry: number; worry: number; up: number; lookX: number; lookY: number };

export const poseOf = (eyes: Eyes = "open", brow: Brow = "none", look: [number, number] = [0, 0]): Pose => ({
  lid: eyes === "half" || eyes === "down" ? 0.5 : 0,
  wide: eyes === "wide" ? 1 : 0,
  happy: eyes === "happy" ? 1 : 0,
  cry: eyes === "cry" || eyes === "sleep" ? 1 : 0,
  angry: eyes === "angry" || brow === "angry" ? 1 : 0,
  worry: brow === "worry" ? 1 : 0,
  up: brow === "up" ? 1 : 0,
  lookX: look[0],
  lookY: eyes === "down" ? 30 : look[1],
});

// Loc thong thap khong trang thai: trung binh co trong so cua pose o cac khung truoc -> chuyen bieu cam mem, khong "nhay".
export const smoothPose = (fn: (t: number) => Pose, t: number, fps: number, n = 8, decay = 0.7): Pose => {
  let sum = 0;
  const acc: Pose = { lid: 0, wide: 0, happy: 0, cry: 0, angry: 0, worry: 0, up: 0, lookX: 0, lookY: 0 };
  for (let k = 0; k < n; k++) {
    const w = Math.pow(decay, k); sum += w;
    const p = fn(Math.max(0, t - k / fps));
    (Object.keys(acc) as (keyof Pose)[]).forEach((key) => { acc[key] += p[key] * w; });
  }
  (Object.keys(acc) as (keyof Pose)[]).forEach((key) => { acc[key] /= sum; });
  return acc;
};
