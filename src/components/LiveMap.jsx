
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Sensor marker
const sensorIcon = L.divIcon({
  className: "custom-icon",
  html: `
    <div style="
      background:#0066ff;
      color:white;
      padding:8px;
      border-radius:10px;
      font-size:18px;
      text-align:center;
      border:2px solid white;
    ">📡</div>
  `,
  iconSize: [40, 40],
  iconAnchor: [20, 20]
});

// Elephant marker - shown only when GPS coordinates exist
const elephantIcon = L.divIcon({
  className: "custom-icon",
  html: `
    <div style="
      background:#dc2626;
      color:white;
      padding:9px;
      border-radius:50%;
      font-size:22px;
      border:3px solid white;
    ">🐘</div>
  `,
  iconSize: [48, 48],
  iconAnchor: [24, 24]
});

// Illustrative positions only.
// Replace with surveyed installation coordinates.
const arrayLocations = [
  {
    name: "Geophone Array 1",
    position: [6.9271, 80.8512]
  },
  {
    name: "Geophone Array 2",
    position: [6.9271, 80.8612]
  }
];

function LiveMap({ detection, connection }) {

  // Read GPS only if supplied by the prediction payload.
  const rawLat =
    detection?.latitude ??
    detection?.Latitude ??
    detection?.gps_latitude ??
    detection?.GPS_Latitude ??
    detection?.gps?.latitude;

  const rawLng =
    detection?.longitude ??
    detection?.Longitude ??
    detection?.gps_longitude ??
    detection?.GPS_Longitude ??
    detection?.gps?.longitude;

  const lat = Number(rawLat);
  const lng = Number(rawLng);

  const hasElephantGPS =
    rawLat !== undefined &&
    rawLat !== null &&
    rawLng !== undefined &&
    rawLng !== null &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 && lat <= 90 &&
    lng >= -180 && lng <= 180;

  const elephantPosition = hasElephantGPS
    ? [lat, lng]
    : null;

  const prediction =
    detection?.prediction ||
    detection?.Prediction ||
    "Waiting for prediction";

  const quality =
    detection?.quality ||
    detection?.Quality ||
    "WAITING";

  return (
    <div className="map-container">

      <h2>Live Monitoring Map</h2>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "10px",
        marginBottom: "12px"
      }}>

        <span>
          AWS Connection:{" "}
          <strong>
            {connection === "connected"
              ? "Connected"
              : "Disconnected"}
          </strong>
        </span>

        <span>
          Latest Prediction: <strong>{prediction}</strong>
        </span>

      </div>

      <MapContainer
        center={[6.9271, 80.8612]}
        zoom={14}
        style={{
          height: "clamp(300px, 55vh, 450px)",
          width: "100%",
          borderRadius: "12px"
        }}
      >

        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Two illustrative geophone array positions */}

        {arrayLocations.map((array) => (

          <Marker
            key={array.name}
            position={array.position}
            icon={sensorIcon}
          >

            <Popup>
              <strong>{array.name}</strong>
              <br />
              Illustrative demonstration position.
              <br />
              Actual installation GPS not configured.
            </Popup>

          </Marker>

        ))}

        {/* Real elephant GPS marker only when coordinates exist */}

        {elephantPosition && (

          <Marker
            position={elephantPosition}
            icon={elephantIcon}
          >

            <Popup>
              <strong>Elephant GPS Position</strong>
              <br />
              Prediction: {prediction}
              <br />
              Quality: {quality}
              <br />
              GPS coordinates received.
            </Popup>

          </Marker>

        )}

      </MapContainer>

      <p style={{
        marginTop: "12px",
        fontSize: "13px",
        color: "#999"
      }}>

        {elephantPosition
          ? "GPS coordinates received from detection data."
          : "Elephant GPS location is unavailable. V56 currently sends classification predictions, not verified GPS coordinates."}

      </p>

    </div>
  );
}

export default LiveMap;
