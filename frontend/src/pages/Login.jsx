import axios from "axios";

export default function Login() {
  const login = async () => {
    await axios.post("http://localhost:5000/api/auth/login", {
      email: "test@test.com",
      password: "123456"
    });
  };

  return <button onClick={login}>Login</button>;
}