import "../../iso/iso.css";
import "../brand.css";
import "./robo-eyes.css";
import {
  RoboEyesBackArt,
  RoboEyesDefs,
  RoboEyesFrontArt,
  RoboEyesScreenOverlay,
  RoboEyesScreenUnderlay,
} from "./art";
import {
  INITIAL_EYES,
  ROBO_HEAD_LABEL,
  SCREEN_PLANE_TRANSFORM,
} from "./geometry";
import { RoboEyesLive } from "./live";
import { HEIGHT, WIDTH } from "./model";

export function RoboEyesFigure() {
  return (
    <div className="iso bk-figure robo-eyes">
      <RoboEyesLive
        width={WIDTH}
        height={HEIGHT}
        label={ROBO_HEAD_LABEL}
        screenPlaneTransform={SCREEN_PLANE_TRANSFORM}
        initialLeftD={INITIAL_EYES.left}
        initialRightD={INITIAL_EYES.right}
        defs={<RoboEyesDefs />}
        back={<RoboEyesBackArt />}
        screenUnderlay={<RoboEyesScreenUnderlay />}
        screenOverlay={<RoboEyesScreenOverlay />}
        front={<RoboEyesFrontArt />}
      />
    </div>
  );
}
