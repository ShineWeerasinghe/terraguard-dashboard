function Alerts() {
  return (
    <div className="alerts-page">

      <h1>Alerts</h1>

      {/* Summary Cards */}
      <div className="alert-summary">

        <div className="summary-card">
          <h3>Total Alerts</h3>
          <p>24</p>
        </div>

        <div className="summary-card critical">
          <h3>Active</h3>
          <p>1</p>
        </div>

        <div className="summary-card">
          <h3>Resolved</h3>
          <p>23</p>
        </div>

        <div className="summary-card">
          <h3>Today</h3>
          <p>5</p>
        </div>

      </div>


      {/* Active Alert */}
      <div className="active-alert-card">

        <div className="alert-header">

          <h2>
            🔴 ACTIVE ALERT
          </h2>

          <span className="critical-label">
            HIGH RISK
          </span>

        </div>


        <h3>
          🐘 Elephant Detected
        </h3>

        <p>
          Approaching Railway Track
        </p>


        <div className="alert-grid">

          <p>
            📍 Location
            <br />
            <b>Geophone Array 3</b>
          </p>

          <p>
            📏 Distance
            <br />
            <b>1.3 km</b>
          </p>

          <p>
            ➡ Direction
            <br />
            <b>Approaching</b>
          </p>

          <p>
            ⚡ Speed
            <br />
            <b>3.2 m/s</b>
          </p>

          <p>
            🕒 Detected Time
            <br />
            <b>20:05:32</b>
          </p>

        </div>


        <div className="alert-buttons">

          <button className="ack">
            Acknowledge
          </button>

          <button className="resolve">
            Resolve
          </button>

        </div>

      </div>

    </div>
  );
}

export default Alerts;