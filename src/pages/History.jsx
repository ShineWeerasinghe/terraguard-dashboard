import { useState } from "react";
import {
  CalendarDays,
  Search,
  MapPin,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Eye,
  Download,
  X,
  Navigation,
  Gauge,
  Radio,
  TrainFront,
  ShieldCheck,
} from "lucide-react";

const historyData = [
  {
    id: "EWS-001",
    date: "04 Oct 2026",
    time: "20:05",
    location: "Geophone Array 3",
    event: "Elephant Detection",
    distance: "1.3 km",
    direction: "Approaching",
    speed: "3.2 m/s",
    confidence: "94%",
    risk: "Critical",
    status: "Resolved",
    alertSent: "Yes",
    trainWarning: "Sent",
    deterrent: "Activated",
  },
  {
    id: "EWS-002",
    date: "04 Oct 2026",
    time: "18:42",
    location: "Geophone Array 1",
    event: "Elephant Detection",
    distance: "2.1 km",
    direction: "Approaching",
    speed: "2.4 m/s",
    confidence: "87%",
    risk: "Warning",
    status: "Resolved",
    alertSent: "Yes",
    trainWarning: "Sent",
    deterrent: "Activated",
  },
  {
    id: "EWS-003",
    date: "03 Oct 2026",
    time: "15:20",
    location: "Geophone Array 2",
    event: "Elephant Detection",
    distance: "3.4 km",
    direction: "Moving Away",
    speed: "1.8 m/s",
    confidence: "82%",
    risk: "Warning",
    status: "Resolved",
    alertSent: "Yes",
    trainWarning: "Not Required",
    deterrent: "Activated",
  },
  {
    id: "EWS-004",
    date: "02 Oct 2026",
    time: "22:16",
    location: "Geophone Array 3",
    event: "Elephant Detection",
    distance: "0.9 km",
    direction: "Approaching",
    speed: "3.8 m/s",
    confidence: "96%",
    risk: "Critical",
    status: "Resolved",
    alertSent: "Yes",
    trainWarning: "Sent",
    deterrent: "Activated",
  },
  {
    id: "EWS-005",
    date: "01 Oct 2026",
    time: "10:32",
    location: "Geophone Array 1",
    event: "Sensor Activity",
    distance: "4.2 km",
    direction: "Unknown",
    speed: "1.1 m/s",
    confidence: "71%",
    risk: "Low",
    status: "Resolved",
    alertSent: "No",
    trainWarning: "Not Required",
    deterrent: "Not Required",
  },
];

function History() {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredData = historyData.filter((item) => {
    const text = search.toLowerCase();

    const matchesSearch =
      item.id.toLowerCase().includes(text) ||
      item.location.toLowerCase().includes(text) ||
      item.event.toLowerCase().includes(text);

    const matchesRisk =
      riskFilter === "All" || item.risk === riskFilter;

    return matchesSearch && matchesRisk;
  });

  // Automatically calculate statistics
  const totalEvents = historyData.length;

  const elephantDetections = historyData.filter(
    (item) => item.event === "Elephant Detection"
  ).length;

  const highRiskEvents = historyData.filter(
    (item) => item.risk === "Critical"
  ).length;

  const resolvedEvents = historyData.filter(
    (item) => item.status === "Resolved"
  ).length;

  // Export table as CSV
  const exportHistory = () => {
    const headers = [
      "Event ID",
      "Date",
      "Time",
      "Location",
      "Event",
      "Distance",
      "Direction",
      "Speed",
      "Confidence",
      "Risk",
      "Status",
    ];

    const rows = historyData.map((item) => [
      item.id,
      item.date,
      item.time,
      item.location,
      item.event,
      item.distance,
      item.direction,
      item.speed,
      item.confidence,
      item.risk,
      item.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "elephant_detection_history.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="history-page">

      {/* PAGE HEADER */}
      <div className="history-title-section">
        <div>
          <h1>Detection History</h1>
          <p>
            Review previous elephant detection events and system records
          </p>
        </div>

        <button
          className="history-export-btn"
          onClick={exportHistory}
        >
          <Download size={16} />
          Export History
        </button>
      </div>

      {/* STATISTICS */}
      <div className="history-stats">

        <div className="history-stat-card">
          <div className="history-stat-icon blue">
            <Activity size={21} />
          </div>

          <div>
            <p>Total Events</p>
            <h2>{totalEvents}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon orange">
            <AlertTriangle size={21} />
          </div>

          <div>
            <p>Elephant Detections</p>
            <h2>{elephantDetections}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon red">
            <AlertTriangle size={21} />
          </div>

          <div>
            <p>High Risk Events</p>
            <h2>{highRiskEvents}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon green">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <p>Resolved</p>
            <h2>{resolvedEvents}</h2>
          </div>
        </div>

      </div>

      {/* EVENT HISTORY */}
      <div className="history-container">

        <div className="history-container-header">

          <div>
            <h2>Event History</h2>
            <p>Recorded elephant detection and sensor events</p>
          </div>

          <div className="history-filters">

            <div className="history-search">
              <Search size={16} />

              <input
                type="text"
                placeholder="Search history..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
            >
              <option value="All">All Risk Levels</option>
              <option value="Critical">Critical</option>
              <option value="Warning">Warning</option>
              <option value="Low">Low</option>
            </select>

          </div>
        </div>

        <div className="history-date-info">
          <CalendarDays size={16} />
          Recent detection records
        </div>

        <div className="history-table-wrapper">

          <table className="history-table">

            <thead>
              <tr>
                <th>Event ID</th>
                <th>Date & Time</th>
                <th>Location</th>
                <th>Event</th>
                <th>Distance</th>
                <th>Speed</th>
                <th>Confidence</th>
                <th>Risk</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>

              {filteredData.map((item) => (

                <tr key={item.id}>

                  <td className="event-id">
                    {item.id}
                  </td>

                  <td>
                    <div className="history-date">
                      {item.date}
                    </div>

                    <span className="history-time">
                      {item.time}
                    </span>
                  </td>

                  <td>
                    <div className="location-cell">
                      <MapPin size={14} />
                      {item.location}
                    </div>
                  </td>

                  <td>{item.event}</td>

                  <td>{item.distance}</td>

                  <td>{item.speed}</td>

                  <td>
                    <strong>{item.confidence}</strong>
                  </td>

                  <td>
                    <span
                      className={`risk-badge ${item.risk.toLowerCase()}`}
                    >
                      {item.risk}
                    </span>
                  </td>

                  <td>
                    <span className="resolved-status">
                      <CheckCircle2 size={14} />
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="history-view-btn"
                      title="View Event Details"
                      onClick={() => setSelectedEvent(item)}
                    >
                      <Eye size={17} />
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

          {filteredData.length === 0 && (
            <div className="history-no-data">
              No history records found.
            </div>
          )}

        </div>
      </div>


      {/* EVENT DETAILS POPUP */}
      {selectedEvent && (

        <div
          className="event-modal-overlay"
          onClick={() => setSelectedEvent(null)}
        >

          <div
            className="event-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="event-modal-header">

              <div>
                <span className="event-modal-label">
                  EVENT DETAILS
                </span>

                <h2>{selectedEvent.id}</h2>

                <p>
                  {selectedEvent.date} • {selectedEvent.time}
                </p>
              </div>

              <button
                className="event-modal-close"
                onClick={() => setSelectedEvent(null)}
              >
                <X size={20} />
              </button>

            </div>


            {/* Detection */}
            <div className="event-detail-section">

              <h3>
                <Radio size={17} />
                Detection Information
              </h3>

              <div className="event-detail-grid">

                <div>
                  <span>Detection Type</span>
                  <strong>{selectedEvent.event}</strong>
                </div>

                <div>
                  <span>Sensor Source</span>
                  <strong>{selectedEvent.location}</strong>
                </div>

                <div>
                  <span>Confidence</span>
                  <strong>{selectedEvent.confidence}</strong>
                </div>

                <div>
                  <span>Status</span>

                  <strong className="modal-resolved">
                    <CheckCircle2 size={14} />
                    {selectedEvent.status}
                  </strong>
                </div>

              </div>
            </div>


            {/* Movement */}
            <div className="event-detail-section">

              <h3>
                <Navigation size={17} />
                Movement Information
              </h3>

              <div className="event-detail-grid">

                <div>
                  <span>Distance to Track</span>
                  <strong>{selectedEvent.distance}</strong>
                </div>

                <div>
                  <span>Direction</span>

                  <strong
                    className={
                      selectedEvent.direction === "Approaching"
                        ? "approaching-text"
                        : ""
                    }
                  >
                    {selectedEvent.direction}
                  </strong>
                </div>

                <div>
                  <span>Estimated Speed</span>
                  <strong>
                    <Gauge size={14} />
                    {selectedEvent.speed}
                  </strong>
                </div>

                <div>
                  <span>Risk Level</span>

                  <span
                    className={`risk-badge ${selectedEvent.risk.toLowerCase()}`}
                  >
                    {selectedEvent.risk}
                  </span>
                </div>

              </div>
            </div>


            {/* System Response */}
            <div className="event-detail-section">

              <h3>
                <ShieldCheck size={17} />
                System Response
              </h3>

              <div className="system-response-list">

                <div>
                  <span>Alert Generated</span>

                  <strong
                    className={
                      selectedEvent.alertSent === "Yes"
                        ? "response-success"
                        : ""
                    }
                  >
                    {selectedEvent.alertSent}
                  </strong>
                </div>

                <div>
                  <span>
                    <TrainFront size={15} />
                    Train Warning
                  </span>

                  <strong>
                    {selectedEvent.trainWarning}
                  </strong>
                </div>

                <div>
                  <span>Deterrent Station</span>

                  <strong>
                    {selectedEvent.deterrent}
                  </strong>
                </div>

              </div>

            </div>


            {/* Footer */}
            <div className="event-modal-footer">

              <button
                className="modal-close-button"
                onClick={() => setSelectedEvent(null)}
              >
                Close
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default History;