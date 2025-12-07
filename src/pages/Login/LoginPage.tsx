import { getUserApi, User } from "@/app/api";
import { useAuthStore } from "@/app/providers/store";
import {
  containerStyle,
  errorStyle,
  formStyle,
  inputStyle,
  titleStyle,
} from "@/shared/lib/const";
import { Button } from "@/shared/ui/Button";
import { title } from "process";
import { useLayoutEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);

  useLayoutEffect(() => {
    const getUserData = async () => {
      try {
        const user = localStorage.getItem("user");
        const userToken = user ? (JSON.parse(user) as User)?.token : null;

        if (userToken) {
          const res = await getUserApi(userToken);
          setUser(res);
          navigate("/");
        }
      } catch (err) {
        console.error(err);
        localStorage.removeItem("user");
      }
    };
    void getUserData();
  }, [navigate, setUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(name, password);
      navigate("/");
    } catch (err) {
      console.error("Login error", err);

      setError("Неверный пароль или ошибка сети");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>{title}</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          type="text"
          placeholder="Имя пользователя:"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Пароль:"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <Button type="submit">{title}</Button>
        {error && <div style={errorStyle}>{error}</div>}
      </form>
    </div>
  );
}
