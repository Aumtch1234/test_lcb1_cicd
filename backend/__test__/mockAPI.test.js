jest.mock("axios");
const axios = require("axios");
const { loginService } = require("./services/login-services");

const user = {
  username: "aum",
  password: "1234",
};

const user_wrong = {
  username: "aum",
  password: "wrongpass",
};

describe("Mock API Login", () => {

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("ควร login สำเร็จ เมื่อข้อมูลถูกต้อง", async () => {
    const mockResponse = {
      status: 200,
      data: {
        status: true,
        statusCode: 200,
        message: "คุณเข้าสู่ระบบสำเร็จแล้ว"
      }
    };

    axios.post.mockResolvedValue(mockResponse);

    const result = await loginService(user.username, user.password);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(
      expect.any(String),
      { username: user.username, password: user.password }
    );

    // Verify response
    expect(result.status).toBe(true);
    expect(result.statusCode).toBe(200);
    expect(result.message).toBe("คุณเข้าสู่ระบบสำเร็จแล้ว");
  });

  test("ควรได้ error 401 เมื่อ password ผิด", async () => {
    const mockError = {
      response: {
        status: 401,
        data: {
          status: false,
          statusCode: 401,
          message: "ตรวจสอบ username หรือ password ของคุณ"
        }
      }
    };

    axios.post.mockRejectedValue(mockError);

    await
      expect(loginService(user_wrong.username, user_wrong.password)).rejects.toMatchObject(
        {
          response: {
            status: 401,
            data: {
              message: "ตรวจสอบ username หรือ password ของคุณ"
            }
          }
        }
      );

    // Verify ว่าเรียกด้วยข้อมูลที่ผิด
    expect(axios.post).toHaveBeenCalledWith(
      expect.any(String),
      { username: user_wrong.username, password: user_wrong.password }
    );
  });

  test("ควรได้ error 400 เมื่อไม่ส่ง username", async () => {
    const mockError = {
      response: {
        status: 400,
        data: {
          status: false,
          statusCode: 400,
          message: "กรุณากรอก username"
        }
      }
    };

    axios.post.mockRejectedValue(mockError);

    await expect(
      loginService("", user.password)
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: {
          message: "กรุณากรอก username"
        }
      }
    });
  });

  test("ควรได้ error 400 เมื่อไม่ส่ง password", async () => {
    const mockError = {
      response: {
        status: 400,
        data: {
          status: false,
          statusCode: 400,
          message: "กรุณากรอก password"
        }
      }
    };

    axios.post.mockRejectedValue(mockError);

    await expect(
      loginService(user.username, "")
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: {
          message: "กรุณากรอก password"
        }
      }
    });
  });

  test("ควรจัดการ network error ได้", async () => {
    const networkError = new Error("Network Error");

    axios.post.mockRejectedValue(networkError);

    await expect(
      loginService(user.username, user.password)
    ).rejects.toThrow("Network Error");
  });

});