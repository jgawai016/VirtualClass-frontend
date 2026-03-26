import OBSWebSocket from "obs-websocket-js";

const obs = new OBSWebSocket();

export const connectOBS = async () => {
  await obs.connect("ws://localhost:4455", "skgZ2skLsIBAulCS");
};

export const getScenes = async () => {
  return await obs.call("GetSceneList");
};

export const changeScene = async (sceneName) => {
  await obs.call("SetCurrentProgramScene", { sceneName });
};

export const startStream = async () => {
  await obs.call("StartStream");
};

export const stopStream = async () => {
  await obs.call("StopStream");
};