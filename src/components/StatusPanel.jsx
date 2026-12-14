import { Radio, Laptop, Cloud, Cpu, CheckCircle, AlertCircle } from "lucide-react";

function StatusPanel({ connection = "connecting", serverStatus, detection }) {
  const cloudOnline = connection === "connected";
  const hasPrediction = Boolean(detection);
  const simulation = /TEST|SIMULATION/i.test(String(detection?.quality || ""));
  const systems = [
    { name: "Geophone Array 1 (G1, G2)", status: "Awaiting verified sensor data", online: false, icon: Radio },
    { name: "Geophone Array 2 (G3, G4)", status: "Awaiting verified sensor data", online: false, icon: Radio },
    { name: "Laptop / Raspberry Pi Gateway", status: hasPrediction ? (simulation ? "Test payload received — real edge output pending" : "Edge prediction received") : "Waiting for edge prediction", online: hasPrediction && !simulation, icon: Laptop },
    { name: "TERRAGUARD V56 Model", status: hasPrediction ? (simulation ? "Simulation only — model execution not verified" : "Prediction received from edge device") : "Waiting for real V56 prediction", online: hasPrediction && !simulation, icon: Cpu },
    { name: "AWS Prediction Gateway", status: cloudOnline ? "WebSocket connected" : connection, online: cloudOnline, icon: Cloud },
  ];

  return (
    <div className="status-panel">
      <h2>System Status</h2>
      {systems.map((system) => {
        const Icon = system.icon;
        return (
          <div className="status-item" key={system.name}>
            <Icon size={20}/><span>{system.name}</span>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "5px", color: system.online ? "#35d07f" : "#fbbf24", fontSize: "13px" }}>
              {system.online ? <CheckCircle size={16}/> : <AlertCircle size={16}/>}
              {system.status}
            </div>
          </div>
        );
      })}
      {serverStatus && <p style={{ fontSize: "12px", opacity: 0.75, marginTop: "12px" }}>
        AWS model version: {serverStatus.model_version || "Unknown"} | Predictions received: {serverStatus.predictions_received ?? 0}
      </p>}
    </div>
  );
}
export default StatusPanel;
