const net = require("net");

function sendLogToLogstash(data) {
  const log = {
    timestamp: new Date().toISOString(),
    app: "react-login-backend",
    ...data,
  };

  const client = new net.Socket();

  client.connect(50000, "logstash", () => {
    client.write(JSON.stringify(log) + "\n");
    client.end();
  });

  client.on("error", (err) => {
    console.log("Logstash error:", err.message);
  });
}

module.exports = { sendLogToLogstash };
