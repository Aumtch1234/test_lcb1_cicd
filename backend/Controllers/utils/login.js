require("dotenv").config();

const UserNameReal1 = process.env.username1;
const PassWordReal1 = process.env.password1;

const UserNameReal2 = process.env.username2;
const PassWordReal2 = process.env.password2;

function CheckLoginHandler(username, password) {

  if (!username && !password) {
    return {
      statusCode: 400,
      status: false,
      message: "กรุณากรอก username และ password"
    }
  }

  if (!username) {
    return {
      statusCode: 400,
      status: false,
      message: "กรุณากรอก username"
    }
  }

  if (!password) {
    return {
      statusCode: 400,
      status: false,
      message: "กรุณากรอก password"
    }
  }

  // const validUsername = (username === UserNameReal1 || username === UserNameReal2);
  // const validPassword = (password === PassWordReal1 || password === PassWordReal2);

  const user1 = username === UserNameReal1 && password === PassWordReal1;
  const user2 = username === UserNameReal2 && password === PassWordReal2;


  if (user1 || user2) {
    return {
      statusCode: 200, status: true,
      message: "คุณเข้าสู่ระบบสำเร็จแล้ว"
    };
  }

  return {
    statusCode: 401,
    status: false,
    message: "ตรวจสอบ username หรือ password ของคุณ"
  };
}

module.exports = { CheckLoginHandler };