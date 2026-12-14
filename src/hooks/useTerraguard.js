import { useEffect, useMemo, useState } from "react";

const API_BASE = (import.meta.env.VITE_TERRAGUARD_API_BASE || "https://crawford-cnet-consist-makeup.trycloudflare.com").replace(/\/$/, "");
const WS_URL = import.meta.env.VITE_TERRAGUARD_WS_URL || `${API_BASE.replace(/^http:/, "ws:").replace(/^https:/, "wss:")}/ws/dashboard`;

function normalizeDetection(raw) {
  if (!raw || typeof raw !== "object") return null;
  const p = raw.probabilities || {};
  return {
    ...raw,
    prediction: raw.Prediction ?? raw.prediction ?? "Unknown",
    probabilities: {
      elephant: Number(raw.P_Elephant ?? p.elephant ?? 0),
      human: Number(raw.P_Human ?? p.human ?? 0),
      background: Number(raw.P_Background ?? p.background ?? 0),
      humanConditional: Number(raw.P_Human_Conditional ?? p.humanConditional ?? 0),
    },
    quality: raw.Quality ?? raw.quality ?? "UNKNOWN",
    sensorId: raw.sensor_id ?? raw.sensorId ?? "Unknown",
    windowIndex: raw.WindowIndex ?? raw.windowIndex ?? null,
    windowStartS: raw.WindowStart_s ?? raw.windowStartS ?? null,
    windowEndS: raw.WindowEnd_s ?? raw.windowEndS ?? null,
    measuredFsHz: raw.MeasuredFs_Hz ?? raw.measuredFsHz ?? null,
    clippedSamples: raw.ClippedSamples ?? raw.clippedSamples ?? null,
    timestamp: raw.timestamp ?? raw.server_received_at ?? null,
    inferenceLocation: raw.inference_location ?? "edge_device",
  };
}

export default function useTerraguard() {
  const [connection, setConnection] = useState("connecting");
  const [detection, setDetection] = useState(null);
  const [serverStatus, setServerStatus] = useState(null);
  const [lastMessageAt, setLastMessageAt] = useState(null);
  const [statusError, setStatusError] = useState("");
  const isSimulation = /TEST|SIMULATION/i.test(String(detection?.quality || ""));

  useEffect(() => {
    let socket, reconnectTimer, heartbeatTimer, statusTimer;
    let stopped = false;
    let delay = 1000;

    const fetchStatus = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/status`, { cache: "no-store" });
        if (!response.ok) throw new Error(`Status request failed: HTTP ${response.status}`);
        setServerStatus(await response.json());
        setStatusError("");
      } catch (error) {
        setStatusError(error.message || "Unable to read AWS status");
      }
    };

    const connect = () => {
      if (stopped) return;
      setConnection("connecting");
      try {
        socket = new WebSocket(WS_URL);
      } catch {
        setConnection("disconnected");
        reconnectTimer = window.setTimeout(connect, delay);
        delay = Math.min(delay * 2, 15000);
        return;
      }

      socket.onopen = () => {
        setConnection("connected");
        delay = 1000;
        heartbeatTimer = window.setInterval(() => {
          if (socket?.readyState === WebSocket.OPEN) socket.send("ping");
        }, 15000);
      };

      socket.onmessage = (event) => {
        setLastMessageAt(new Date().toISOString());
        try {
          const message = JSON.parse(event.data);
          if (message.type === "snapshot") {
            setDetection(normalizeDetection(message.data));
            if (message.status) setServerStatus(message.status);
          } else if (message.type === "prediction") {
            setDetection(normalizeDetection(message.data));
            fetchStatus();
          }
        } catch (error) {
          console.error("Invalid TERRAGUARD WebSocket message:", error);
        }
      };

      socket.onerror = () => setConnection("disconnected");
      socket.onclose = () => {
        if (heartbeatTimer) window.clearInterval(heartbeatTimer);
        setConnection("disconnected");
        if (!stopped) {
          reconnectTimer = window.setTimeout(connect, delay);
          delay = Math.min(delay * 2, 15000);
        }
      };
    };

    connect();
    fetchStatus();
    statusTimer = window.setInterval(fetchStatus, 10000);

    return () => {
      stopped = true;
      if (reconnectTimer) window.clearTimeout(reconnectTimer);
      if (heartbeatTimer) window.clearInterval(heartbeatTimer);
      if (statusTimer) window.clearInterval(statusTimer);
      if (socket) {
        socket.onclose = null;
        socket.close();
      }
    };
  }, []);

  return useMemo(() => ({
    connection, detection, serverStatus, lastMessageAt, statusError, isSimulation,
  }), [connection, detection, serverStatus, lastMessageAt, statusError, isSimulation]);
}
