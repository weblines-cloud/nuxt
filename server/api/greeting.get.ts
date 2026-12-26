export default defineEventHandler((event) => {
  const { greeting } = useRuntimeConfig(event);
  const name = String(getQuery(event).name || "world").slice(0, 50);
  return { greeting: `${greeting}, ${name}!` };
});
