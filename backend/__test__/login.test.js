require("dotenv").config();
const { CheckLoginHandler } = require("../Controllers/utils/login");

const user1 = process.env.username1;
const pass1 = process.env.password1;

const user2 = process.env.username2;
const pass2 = process.env.password2;


describe("CheckLoginHandler Tests", () => {

  test("เข้าสู่ระบบสำเร็จ (username + password ถูกต้อง คนที่ 1)", () => {
    const result = CheckLoginHandler(user1, pass1);
    expect(result.status).toBe(true)
  });

  test("password ผิด ", () => {
    const result = CheckLoginHandler(user1, pass2);
    expect(result.status).toBe(false)
  });

  test("username ผิด", () => {
    const result = CheckLoginHandler(user2, pass1);
    expect(result.status).toBe(false)
  });

  test("เข้าสู่ระบบสำเร็จ (คนที่ 2)", () => {
    const result = CheckLoginHandler(user2, pass2);
    expect(result.status).toBe(true)
  });

  test("กรณีไม่กรอก username & password", () => {
    const result = CheckLoginHandler("", "");
    expect(result.status).toBe(false)
  });

  test("กรณีไม่กรอก username ของคนที่ 1", () => {
    const result = CheckLoginHandler("", pass1);
    expect(result.status).toBe(false)
  });

  test("กรณีไม่กรอก password ของคนที่ 1", () => {
    const result = CheckLoginHandler(user1, "");
    expect(result.status).toBe(false)
  });

  test("ไม่เข้าเงื่อนไข", () => {
    const result = CheckLoginHandler("someone", "5555");
    expect(result.status).toBe(false)
  });
});