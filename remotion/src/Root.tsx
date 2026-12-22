import { Composition } from "remotion";
import { Video, Timeline } from "./Video";
import { Film, FTimeline } from "./Film";
import film1 from "../public/film1/timeline.json";
import film2 from "../public/film2/timeline.json";
import ep1 from "../public/ep1/timeline.json";
import ep2 from "../public/ep2/timeline.json";
import ep3 from "../public/ep3/timeline.json";
import ep4 from "../public/ep4/timeline.json";
import ep5 from "../public/ep5/timeline.json";
import ep6 from "../public/ep6/timeline.json";
import ep7 from "../public/ep7/timeline.json";
import ep8 from "../public/ep8/timeline.json";
import ep9 from "../public/ep9/timeline.json";
import ep10 from "../public/ep10/timeline.json";
import ep11 from "../public/ep11/timeline.json";
import ep12 from "../public/ep12/timeline.json";
import ep13 from "../public/ep13/timeline.json";
import ep14 from "../public/ep14/timeline.json";
import ep15 from "../public/ep15/timeline.json";
import ep16 from "../public/ep16/timeline.json";
import ep17 from "../public/ep17/timeline.json";
import ep17b from "../public/ep17b/timeline.json";
import ep18b from "../public/ep18b/timeline.json";
import ep19b from "../public/ep19b/timeline.json";
import ep19s from "../public/ep19s/timeline.json";
import ep20b from "../public/ep20b/timeline.json";
import ep21b from "../public/ep21b/timeline.json";
import ep18 from "../public/ep18/timeline.json";
import ep19 from "../public/ep19/timeline.json";
import ep20 from "../public/ep20/timeline.json";
import ep21 from "../public/ep21/timeline.json";

export const FPS = 30;
const EPS = { Ep1: ep1, Ep2: ep2, Ep3: ep3, Ep4: ep4, Ep5: ep5, Ep6: ep6, Ep7: ep7, Ep8: ep8, Ep9: ep9, Ep10: ep10, Ep11: ep11, Ep12: ep12, Ep13: ep13, Ep14: ep14, Ep15: ep15, Ep16: ep16, Ep17: ep17, Ep17b: ep17b, Ep21b: ep21b, Ep20b: ep20b, Ep19s: ep19s, Ep19b: ep19b, Ep18b: ep18b, Ep18: ep18, Ep19: ep19, Ep20: ep20, Ep21: ep21 } as unknown as Record<string, Timeline>;

export const Root = () => (
  <>
    {Object.entries(EPS).map(([id, tl]) => (
      <Composition key={id} id={id} component={Video} defaultProps={{ tl }} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(tl.total * FPS)} />
    ))}
    <Composition id="Film2" component={Film} defaultProps={{ tl: film2 as unknown as FTimeline }} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil((film2 as unknown as FTimeline).total * FPS)} />
    <Composition id="Film1" component={Film} defaultProps={{ tl: film1 as unknown as FTimeline }} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil((film1 as unknown as FTimeline).total * FPS)} />
  </>
);
