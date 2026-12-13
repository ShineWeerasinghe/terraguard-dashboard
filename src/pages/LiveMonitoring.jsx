import SensorPanel from "../components/SensorPanel";
import LiveMap from "../components/LiveMap";


function LiveMonitoring(){

return(

<div className="live-page">


<h1>
Live Monitoring
</h1>


<div className="live-map-container">

<LiveMap/>

</div>



<div className="monitor-grid">


<div className="monitor-card">

<h2>
Vibration Signal
</h2>

<div className="wave-placeholder">

Live waveform will appear here

</div>


</div>



<div className="monitor-card">

<h2>
Detection Information
</h2>


<p>
🐘 Elephant Detected
</p>

<p>
Direction: Approaching
</p>

<p>
Distance: 1.3 km
</p>

<p>
Speed: 3.2 m/s
</p>


</div>


</div>


{/* Sensor Status Panel */}

<SensorPanel/>


</div>

)

}


export default LiveMonitoring;