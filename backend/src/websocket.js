const WebSocket = require("ws");

module.exports = function (server) {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("message", (message) => {
      console.log("Received:", message.toString());

      // Echo message back
      ws.send(JSON.stringify({
        type: "MESSAGE",
        payload: message.toString()
      }));
    });

    ws.on("close", () => {
      console.log("Client disconnected");
    });
  });
};
