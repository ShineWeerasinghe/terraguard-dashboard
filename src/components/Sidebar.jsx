import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Bell,
  History,
  Activity,
  Settings
} from "lucide-react";


function Sidebar(){

return(

<div className="sidebar">


<h2>EWS</h2>

<p>Railway Safety</p>


<NavLink to="/" className="menu-item">

<LayoutDashboard size={18}/>

Dashboard

</NavLink>







<NavLink to="/alerts" className="menu-item">

<Bell size={18}/>

Alerts

</NavLink>



<NavLink to="/history" className="menu-item">

<History size={18}/>

History

</NavLink>



<NavLink to="/system-status" className="menu-item">

<Activity size={18}/>

System Status

</NavLink>



<NavLink to="/settings" className="menu-item">

<Settings size={18}/>

Settings

</NavLink>



</div>

)

}


export default Sidebar;