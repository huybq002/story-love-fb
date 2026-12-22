import { Composition } from "remotion";
import { Video, Timeline } from "./Video";
import { Film, FTimeline } from "./Film";
import { EPS, PHIM } from "./eps.gen";

export const FPS = 30;

export const Root = () => (
  <>
    {Object.entries(EPS).map(([id, tl]) => (
      <Composition key={id} id={id} component={Video} defaultProps={{ tl }} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(tl.total * FPS)} />
    ))}
    {/* Nhap: xem truoc kich ban khi chua co giong; tools/xem_truoc.cjs truyen timeline nhap vao */}
    <Composition id="Nhap" component={Video} defaultProps={{ tl: Object.values(EPS)[0] }} width={1080} height={1920} fps={FPS} durationInFrames={30} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, Math.ceil(props.tl.total * FPS)) })} />
    {Object.entries(PHIM).map(([id, tl]) => <Composition key={id} id={id} component={Film} defaultProps={{ tl }} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(tl.total * FPS)} />)}
    <Composition id="NhapPhim" component={Film} defaultProps={{ tl: Object.values(PHIM)[0] }} width={1920} height={1080} fps={FPS} durationInFrames={30} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, Math.ceil(props.tl.total * FPS)) })} />
  </>
);
