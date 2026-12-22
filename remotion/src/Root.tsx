import { Composition } from "remotion";
import { Video, Timeline } from "./Video";
import { Film, FTimeline } from "./Film";
import { EPS } from "./eps.gen";
import film1 from "../public/film1/timeline.json";
import film2 from "../public/film2/timeline.json";

export const FPS = 30;

export const Root = () => (
  <>
    {Object.entries(EPS).map(([id, tl]) => (
      <Composition key={id} id={id} component={Video} defaultProps={{ tl }} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(tl.total * FPS)} />
    ))}
    {/* Nhap: xem truoc kich ban khi chua co giong; tools/xem_truoc.cjs truyen timeline nhap vao */}
    <Composition id="Nhap" component={Video} defaultProps={{ tl: Object.values(EPS)[0] }} width={1080} height={1920} fps={FPS} durationInFrames={30} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, Math.ceil(props.tl.total * FPS)) })} />
    <Composition id="Film2" component={Film} defaultProps={{ tl: film2 as unknown as FTimeline }} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil((film2 as unknown as FTimeline).total * FPS)} />
    <Composition id="Film1" component={Film} defaultProps={{ tl: film1 as unknown as FTimeline }} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil((film1 as unknown as FTimeline).total * FPS)} />
  </>
);
