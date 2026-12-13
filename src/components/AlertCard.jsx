import {
  AlertTriangle,
  MapPin,
  Navigation,
  Gauge
} from "lucide-react";


function AlertCard({ detection }) {

  // While waiting for backend data
  if (!detection) {
    return (
      <div className="alert-card">
        <p>Loading detection data...</p>
      </div>
    );
  }

  return (

    <div className="alert-card">

      <div className="alert-header">

        <AlertTriangle
          size={35}
          className="warning-icon"
        />

        <div>
          <h2>ELEPHANT DETECTED</h2>
          <p>Approaching Railway Track</p>
        </div>

      </div>


      <div className="alert-details">

        <div className="detail-item">

          <MapPin size={22}/>

          <div>
            <span>Distance to Track</span>
            <strong>{detection.distance} km</strong>
          </div>

        </div>


        <div className="detail-item">

          <Navigation size={22}/>

          <div>
            <span>Direction</span>
            <strong>{detection.direction}</strong>
          </div>

        </div>


        <div className="detail-item">

          <Gauge size={22}/>

          <div>
            <span>Estimated Speed</span>
            <strong>{detection.speed} m/s</strong>
          </div>

        </div>

      </div>


      <div className="risk-box">

        {(detection.risk ?? detection.prediction ?? "UNKNOWN").toString().toUpperCase()} RISK ALERT

      </div>

    </div>

  );

}


export default AlertCard;