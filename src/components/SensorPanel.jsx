function SensorPanel(){

const sensors=[

{
name:"Geophone Array 1",
status:"Online",
signal:"95%",
battery:"87%"
},

{
name:"Geophone Array 2",
status:"Online",
signal:"91%",
battery:"82%"
},

{
name:"Geophone Array 3",
status:"Online",
signal:"96%",
battery:"90%"
},

{
name:"Raspberry Pi Gateway",
status:"Online",
signal:"Connected",
battery:"Power Supply"
}

];


return(

<div className="sensor-panel">


<h2>
Sensor Monitoring
</h2>


{
sensors.map((sensor)=>(

<div className="sensor-card">


<div>

<strong>
{sensor.name}
</strong>

<p>
Status:
<span className="online">
🟢 {sensor.status}
</span>
</p>

</div>


<div>

<p>
Signal: {sensor.signal}
</p>

<p>
Battery: {sensor.battery}
</p>

</div>


</div>

))

}


</div>


)

}


export default SensorPanel;