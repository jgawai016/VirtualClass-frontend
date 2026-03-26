import React, { useState } from "react";
import OBSWebSocket from "obs-websocket-js";

const obs = new OBSWebSocket();

const TeacherDashboard = () => {
  const [connected, setConnected] = useState(false);
  const [scenes, setScenes] = useState([]);

  const connectOBS = async () => {
    try {
      await obs.connect("ws://localhost:4455", "skgZ2skLsIBAulCS"); // change password if needed
      alert("OBS Connected");
      setConnected(true);
    } catch (error) {
      console.error(error);
      alert("Connection Failed");
    }
  };

  const loadScenes = async () => {
    const data = await obs.call("GetSceneList");
    setScenes(data.scenes);
  };

  const startClass = async () => {
    await obs.call("StartStream");
  };

  const stopClass = async () => {
    await obs.call("StopStream");
  };

  const changeScene = async (sceneName) => {
    await obs.call("SetCurrentProgramScene", {
      sceneName: sceneName
    });
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Teacher Dashboard</h1>

      <button onClick={connectOBS}>Connect OBS</button>

      {connected && (
        <>
          <br /><br />

          <button onClick={startClass}>Start Class</button>
          <button onClick={stopClass} style={{ marginLeft: "10px" }}>
            Stop Class
          </button>

          <br /><br />

          <button onClick={loadScenes}>Load Scenes</button>

          <h3>Scenes</h3>

          {scenes.map((scene) => (
            <div key={scene.sceneName}>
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

export default TeacherDashboard;