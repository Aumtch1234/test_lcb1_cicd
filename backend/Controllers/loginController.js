const { CheckLoginHandler } = require("./utils/login");
const { sendLogToLogstash } = require("./utils/logstash");

const loginController = (req, res) => {
  try {
    const { username, password, timestamp } = req.body;

    const result = CheckLoginHandler(username, password);

    const logData = {
      event: "login_attempt",
      username,
      status: result.status,
      statusCode: result.statusCode,
      timestamp,
      ipV6: req.ip
    };

    sendLogToLogstash(logData);

    return res.status(result.statusCode).json({
      status: result.status,
      statusCode: result.statusCode,
      timestamp,
      message: result.message,
      ipV6: req.ip
    });

  } catch (err) {
    console.error("🔥 Internal Error:", err.message);

    return res.status(500).json({
      status: false,
      statusCode: 500,
      message: "Internal Server Error",
      ipV6: req.ip
    });
  }
};

module.exports = { loginController };