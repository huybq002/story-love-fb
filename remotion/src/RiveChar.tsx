import React from "react";
import { RemotionRiveCanvas } from "@remotion/rive";
import { staticFile } from "remotion";

/**
 * Cho nhan vat Rive: dat file .riv (ve trong Rive editor) vao public/. @remotion/rive chi phat animation tuyen tinh
 * (prop `animation`) dong bo voi thoi gian Remotion, khong ho tro dieu khien state machine bang input.
 * Quy uoc: moi nhan vat 1 artboard, cac animation "mouth_closed|mouth_mid|mouth_open", "eyes_blink", "idle".
 * Chua dung o Video.tsx vi chua co file .riv; thay <Char/> bang <RiveChar/> khi da co.
 */
export const RiveChar: React.FC<{ file: string; x: number; y: number; size: number; animation?: string }> = ({ file, x, y, size, animation = "idle" }) => (
  <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size }}>
    <RemotionRiveCanvas src={staticFile(file)} animation={animation} />
  </div>
);
