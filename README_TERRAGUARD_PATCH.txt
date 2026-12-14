TERRAGUARD React dashboard AWS integration patch

Apply:
1. Stop Vite with Ctrl+C.
2. Back up the existing src folder.
3. Extract this ZIP into C:\Users\shine\Desktop\terraguard-dashboard and allow folders/files to merge and overwrite.
4. Keep the SSH tunnel running:
   ssh -i "$env:USERPROFILE\Downloads\TERRAGUARD-V56-KEY.pem" -N -L 8001:127.0.0.1:8000 ec2-user@ec2-34-230-70-46.compute-1.amazonaws.com
5. From the dashboard project root run: npm run dev

Default local endpoints:
HTTP http://127.0.0.1:8001
WebSocket ws://127.0.0.1:8001/ws/dashboard

Do not put the AWS ingestion token in React or Vite environment variables. The dashboard WebSocket is read-only and does not need that token.

The patch consumes window-level predictions, not raw waveform samples. The current API does not supply GPS, elephant direction/speed/distance, per-geophone signal strength or battery telemetry; these values are not fabricated. SIMULATION_TEST_ONLY is labelled as test data and does not prove V56 executed.

For a publicly hosted website, configure a public HTTPS/WSS reverse proxy or gateway. A visitor's browser cannot use 127.0.0.1 to reach your EC2 instance.

Generated from the files supplied in this conversation. Run npm run build and share any errors before deployment.
