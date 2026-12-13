import {
  Activity,
  Radio,
  Cpu,
  Wifi,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Server,
  Database,
  Volume2,
} from "lucide-react";

function SystemStatus() {
  const systemDevices = [
    {
      id: 1,
      name: "Geophone Array 1",
      type: "Seismic Sensor",
      status: "Online",
      lastUpdate: "2 sec ago",
      signal: "Strong",
      health: "Normal",
      icon: Radio,
    },
    {
      id: 2,
      name: "Geophone Array 2",
      type: "Seismic Sensor",
      status: "Online",
      lastUpdate: "3 sec ago",
      signal: "Strong",
      health: "Normal",
      icon: Radio,
    },
    {
      id: 3,
      name: "Geophone Array 3",
      type: "Seismic Sensor",
      status: "Online",
      lastUpdate: "1 sec ago",
      signal: "Good",
      health: "Normal",
      icon: Radio,
    },
    {
      id: 4,
      name: "Raspberry Pi Gateway",
      type: "Processing Gateway",
      status: "Online",
      lastUpdate: "1 sec ago",
      signal: "Connected",
      health: "Normal",
      icon: Cpu,
    },
    {
      id: 5,
      name: "AI Detection Model",
      type: "Detection Engine",
      status: "Running",
      lastUpdate: "Live",
      signal: "Active",
      health: "Normal",
      icon: Activity,
    },
    {
      id: 6,
      name: "Deterrent Station",
      type: "Warning System",
      status: "Ready",
      lastUpdate: "5 sec ago",
      signal: "Connected",
      health: "Normal",
      icon: Volume2,
    },
  ];

  return (
    <div className="system-status-page">

      {/* PAGE HEADER */}

      <div className="system-page-header">

        <div>
          <h1>System Status</h1>

          <p>
            Monitor sensor nodes, communication links and system health
          </p>
        </div>

        <div className="overall-status-badge">
          <CheckCircle2 size={17} />

          <div>
            <strong>System Operational</strong>
            <span>All services running normally</span>
          </div>
        </div>

      </div>


      {/* SUMMARY CARDS */}

      <div className="system-summary">

        <div className="system-summary-card">

          <div className="system-summary-icon green">
            <ShieldCheck size={22} />
          </div>

          <div>
            <span>Overall Status</span>
            <h2 className="system-green-text">
              Operational
            </h2>
          </div>

        </div>


        <div className="system-summary-card">

          <div className="system-summary-icon blue">
            <Radio size={22} />
          </div>

          <div>
            <span>Sensor Arrays</span>
            <h2>3 / 3</h2>
          </div>

        </div>


        <div className="system-summary-card">

          <div className="system-summary-icon green">
            <Wifi size={22} />
          </div>

          <div>
            <span>Network</span>
            <h2 className="system-green-text">
              Connected
            </h2>
          </div>

        </div>


        <div className="system-summary-card">

          <div className="system-summary-icon orange">
            <Clock size={22} />
          </div>

          <div>
            <span>System Uptime</span>
            <h2>99.8%</h2>
          </div>

        </div>

      </div>


      {/* DEVICE STATUS */}

      <div className="system-section">

        <div className="system-section-header">

          <div>
            <h2>Device Status</h2>

            <p>
              Live status of system hardware and services
            </p>
          </div>

          <div className="live-indicator">
            <span className="live-dot"></span>
            Live Monitoring
          </div>

        </div>


        <div className="device-table-wrapper">

          <table className="device-table">

            <thead>

              <tr>
                <th>Device</th>
                <th>Type</th>
                <th>Status</th>
                <th>Connection</th>
                <th>Health</th>
                <th>Last Update</th>
              </tr>

            </thead>


            <tbody>

              {systemDevices.map((device) => {

                const Icon = device.icon;

                return (

                  <tr key={device.id}>

                    <td>

                      <div className="device-name">

                        <div className="device-icon">
                          <Icon size={17} />
                        </div>

                        <strong>
                          {device.name}
                        </strong>

                      </div>

                    </td>


                    <td className="device-secondary">
                      {device.type}
                    </td>


                    <td>

                      <span className="device-online">

                        <CheckCircle2 size={14} />

                        {device.status}

                      </span>

                    </td>


                    <td>

                      <div className="connection-status">

                        <Wifi size={14} />

                        {device.signal}

                      </div>

                    </td>


                    <td>

                      <span className="health-normal">
                        {device.health}
                      </span>

                    </td>


                    <td className="device-secondary">

                      {device.lastUpdate}

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      </div>


      {/* LOWER SECTION */}

      <div className="system-bottom-grid">


        {/* SYSTEM SERVICES */}

        <div className="system-info-card">

          <div className="system-info-header">

            <h2>
              <Server size={18} />
              System Services
            </h2>

          </div>


          <div className="service-list">


            <div className="service-item">

              <div>
                <Database size={16} />

                <span>
                  Data Collection Service
                </span>
              </div>

              <strong className="service-running">
                ● Running
              </strong>

            </div>


            <div className="service-item">

              <div>
                <Activity size={16} />

                <span>
                  Signal Processing
                </span>
              </div>

              <strong className="service-running">
                ● Running
              </strong>

            </div>


            <div className="service-item">

              <div>
                <Cpu size={16} />

                <span>
                  Elephant Detection Model
                </span>
              </div>

              <strong className="service-running">
                ● Running
              </strong>

            </div>


            <div className="service-item">

              <div>
                <AlertTriangle size={16} />

                <span>
                  Alert Service
                </span>
              </div>

              <strong className="service-running">
                ● Running
              </strong>

            </div>


          </div>

        </div>


        {/* NETWORK INFORMATION */}

        <div className="system-info-card">

          <div className="system-info-header">

            <h2>
              <Wifi size={18} />
              Communication Status
            </h2>

          </div>


          <div className="network-info">


            <div>

              <span>
                Gateway Connection
              </span>

              <strong className="system-green-text">
                Connected
              </strong>

            </div>


            <div>

              <span>
                Sensor Network
              </span>

              <strong className="system-green-text">
                Online
              </strong>

            </div>


            <div>

              <span>
                Data Transmission
              </span>

              <strong className="system-green-text">
                Normal
              </strong>

            </div>


            <div>

              <span>
                Last Data Received
              </span>

              <strong>
                2 seconds ago
              </strong>

            </div>


          </div>

        </div>


      </div>

    </div>
  );
}

export default SystemStatus;