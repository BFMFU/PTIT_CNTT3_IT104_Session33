export const loadData = <T>(key: string, fallback: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : fallback;
};

export const saveData = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};
