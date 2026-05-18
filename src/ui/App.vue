<script setup lang="ts">
import { ref } from "vue";
import RenderPanel from "./RenderPanel.vue";

const sample = `# Ada Lovelace
> Mathematician, first programmer.

## Experience
### Analytical Engine - 1843
- Wrote the first algorithm intended for a machine.
- Translated Menabrea's notes, tripled their length.

## Skills
- Mathematics, poetic science, stubbornness.
`;

const markdown = ref(sample);
</script>

<template>
  <div class="shell">
    <header class="brand">
      <span class="dot"></span>
      <h1>resume-builder</h1>
      <small>paste markdown, get a pdf you would actually send.</small>
    </header>
    <main class="grid">
      <section class="editor">
        <label for="md">Markdown</label>
        <textarea id="md" v-model="markdown" spellcheck="false"></textarea>
      </section>
      <RenderPanel :markdown="markdown" />
    </main>
  </div>
</template>

<style>
body { margin: 0; font-family: "Inter", system-ui, sans-serif; background: #f5f4ef; color: #1a1a1a; }
.shell { max-width: 1200px; margin: 0 auto; padding: 24px; }
.brand { display: flex; align-items: baseline; gap: 12px; margin-bottom: 16px; }
.brand h1 { margin: 0; font-size: 22px; }
.brand small { color: #777; }
.dot { width: 10px; height: 10px; background: #c0392b; border-radius: 50%; display: inline-block; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; min-height: 80vh; }
.editor { display: flex; flex-direction: column; }
.editor label { font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #777; margin-bottom: 6px; }
.editor textarea {
  flex: 1; font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px; padding: 12px; border: 1px solid #ddd; border-radius: 8px;
  background: #fff; resize: none;
}
</style>
