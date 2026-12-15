# story-love-fb

Video hoạt hình ngắn 9:16 (cặp rái cá Bo và Mít) cho Facebook Reels. Giọng edge-tts, dựng bằng Remotion.

- `KICH-BAN.md`: phân tích kịch bản, bối cảnh, hiệu ứng, âm thanh từng tập
- `episodes.py`: kịch bản và sự kiện từng tập
- `gen.py`: tạo giọng, SFX, timeline (`python gen.py ep1`)
- `remotion/`: dựng hình (`npm install`, rồi `npx remotion render src/index.ts Ep1 out/tap1.mp4`)
