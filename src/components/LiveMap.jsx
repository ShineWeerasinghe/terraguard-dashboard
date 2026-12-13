import {
 MapContainer,
 TileLayer,
 Marker,
 Circle,
 Popup,
 Polyline
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";

const sensorIcon = L.divIcon({

  className:"custom-icon",

  html:`
    <div style="
      background:#0066ff;
      color:white;
      padding:8px;
      border-radius:10px;
      font-size:12px;
      text-align:center;
    ">
    📡
    </div>
  `,

  iconSize:[40,40]

});



const elephantIcon = L.divIcon({

  className:"custom-icon",

  html:`
    <div style="
      background:#dc2626;
      color:white;
      padding:10px;
      border-radius:50%;
      font-size:22px;
      border:3px solid white;
    ">
    🐘
    </div>
  `,

  iconSize:[50,50]

});


// Fix leaflet marker icons

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({

  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",

  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",

  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png"

});



function LiveMap() {


  // Example location
  // Later this comes from Raspberry Pi GPS

  const center = [
    6.9271,
    80.8612
  ];





  const arrayLocations = [

    {
      name:"Array 1",
      position:[
        6.9271,
        80.8512
      ]
    },

    {
      name:"Array 2",
      position:[
        6.9271,
        80.8612
      ]
    },


    {
      name:"Array 3",
      position:[
        6.9271,
        80.8712
      ]
    }

  ];



  const elephantPosition=[

    6.9340,
    80.8850

  ];
  const movementPath = [

  [
    6.9340,
    80.8850
  ],

  [
    6.9300,
    80.8750
  ],

  [
    6.9250,
    80.8650
  ]

];







  return (

    <div className="map-container">


      <h2>
        Live Monitoring Map
      </h2>



      <MapContainer

        center={center}

        zoom={14}

        style={{
          height:"450px",
          width:"100%",
          borderRadius:"12px"
        }}

      >


        <TileLayer
        attribution='&copy; OpenStreetMap contributors'

        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"



        />







        {
          arrayLocations.map((array)=>(

            <Marker

              key={array.name}

              position={array.position}
              icon={sensorIcon}


            >

              <Popup>

                {array.name}
                <br/>
                Geophone Node Online

              </Popup>


            </Marker>

          ))

        }



        {/* Elephant */}

        <Marker

          position={elephantPosition}

          icon={elephantIcon}

        >

          <Popup>

            🐘 Elephant Detected
            <br/>
            Direction: Approaching
            <br/>
            Speed: 3.2 m/s
            <br/>
            Distance: 1.3 km


          </Popup>


        </Marker>



        {/* Warning radius */}


        <Circle

          center={elephantPosition}

          radius={500}

          color="red"

          fillColor="red"

          fillOpacity={0.25}

        />

        {/* Elephant Movement Direction */}

<Polyline

  positions={movementPath}

  color="red"

  weight={4}

  dashArray="10,10"

/>


      </MapContainer>



    </div>

  );

}


export default LiveMap;