<script setup lang="ts">
const count = ref(0);
const { data } = await useFetch("/api/greeting", { query: { name: "Weblines" } });
</script>

<template>
  <main>
    <h1>Nuxt on Weblines</h1>
    <p>Rendered on the server, then hydrated in the browser.</p>
    <p>{{ data?.greeting }}</p>
    <button type="button" @click="count++">Clicked {{ count }} times</button>
  </main>
</template>

<style>
body { font-family: system-ui, sans-serif; margin: 0; background: #0b1210; color: #e6f2ec; }
main { max-width: 40rem; margin: 4rem auto; padding: 0 1.5rem; }
h1 { color: #25e07a; }
button { font: inherit; padding: 0.5rem 1rem; border-radius: 0.5rem; border: 1px solid #25e07a; background: transparent; color: inherit; cursor: pointer; }
</style>
