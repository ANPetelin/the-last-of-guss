import { getRoundApi, postTapApi, RoundData } from "@/app/api";
import {
  containerStyle,
  gooseStyle,
  gridStyle,
  dividerStyle,
} from "@/shared/lib/const";
import { formatTimeRemaining, getRoundStatus } from "@/shared/lib/helpers";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function RoundPage() {
  const { id } = useParams<{ id: string }>();
  const [round, setRound] = useState<RoundData>();
  const [timer, setTimer] = useState<[string, string] | null>(null);

  if (!id) {
    throw new Error("Round id is required");
  }

  const getData = useCallback(async () => {
    try {
      const res = await getRoundApi(id);
      setRound(res);
    } catch (err) {
      console.error(err);
    }
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void getData();
  }, [getData]);

  useEffect(() => {
    if (!round?.round.endTime) return;

    const updateTimer = () => {
      setTimer(formatTimeRemaining(round.round.endTime, round.round.startTime));
    };

    updateTimer();

    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, [round?.round.endTime, round?.round.startTime]);

  const roundStatus = getRoundStatus(
    round?.round.startTime,
    round?.round.endTime
  );

  useEffect(() => {
    if (roundStatus === "завершён") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTimer(null);
      void getData();
    }
  }, [getData, roundStatus]);

  if (!round) return <div>Загрузка...</div>;

  const tap = async () => {
    try {
      if (!round) return;
      const res = await postTapApi(id);
      setRound({
        ...round,
        myStats: res,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const bestResult = round.topStats.sort((a, b) => b.score - a.score)[0];

  return (
    <div style={containerStyle}>
      <div style={gooseStyle} onClick={tap}>
        🦢
      </div>
      {roundStatus === "активен" && (
        <div>
          <p>Раунд {roundStatus}!</p>
        </div>
      )}
      {roundStatus === "запланирован" && <p>Cooldown</p>}
      {roundStatus !== "завершён" && (
        <div style={gridStyle}>
          <p>
            {timer?.[0]} {timer?.[1]}
          </p>
        </div>
      )}
      {roundStatus === "завершён" && (
        <>
          <div style={dividerStyle} />
          <div style={gridStyle}>
            <p>Всего:</p>
            <p>{round.round.totalScore}</p>
          </div>
          <div style={gridStyle}>
            <p>Победитель - {bestResult?.user.username || "-"}</p>
            <p>{bestResult?.score}</p>
          </div>
        </>
      )}
      {roundStatus === "активен" && (
        <div>
          <p>Мои очки - {round?.myStats.score}</p>
        </div>
      )}
      {roundStatus === "завершён" && (
        <div style={gridStyle}>
          <p>Мои очки</p>
          <p>{round?.myStats.score}</p>
        </div>
      )}
    </div>
  );
}
