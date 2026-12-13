import railwayLogo from "../assets/railway-logo.png";
import { ShieldCheck, Clock } from "lucide-react";

function Header() {
  return (
    <header className="header">

      <div className="header-left">

        <img
          src={railwayLogo}
          alt="Sri Lanka Railways Logo"
          className="railway-logo"
        />

        <div className="header-title">
          <h1>Sri Lanka Railways</h1>
          <p>Elephant Early Warning System</p>
        </div>

      </div>


      <div className="header-right">

        <div className="system-status">
          <ShieldCheck size={22} />

          <div>
            <strong>System Active</strong>
            <span>Monitoring Online</span>
          </div>
        </div>


        <div className="time-box">
          <Clock size={20} />

          <span>
            27 Sep 2026 | 14:27:32
          </span>
        </div>

      </div>

    </header>
  );
}

export default Header;