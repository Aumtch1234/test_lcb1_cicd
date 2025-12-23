const axios = require("axios");

async function loginService(username, password) {
  const host = "http://localhost:4500";

  try {
    const res = await axios.post(`${host}/login`, {
      username,
      password,
    });
    return res.data;
  } catch (err) {
    throw err; 
  }
}

module.exports = { loginService };