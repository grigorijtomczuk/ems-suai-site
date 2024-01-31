export default defineEventHandler((event) => {
  return {
    method: event.method,
    path: event.path,
    headers: event.headers,
    params: event.context.params,
  };
});
