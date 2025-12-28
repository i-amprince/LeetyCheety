import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

export default function Login({ onLogin }) {
  async function handleSuccess(res) {
    try {
      const googleToken = res.credential;

      const backendRes = await axios.post(
        "http://localhost:5000/api/auth/google",
        { token: googleToken }
      );

      localStorage.setItem("token", backendRes.data.token);
      localStorage.setItem("user", JSON.stringify(backendRes.data.user));

      onLogin();
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed: " + (error.response?.data?.error || error.message));
    }
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => alert("Login failed")}
      />
    </div>
  );
}
