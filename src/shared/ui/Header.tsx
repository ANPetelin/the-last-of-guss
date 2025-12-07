import { useAuthStore } from "@/app/providers/store";
import { Link, useParams } from "react-router-dom";
import { Button } from "./Button";

const headerTitle = "The Last of Guss";

const headerStyle: React.CSSProperties = {
  height: "50px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  margin: "10px",
};

const userInfoStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

export const Header = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <header style={headerStyle}>
      <h2>{headerTitle}</h2>
      <h1>
        {id ? (
          <Link to="/">
            <h1>Раунды</h1>
          </Link>
        ) : (
          "Список РАУНДОВ"
        )}
      </h1>
      <div style={userInfoStyle}>
        <span>{useAuthStore.getState().user?.username}</span>
        <Button onClick={() => useAuthStore.getState().logout()}>Выход</Button>
      </div>
    </header>
  );
};
