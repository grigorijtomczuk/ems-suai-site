export default defineEventHandler((event) => {
  console.log(`Новый запрос: ${getRequestURL(event)} ${event.method}`);
});
