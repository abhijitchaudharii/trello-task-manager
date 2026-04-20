export const getRandomColor = () => {
  const colors = [
    "#4f46e5",
    "#0ea5e9",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};
