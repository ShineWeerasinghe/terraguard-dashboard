function SensorPanel() {
  const arrays = [
    { name: "Geophone Array 1", geophones: "Geophone 1 and Geophone 2" },
    { name: "Geophone Array 2", geophones: "Geophone 3 and Geophone 4" },
  ];
  return (
    <div className="sensor-panel">
      <h2>Sensor Monitoring</h2>
      {arrays.map((array) => (
        <div className="sensor-card" key={array.name}>
          <div>
            <strong>{array.name}</strong>
            <p>{array.geophones}</p>
            <p>Status: <span>Awaiting physical connection / live samples</span></p>
          </div>
          <div><p>Signal: Not available</p><p>Battery: Not monitored</p></div>
        </div>
      ))}
      <p style={{ fontSize: "12px", opacity: 0.75 }}>
        Signal strength and battery readings are not currently supplied by the AWS prediction API.
      </p>
    </div>
  );
}
export default SensorPanel;
