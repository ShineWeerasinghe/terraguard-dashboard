
import {
  AlertTriangle,
  MapPin,
  Gauge,
  Activity
} from "lucide-react";

function AlertCard({ detection }) {

  if (!detection) {
    return (
      <div className="alert-card">
        <p>Waiting for detection data...</p>
      </div>
    );
  }

  const prediction = String(
    detection.prediction || "Unknown"
  );

  const probabilities = detection.probabilities || {};

  const isElephant = prediction.toLowerCase() === "elephant";
  const isHuman = prediction.toLowerCase() === "human";

  const title = isElephant
    ? "ELEPHANT DETECTED"
    : isHuman
      ? "HUMAN ACTIVITY DETECTED"
      : prediction.toUpperCase();

  const subtitle = isElephant
    ? "Potential elephant activity detected"
    : isHuman
      ? "Signal classified as human activity"
      : "Signal classified as background activity";

  const percentage = (value) =>
    (Number(value || 0) * 100).toFixed(1);

  return (
    <div className="alert-card">

      <div className="alert-header">
        <AlertTriangle
          size={35}
          className="warning-icon"
        />

        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      {detection.quality === "TEST_ONLY" && (
        <div className="tg-test-label">
          TEST DATA – NOT A REAL DETECTION
        </div>
      )}

      <div className="alert-details">

        <div className="detail-item">
          <MapPin size={22}/>
          <div>
            <span>Sensor</span>
            <strong>{detection.sensorId || "Unknown"}</strong>
          </div>
        </div>

        <div className="detail-item">
          <Activity size={22}/>
          <div>
            <span>Window Index</span>
            <strong>{detection.windowIndex ?? "N/A"}</strong>
          </div>
        </div>

        <div className="detail-item">
          <Gauge size={22}/>
          <div>
            <span>Sample Rate</span>
            <strong>{detection.measuredFsHz ?? "N/A"} Hz</strong>
          </div>
        </div>

      </div>

      <h3>Classification Probabilities</h3>

      <p>Elephant: {percentage(probabilities.elephant)}%</p>
      <p>Human: {percentage(probabilities.human)}%</p>
      <p>Background: {percentage(probabilities.background)}%</p>

      <div className="risk-box">
        {prediction.toUpperCase()} CLASSIFICATION
      </div>

    </div>
  );
}

export default AlertCard;
