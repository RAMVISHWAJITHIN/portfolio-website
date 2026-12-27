import * as THREE from "three";
import { GLTF } from "three-stdlib";
import {
  eyebrowBoneNames,
  proceduralBoneNames,
  typingBoneNames,
} from "../../../data/boneData";

const TRANSITION_SECONDS = 0.35;
const KEY_CLIPS = ["key1", "key2", "key5", "key6"];

const setAnimations = (gltf: GLTF) => {
  const character = gltf.scene;
  const mixer = new THREE.AnimationMixer(character);
  const introClip = gltf.animations.find((clip) => clip.name === "introAnimation");
  const blinkClip = gltf.animations.find((clip) => clip.name === "Blink");

  let introAction: THREE.AnimationAction | null = null;
  let holdAction: THREE.AnimationAction | null = null;
  let typingAction: THREE.AnimationAction | null = null;
  let blinkAction: THREE.AnimationAction | null = null;
  let introStarted = false;
  let typingStarted = false;
  let blinkTimer: number | undefined;
  let introStopTimer: number | undefined;
  const keyActions: THREE.AnimationAction[] = [];

  if (introClip) {
    introAction = mixer.clipAction(introClip);
    introAction.setLoop(THREE.LoopOnce, 1);
    introAction.clampWhenFinished = true;
    introAction.play();
    introAction.paused = true;
    mixer.update(0);
  }

  typingAction = createBoneAction(gltf, mixer, "typing", typingBoneNames);
  if (typingAction) {
    typingAction.enabled = false;
    typingAction.setLoop(THREE.LoopRepeat, Infinity);
  }

  KEY_CLIPS.forEach((name) => {
    const clip = THREE.AnimationClip.findByName(gltf.animations, name);
    if (!clip) {
      console.error(`Animation "${name}" not found`);
      return;
    }
    const action = mixer.clipAction(clip);
    action.enabled = false;
    action.timeScale = 1.2;
    keyActions.push(action);
  });

  if (blinkClip) {
    blinkAction = mixer.clipAction(blinkClip);
    blinkAction.enabled = false;
  }

  const holdClip = introClip
    ? createHoldClip(introClip, [...typingBoneNames, ...proceduralBoneNames])
    : null;
  if (holdClip) {
    holdAction = mixer.clipAction(holdClip);
    holdAction.setLoop(THREE.LoopOnce, 1);
    holdAction.clampWhenFinished = true;
    holdAction.enabled = false;
  }

  const startTyping = () => {
    if (typingStarted) return;
    typingStarted = true;

    if (holdAction) {
      holdAction.enabled = true;
      holdAction.reset().play();
    }

    if (typingAction) {
      typingAction.reset();
      typingAction.setEffectiveWeight(1);
      typingAction.setEffectiveTimeScale(1.2);
      typingAction.fadeIn(TRANSITION_SECONDS).play();
    }

    keyActions.forEach((action) => {
      action.reset();
      action.setEffectiveWeight(1);
      action.fadeIn(TRANSITION_SECONDS).play();
    });

    introAction?.fadeOut(TRANSITION_SECONDS);
    introStopTimer = window.setTimeout(() => {
      introAction?.stop();
    }, TRANSITION_SECONDS * 1000);
  };

  const onFinished = (event: THREE.Event & { action: THREE.AnimationAction }) => {
    if (event.action === introAction) {
      startTyping();
    }
  };
  mixer.addEventListener("finished", onFinished);

  function startIntro() {
    if (introStarted) return;
    introStarted = true;

    blinkTimer = window.setTimeout(() => {
      blinkAction?.reset().fadeIn(0.5).play();
    }, 2500);

    if (!introAction) {
      startTyping();
      return;
    }

    introAction.paused = false;
    introAction.reset().play();
  }

  function hover(gltfData: GLTF, hoverDiv: HTMLDivElement) {
    const eyeBrowUpAction = createBoneAction(
      gltfData,
      mixer,
      "browup",
      eyebrowBoneNames
    );
    let isHovering = false;
    if (eyeBrowUpAction) {
      eyeBrowUpAction.setLoop(THREE.LoopOnce, 1);
      eyeBrowUpAction.clampWhenFinished = true;
      eyeBrowUpAction.enabled = true;
    }
    const onHoverFace = () => {
      if (eyeBrowUpAction && !isHovering) {
        isHovering = true;
        eyeBrowUpAction.reset();
        eyeBrowUpAction.enabled = true;
        eyeBrowUpAction.setEffectiveWeight(4);
        eyeBrowUpAction.fadeIn(0.5).play();
      }
    };
    const onLeaveFace = () => {
      if (eyeBrowUpAction && isHovering) {
        isHovering = false;
        eyeBrowUpAction.fadeOut(0.6);
      }
    };
    if (!hoverDiv) return;
    hoverDiv.addEventListener("mouseenter", onHoverFace);
    hoverDiv.addEventListener("mouseleave", onLeaveFace);
    return () => {
      hoverDiv.removeEventListener("mouseenter", onHoverFace);
      hoverDiv.removeEventListener("mouseleave", onLeaveFace);
    };
  }

  function dispose() {
    mixer.removeEventListener("finished", onFinished);
    if (blinkTimer) window.clearTimeout(blinkTimer);
    if (introStopTimer) window.clearTimeout(introStopTimer);
    mixer.stopAllAction();
    mixer.uncacheRoot(character);
  }

  return { mixer, startIntro, hover, dispose };
};

const createBoneAction = (
  gltf: GLTF,
  mixer: THREE.AnimationMixer,
  clip: string,
  boneNames: string[]
): THREE.AnimationAction | null => {
  const animationClip = THREE.AnimationClip.findByName(gltf.animations, clip);
  if (!animationClip) {
    console.error(`Animation "${clip}" not found in GLTF file.`);
    return null;
  }

  const filteredClip = filterAnimationTracks(animationClip, boneNames);
  return mixer.clipAction(filteredClip);
};

const getTrackBoneName = (trackName: string) => trackName.split(".")[0];

const trackTargetsBone = (trackName: string, boneNames: string[]) => {
  const boneName = getTrackBoneName(trackName);
  return boneNames.includes(boneName);
};

const filterAnimationTracks = (
  clip: THREE.AnimationClip,
  boneNames: string[]
): THREE.AnimationClip => {
  const filteredTracks = clip.tracks.filter((track) =>
    trackTargetsBone(track.name, boneNames)
  );

  return new THREE.AnimationClip(
    clip.name + "_filtered",
    clip.duration,
    filteredTracks
  );
};

const createHoldClip = (
  introClip: THREE.AnimationClip,
  excludedBones: string[]
) => {
  const holdTracks = introClip.tracks
    .filter((track) => !trackTargetsBone(track.name, excludedBones))
    .map((track) => {
      const valueSize = track.getValueSize();
      const lastValues = track.values.slice(track.values.length - valueSize);
      const TrackType = track.constructor as new (
        name: string,
        times: number[],
        values: number[]
      ) => THREE.KeyframeTrack;
      return new TrackType(track.name, [0], Array.from(lastValues));
    });

  if (holdTracks.length === 0) return null;
  return new THREE.AnimationClip("introHold", 1 / 30, holdTracks);
};

export default setAnimations;
