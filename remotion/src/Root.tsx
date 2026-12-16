import { Composition } from "remotion";
import { Video, Timeline } from "./Video";
import ep1 from "../public/ep1/timeline.json";
import ep2 from "../public/ep2/timeline.json";
import ep3 from "../public/ep3/timeline.json";
import ep4 from "../public/ep4/timeline.json";
import ep5 from "../public/ep5/timeline.json";
import ep6 from "../public/ep6/timeline.json";
import ep2vn from "../public/ep2vn/timeline.json";

export const FPS = 30;
const EPS = { Ep1: ep1, Ep2: ep2, Ep3: ep3, Ep4: ep4, Ep5: ep5, Ep6: ep6, Ep2VN: ep2vn } as unknown as Record<string, Timeline>;

export const Root = () => (
  <>
    {Object.entries(EPS).map(([id, tl]) => (
      <Composition key={id} id={id} component={Video} defaultProps={{ tl }} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(tl.total * FPS)} />
    ))}
  </>
);
