import LiveMap from "../components/LiveMap";
import AlertCard from "../components/AlertCard";
import StatusPanel from "../components/StatusPanel";
import useTerraguard from "../hooks/useTerraguard";

function Dashboard() {
  const { detection, connection, serverStatus } = useTerraguard();
  return (
    <div className="dashboard-page">
      <LiveMap />
      <div className="bottom-section">
        <AlertCard detection={detection} />
        <StatusPanel connection={connection} serverStatus={serverStatus} detection={detection} />
      </div>
    </div>
  );
}
export default Dashboard;
