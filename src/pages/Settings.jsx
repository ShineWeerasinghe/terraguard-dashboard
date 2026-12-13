import { useState } from "react";
import {
  Settings as SettingsIcon,
  Brain,
  AlertTriangle,
  Bell,
  Radio,
  Shield,
  Save,
  RotateCcw,
  CheckCircle2,
  Database,
} from "lucide-react";

function Settings() {
  const [confidence, setConfidence] = useState(80);
  const [warningDistance, setWarningDistance] = useState(3);
  const [criticalDistance, setCriticalDistance] = useState(1.5);
  const [refreshRate, setRefreshRate] = useState(5);

  const [autoDeterrent, setAutoDeterrent] = useState(true);
  const [soundAlert, setSoundAlert] = useState(true);
  const [trainWarning, setTrainWarning] = useState(true);
  const [storeEvents, setStoreEvents] = useState(true);

  const [saved, setSaved] = useState(false);

  const saveSettings = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  const resetSettings = () => {
    setConfidence(80);
    setWarningDistance(3);
    setCriticalDistance(1.5);
    setRefreshRate(5);

    setAutoDeterrent(true);
    setSoundAlert(true);
    setTrainWarning(true);
    setStoreEvents(true);

    setSaved(false);
  };

  return (
    <div className="settings-page">

      {/* HEADER */}

      <div className="settings-page-header">

        <div>
          <h1>Settings</h1>

          <p>
            Configure elephant detection, warning and monitoring parameters
          </p>
        </div>

        <div className="settings-header-icon">
          <SettingsIcon size={21} />
        </div>

      </div>


      {/* DETECTION SETTINGS */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-title-icon blue">
            <Brain size={20} />
          </div>

          <div>
            <h2>Detection Settings</h2>

            <p>
              Configure elephant detection sensitivity and AI confidence
            </p>
          </div>

        </div>


        <div className="settings-card-content">

          <div className="setting-row">

            <div className="setting-description">
              <strong>Minimum Detection Confidence</strong>

              <span>
                Minimum confidence required to classify an event as an
                elephant detection
              </span>
            </div>

            <div className="setting-control">

              <input
                type="range"
                min="50"
                max="100"
                value={confidence}
                onChange={(e) =>
                  setConfidence(Number(e.target.value))
                }
              />

              <div className="setting-value">
                {confidence}%
              </div>

            </div>

          </div>


          <div className="setting-row">

            <div className="setting-description">
              <strong>Data Refresh Rate</strong>

              <span>
                Frequency used to update monitoring information
              </span>
            </div>

            <div className="setting-select">

              <select
                value={refreshRate}
                onChange={(e) =>
                  setRefreshRate(Number(e.target.value))
                }
              >
                <option value={1}>1 second</option>
                <option value={2}>2 seconds</option>
                <option value={5}>5 seconds</option>
                <option value={10}>10 seconds</option>
                <option value={30}>30 seconds</option>
              </select>

            </div>

          </div>

        </div>

      </div>


      {/* RISK SETTINGS */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-title-icon orange">
            <AlertTriangle size={20} />
          </div>

          <div>
            <h2>Risk & Distance Thresholds</h2>

            <p>
              Configure distances used to determine warning levels
            </p>
          </div>

        </div>


        <div className="settings-card-content">

          <div className="setting-row">

            <div className="setting-description">
              <strong>Warning Distance</strong>

              <span>
                Generate a warning when an elephant enters this distance
                from the railway track
              </span>
            </div>

            <div className="number-setting">

              <input
                type="number"
                min="0.1"
                step="0.1"
                value={warningDistance}
                onChange={(e) =>
                  setWarningDistance(e.target.value)
                }
              />

              <span>km</span>

            </div>

          </div>


          <div className="setting-row">

            <div className="setting-description">

              <strong className="critical-setting-title">
                Critical Risk Distance
              </strong>

              <span>
                Generate a high-risk alert when the elephant reaches this
                distance
              </span>

            </div>

            <div className="number-setting critical-input">

              <input
                type="number"
                min="0.1"
                step="0.1"
                value={criticalDistance}
                onChange={(e) =>
                  setCriticalDistance(e.target.value)
                }
              />

              <span>km</span>

            </div>

          </div>

        </div>

      </div>


      {/* AUTOMATION */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-title-icon green">
            <Shield size={20} />
          </div>

          <div>
            <h2>Automatic Response</h2>

            <p>
              Configure actions performed automatically after detection
            </p>
          </div>

        </div>


        <div className="settings-card-content">

          <ToggleSetting
            title="Automatic Deterrent Activation"
            description="Automatically activate the deterrent system during a high-risk detection"
            checked={autoDeterrent}
            setChecked={setAutoDeterrent}
          />

          <ToggleSetting
            title="Automatic Train Warning"
            description="Send a warning to the railway monitoring system when a critical event is detected"
            checked={trainWarning}
            setChecked={setTrainWarning}
          />

        </div>

      </div>


      {/* ALERT + DATA SETTINGS */}

      <div className="settings-two-column">


        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-title-icon red">
              <Bell size={20} />
            </div>

            <div>
              <h2>Alert Settings</h2>

              <p>
                Configure operator notifications
              </p>
            </div>

          </div>


          <div className="settings-card-content">

            <ToggleSetting
              title="Sound Alert"
              description="Play an audible warning when a critical detection occurs"
              checked={soundAlert}
              setChecked={setSoundAlert}
            />

          </div>

        </div>


        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-title-icon purple">
              <Database size={20} />
            </div>

            <div>
              <h2>Data Settings</h2>

              <p>
                Configure detection record storage
              </p>
            </div>

          </div>


          <div className="settings-card-content">

            <ToggleSetting
              title="Store Detection Events"
              description="Save detected events for the History page and future analysis"
              checked={storeEvents}
              setChecked={setStoreEvents}
            />

          </div>

        </div>

      </div>


      {/* SENSOR INFORMATION */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-title-icon blue">
            <Radio size={20} />
          </div>

          <div>
            <h2>Sensor Configuration</h2>

            <p>
              Connected geophone sensor arrays
            </p>
          </div>

        </div>


        <div className="sensor-settings-list">

          <div className="sensor-setting-row">

            <div>
              <Radio size={16} />
              <strong>Geophone Array 1</strong>
            </div>

            <span className="sensor-connected">
              <CheckCircle2 size={14} />
              Connected
            </span>

          </div>


          <div className="sensor-setting-row">

            <div>
              <Radio size={16} />
              <strong>Geophone Array 2</strong>
            </div>

            <span className="sensor-connected">
              <CheckCircle2 size={14} />
              Connected
            </span>

          </div>


          <div className="sensor-setting-row">

            <div>
              <Radio size={16} />
              <strong>Geophone Array 3</strong>
            </div>

            <span className="sensor-connected">
              <CheckCircle2 size={14} />
              Connected
            </span>

          </div>

        </div>

      </div>


      {/* SAVE AREA */}

      <div className="settings-actions">

        {saved && (
          <div className="settings-saved-message">
            <CheckCircle2 size={16} />
            Settings saved successfully
          </div>
        )}


        <div className="settings-action-buttons">

          <button
            className="settings-reset-btn"
            onClick={resetSettings}
          >
            <RotateCcw size={16} />
            Reset
          </button>


          <button
            className="settings-save-btn"
            onClick={saveSettings}
          >
            <Save size={16} />
            Save Settings
          </button>

        </div>

      </div>

    </div>
  );
}


/* REUSABLE TOGGLE */

function ToggleSetting({
  title,
  description,
  checked,
  setChecked,
}) {
  return (
    <div className="setting-row">

      <div className="setting-description">

        <strong>{title}</strong>

        <span>{description}</span>

      </div>


      <label className="settings-switch">

        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
        />

        <span className="settings-slider"></span>

      </label>

    </div>
  );
}


export default Settings;