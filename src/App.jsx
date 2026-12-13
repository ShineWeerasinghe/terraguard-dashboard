import { HashRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import LiveMonitoring from "./pages/LiveMonitoring";
import Alerts from "./pages/Alerts";
import History from "./pages/History";
import SystemStatus from "./pages/SystemStatus";
import Settings from "./pages/Settings";

import "./App.css";


function App(){

return(

<HashRouter>

<div className="dashboard">


<Header/>


<div className="main-layout">


<Sidebar/>


<div className="content">


<Routes>

<Route path="/" element={<Dashboard/>}/>

<Route path="/live-monitoring" element={<LiveMonitoring/>}/>

<Route path="/alerts" element={<Alerts/>}/>

<Route path="/history" element={<History/>}/>

<Route path="/system-status" element={<SystemStatus/>}/>

<Route path="/settings" element={<Settings/>}/>


</Routes>


</div>


</div>


</div>


</HashRouter>

)

}


export default App;
