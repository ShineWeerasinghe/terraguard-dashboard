import AlertCard from "../components/AlertCard";
import LiveMap from "../components/LiveMap";
import SensorPanel from "../components/SensorPanel";
import useTerraguard from "../hooks/useTerraguard";

function LiveMonitoring() {
  const { detection, connection, lastMessageAt } = useTerraguard();
  return (
    <div className="live-page">
      <h1>Live Monitoring</h1>
      <p>AWS connection: <strong>{connection}</strong></p>
      <p>Last dashboard message: <strong>{lastMessageAt ? new Date(lastMessageAt).toLocaleTimeString() : "None"}</strong></p>
      <div className="live-map-container"><LiveMap /></div>
      <div className="monitor-grid">
        <div className="monitor-card">
          <h2>Vibration Signal</h2>
          <div className="wave-placeholder">Raw waveform is not currently streamed to the dashboard. Only window-level V56 predictions are being sent to AWS.</div>
        </div>
        <div className="monitor-card">
          <h2>Latest Detection Information</h2>
          {detection ? <>
            <p>Classification: {detection.prediction}</p>
            <p>Sensor: {detection.sensorId}</p>
            <p>Window: {detection.windowIndex ?? "N/A"}</p>
            <p>Sample rate: {detection.measuredFsHz ?? "N/A"} Hz</p>
            <p>Quality: {detection.quality}</p>
            <p>Time: {detection.timestamp ? new Date(detection.timestamp).toLocaleString() : "N/A"}</p>
          </> : <p>Waiting for a prediction from the edge device...</p>}
        </div>
      </div>
      <AlertCard detection={detection}/>
      <SensorPanel/>
    </div>
  );
}
export default LiveMonitoring;
