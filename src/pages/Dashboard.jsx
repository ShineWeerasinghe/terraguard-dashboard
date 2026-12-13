import { useEffect, useState } from "react";

import LiveMap from "../components/LiveMap";
import AlertCard from "../components/AlertCard";
import StatusPanel from "../components/StatusPanel";

function Dashboard() {

  const [detection, setDetection] = useState(null);

  useEffect(() => {

    const fetchDetection = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/detection"
        );

        const data = await response.json();

        setDetection(data);

      } catch (error) {
        console.error("Error getting detection data:", error);
      }
    };

    // Get data immediately
    fetchDetection();

    // Get new data every 5 seconds
    const interval = setInterval(fetchDetection, 5000);

    // Stop interval when page closes
    return () => clearInterval(interval);

  }, []);

  return (
    <div className="dashboard-page">

      <LiveMap />

      <div className="bottom-section">

        <AlertCard detection={detection} />

        <StatusPanel />

      </div>

    </div>
  );
}

export default Dashboard;