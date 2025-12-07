import { getRoundsApi, postRoundApi, Roles, RoundsData } from "@/app/api";
import { useAuthStore } from "@/app/providers/store";
import {
  containerStyle,
  linkRoundStyle,
  roundsStyle,
  roundStyle,
} from "@/shared/lib/const";
import { formatDateToCustom, getRoundsStatus } from "@/shared/lib/helpers";
import { Button } from "@/shared/ui/Button";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function RoundsListPage() {
  const { user } = useAuthStore((state) => state);
  const navigate = useNavigate();
  const isAdmin = user?.role === Roles.ADMIN;
  const [rounds, setRounds] = useState<RoundsData>();

  useEffect(() => {
    const getRounds = async () => {
      try {
        const res = await getRoundsApi();
        setRounds(res);
      } catch (err) {
        console.error(err);
      }
    };
    void getRounds();
  }, []);

  const createRound = async () => {
    try {
      const res = await postRoundApi();
      navigate(`/rounds/${res.id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={containerStyle}>
      {isAdmin && <Button onClick={createRound}>Создать раунд</Button>}
      <ul style={roundsStyle}>
        {rounds?.data.map((round) => (
          <li key={round.id} style={roundStyle}>
            <Link to={`/rounds/${round.id}`} style={linkRoundStyle}>
              <p style={{ marginBottom: 30 }}>● Round ID: {round.id}</p>
              <p>Start: {formatDateToCustom(round.startTime)}</p>
              <p>End: {formatDateToCustom(round.endTime)}</p>
              <div
                style={{
                  height: "1px",
                  backgroundColor: "#000",
                }}
              />
              <p>Статус: {getRoundsStatus(round.startTime, round.endTime)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
