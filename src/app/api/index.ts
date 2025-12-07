import { useAuthStore } from "../providers/store";

const baseUrl = "http://v2991160.hosted-by-vdsina.ru/api/v1/";

export const enum Roles {
  SURVIVOR = "SURVIVOR",
  NIKITA = "NIKITA",
  ADMIN = "ADMIN",
}

export type User = {
  username: string;
  role: Roles;
  token: string;
};

export type Round = {
  id: string;
  startTime: string;
  endTime: string;
  totalScore: number;
  createdAt: string;
};

export type RoundsData = {
  data: Round[];
  pagination: Pagination;
};

export type RoundData = {
  round: Round;
  topStats: { taps: number; score: number; user: { username: string } }[];
  myStats: TapData;
};

export type TapData = {
  taps: number;
  score: number;
};

type Pagination = {
  limit: number;
  nextCursor: string;
  hasMore: boolean;
};

export const getUserApi = async (token: string) => {
  const response = await fetch(baseUrl + "auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Ошибка авторизации");
  }

  const userData: User = await response.json();
  return { ...userData, token };
};

export const loginApi = async (
  username: string,
  password: string
): Promise<User> => {
  const response = await fetch(baseUrl + "auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Ошибка авторизации");
  }

  const userData: User = await response.json();
  return userData;
};

export const logoutApi = async () => {
  const token = useAuthStore.getState().user?.token;

  if (!token) {
    throw new Error("Токен не найден. Пользователь не авторизован.");
  }
  await fetch(baseUrl + "auth/logout", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getRoundsApi = async (
  cursor?: string,
  limit?: number,
  status = ["active", "cooldown"]
): Promise<RoundsData> => {
  const token = useAuthStore.getState().user?.token;

  if (!token) {
    throw new Error("Токен не найден. Пользователь не авторизован.");
  }

  const cursorParam = cursor ? `cursor=${cursor}` : "";
  const limitParam = limit ? `limit=${limit}` : "";
  // const statusParam = status?.length ? `status=active&status=cooldown` : "";
  const params = [cursorParam, limitParam].filter(Boolean).join("&");

  const res = await Promise.all(
    status?.length
      ? status.map((s) =>
          fetch(
            `${baseUrl}rounds${
              params ? `?${params}&status=${s}` : "?status=" + s
            }`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          )
        )
      : [
          fetch(`${baseUrl}rounds${params ? `?${params}` : ""}`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]
  );

  const data = await Promise.all(res.map((r) => r.json()));
  return data.reduce(
    (acc, r, i) => ({
      pagination: i === 0 ? r.pagination : acc.pagination,
      data: [...acc.data, ...r.data],
    }),
    { data: [], pagination: { limit: 0, nextCursor: "", hasMore: false } }
  );
};

export const postRoundApi = async (): Promise<Round> => {
  const token = useAuthStore.getState().user?.token;

  if (!token) {
    throw new Error("Токен не найден. Пользователь не авторизован.");
  }
  const response = await fetch(baseUrl + "rounds", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Ошибка создания раундов");
  }

  const data: Round = await response.json();
  return data;
};

export const getRoundApi = async (id: string): Promise<RoundData> => {
  const token = useAuthStore.getState().user?.token;

  if (!token) {
    throw new Error("Токен не найден. Пользователь не авторизован.");
  }
  const response = await fetch(`${baseUrl}rounds/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Ошибка получения раунда");
  }

  const data: RoundData = await response.json();
  return data;
};

export const postTapApi = async (id: string) => {
  const token = useAuthStore.getState().user?.token;

  if (!token) {
    throw new Error("Токен не найден. Пользователь не авторизован.");
  }
  const response = await fetch(`${baseUrl}rounds/${id}/tap`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Ошибка обработки тапа");
  }

  const data: TapData = await response.json();
  return data;
};
