export default function formatDateString(dateString: string) {
  const date = new Date(dateString);
  return `
  ${date.toLocaleDateString("ru-RU")} ${date.toLocaleTimeString("ru-RU")}
  `;
}
