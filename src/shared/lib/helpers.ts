export function getRoundStatus(
  startTime?: string | Date,
  endTime?: string | Date
): "запланирован" | "активен" | "завершён" | null {
  if (!startTime || !endTime) return null;
  const now = new Date();
  const start = new Date(startTime);
  const end = new Date(endTime);

  if (now < start) {
    return "запланирован";
  } else if (now >= start && now <= end) {
    return "активен";
  } else {
    return "завершён";
  }
}

export function formatTimeRemaining(
  endTime: string,
  startTime: string
): [string, string] | null {
  const now = Date.now();
  const start = new Date(startTime).getTime();
  const end = new Date(endTime).getTime();

  let diff: number;
  let label: string;

  if (now < start) {
    diff = start - now;
    label = "до начала раунда";
  } else if (now < end) {
    diff = end - now;
    label = "До конца осталось:";
  } else {
    return null;
  }

  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const timeStr = [
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0"),
  ].join(":");

  return [label, timeStr];
}

export function formatDateToCustom(input: string): string {
  const date = new Date(input);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${day}.${month}.${year}, ${hours}:${minutes}:${seconds}`;
}

export function getRoundsStatus(
  startTime: string | Date,
  endTime: string | Date
): "Активен" | "Запланировано" | "Завершён" {
  const now = new Date();
  const start = new Date(startTime);
  const end = new Date(endTime);

  if (now < start) {
    return "Запланировано";
  } else if (now >= start && now <= end) {
    return "Активен";
  } else {
    return "Завершён";
  }
}
