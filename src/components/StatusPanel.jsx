
import {
  Radio,
  Laptop,
  Cloud,
  Cpu,
  CheckCircle,
  AlertCircle
} from "lucide-react";

function StatusPanel() {

  const systems = [
    {
      name: "Geophone Array 1 (2 Geophones)",
      status: "Awaiting ESP32",
      online: false,
      icon: Radio
    },
    {
      name: "Geophone Array 2 (2 Geophones)",
      status: "Awaiting ESP32",
      online: false,
      icon: Radio
    },
    {
      name: "Laptop Gateway",
      status: "Dashboard & API Running",
      online: true,
      icon: Laptop
    },
    {
      name: "TERRAGUARD Detection Model",
      status: "Not Connected",
      online: false,
      icon: Cpu
    },
    {
      name: "Cloud Server",
      status: "Not Configured",
      online: false,
      icon: Cloud
    }
  ];

  return (
    <div className="status-panel">

      <h2>System Status</h2>

      {systems.map((system) => {
        const Icon = system.icon;

        return (
          <div className="status-item" key={system.name}>

            <Icon size={20} />

            <span>{system.name}</span>

            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                color: system.online ? "#35d07f" : "#fbbf24",
                fontSize: "13px"
              }}
            >
              {system.online
                ? <CheckCircle size={16} />
                : <AlertCircle size={16} />
              }

              {system.status}

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default StatusPanel;
