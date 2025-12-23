import React, { useState } from "react";
import { loginService } from "~/reqAPI/login";
import { Loader2 } from "lucide-react";

export default function LoginForm() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [userError, setUserError] = useState("");
  const [passError, setPassError] = useState("");
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setUserError("");
    setPassError("");
    setApiError("");

    if (!user.trim()) {
      setUserError("กรุณากรอกชื่อผู้ใช้");
      return;
    }

    if (!pass.trim()) {
      setPassError("กรุณากรอกรหัสผ่าน");
      return;
    }

    setIsLoading(true);

    try {
      const data = await loginService(user, pass);
      console.log("▶ Data:", data);

      if (data.status) {
        alert(`ล็อกอินสำเร็จ!\nเวลา: ${data.timestamp}`);
      } else {
        setApiError(data.message || "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setApiError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6
                bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg 
                  rounded-2xl shadow-xl p-8 border border-white/30">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 text-center">
            ยินดีต้อนรับ
          </h2>
          <p className="text-white/80 text-center mb-6 text-sm">
            เข้าสู่ระบบเพื่อดำเนินการต่อ
          </p>

          <input
            type="text"
            placeholder="ชื่อผู้ใช้"
            className="w-full p-3 rounded-lg mb-1 bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            disabled={isLoading}
          />
          {userError && (
            <p className="text-red-200 text-sm mb-3 font-bold bg-red-500/30 p-2 rounded">
              {userError}
            </p>
          )}

          <input
            type="password"
            placeholder="รหัสผ่าน"
            className="w-full p-3 rounded-lg mb-1 bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isLoading) {
                handleLogin(e);
              }
            }}
          />
          {passError && (
            <p className="text-red-200 text-sm mb-3 font-bold bg-red-500/30 p-2 rounded">
              {passError}
            </p>
          )}

          {apiError && (
            <p className="text-red-200 text-sm mb-3 font-bold text-center bg-red-500/30 p-2 rounded">
              {apiError}
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 
                     text-white p-3 rounded-lg mt-4 transition-all font-semibold
                     flex items-center justify-center gap-2 shadow-lg"
          >
            {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
            {isLoading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>

          <div className="mt-6 text-center">
            <a href="/chat" className="text-white/80 hover:text-white text-sm transition-colors">
              Ollama
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}