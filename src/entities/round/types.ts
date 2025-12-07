export type User = {
  id: string;
  name: string;
  isAdmin: boolean;
};
export type RoundStatus = "scheduled" | "active" | "finished";

export type Round = {
  id: string;
  status: RoundStatus;
  startTime: string;
};
