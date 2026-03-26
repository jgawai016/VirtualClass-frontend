import React, { useState } from "react";
import OBSWebSocket from "obs-websocket-js";

const obs = new OBSWebSocket();

const Test = () => {
  const [connected, setConnected] = useState(false);
  const [scenes, setScenes] = useState([]);

  // Connect to OBS
  const connectOBS = async () => {
    try {
      await obs.connect("ws://localhost:4455", "obs123"); // change password if needed
      alert("Connected to OBS");
      setConnected(true);
    } catch (error) {
      console.error("Connection failed:", error);
      alert("OBS Connection Failed");
    }
  };

  // Get all scenes
  const loadScenes = async () => {
    try {
      const data = await obs.call("GetSceneList");
      setScenes(data.scenes);
    } catch (error) {
      console.error("Failed to load scenes:", error);
    }
  };

  // Change scene
  const changeScene = async (sceneName) => {
    try {
      await obs.call("SetCurrentProgramScene", {
        sceneName: sceneName
      });
    } catch (error) {
      console.error("Scene change failed:", error);
    }
  };

  // Start stream
  const startStream = async () => {
    try {
      await obs.call("StartStream");
      alert("Streaming Started");
    } catch (error) {
      console.error(error);
    }
  };

  // Stop stream
  const stopStream = async () => {
    try {
      await obs.call("StopStream");
      alert("Streaming Stopped");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>OBS Control Panel</h2>

      <button onClick={connectOBS}>Connect OBS</button>

      {connected && (
        <>
          <br /><br />

          <button onClick={loadScenes}>Load Scenes</button>
          <button onClick={startStream} style={{ marginLeft: "10px" }}>
            Start Stream
          </button>
          <button onClick={stopStream} style={{ marginLeft: "10px" }}>
            Stop Stream
          </button>

          <h3 style={{ marginTop: "20px" }}>Scenes</h3>

          {scenes.map((scene) => (
            <div key={scene.sceneName} style={{ margin: "5px" }}>
              <button onClick={() => changeScene(scene.sceneName)}>
                {scene.sceneName}
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default Test;