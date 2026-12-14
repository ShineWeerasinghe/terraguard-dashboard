import { AlertTriangle, MapPin, Gauge, Activity } from "lucide-react";

function AlertCard({ detection }) {
  if (!detection) return (
    <div className="alert-card">
      <h2>Waiting for TERRAGUARD prediction</h2>
      <p>No prediction has been received from the edge device yet.</p>
    </div>
  );

  const prediction = String(detection.prediction || "Unknown");
  const probabilities = detection.probabilities || {};
  const quality = String(detection.quality || "UNKNOWN");
  const isSimulation = /TEST|SIMULATION/i.test(quality);
  const title = `${prediction.toUpperCase()} CLASSIFICATION`;
  const percentage = (value) => (Number(value || 0) * 100).toFixed(1);

  return (
    <div className="alert-card">
      <div className="alert-header">
        <AlertTriangle size={35} className="warning-icon" />
        <div>
          <h2>{title}</h2>
          <p>{isSimulation ? "Simulated test payload — not a real sensor detection" : "Latest classification received from the edge inference device"}</p>
        </div>
      </div>
      {isSimulation && <div className="tg-test-label">SIMULATION DATA — NOT A REAL DETECTION</div>}
      <div className="alert-details">
        <div className="detail-item"><MapPin size={22}/><div><span>Sensor</span><strong>{detection.sensorId || "Unknown"}</strong></div></div>
        <div className="detail-item"><Activity size={22}/><div><span>Window Index</span><strong>{detection.windowIndex ?? "N/A"}</strong></div></div>
        <div className="detail-item"><Gauge size={22}/><div><span>Sample Rate</span><strong>{detection.measuredFsHz != null ? `${detection.measuredFsHz} Hz` : "N/A"}</strong></div></div>
      </div>
      <h3>Classification Probabilities</h3>
      <p>Elephant: {percentage(probabilities.elephant)}%</p>
      <p>Human: {percentage(probabilities.human)}%</p>
      <p>Background: {percentage(probabilities.background)}%</p>
      <div className="risk-box">{prediction.toUpperCase()} CLASSIFICATION</div>
      <p><small>Quality: {quality} | Model: {detection.model_version || "56.0"} | Inference: Edge device</small></p>
      <p><small>Received: {detection.timestamp ? new Date(detection.timestamp).toLocaleString() : "Timestamp unavailable"}</small></p>
    </div>
  );
}
export default AlertCard;
