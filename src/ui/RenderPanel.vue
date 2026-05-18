<script setup lang="ts">
import { ref, watch } from "vue";

const props = defineProps<{ markdown: string }>();
const pdfUrl = ref<string | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);

async function render() {
  loading.value = true;
  error.value = null;
  try {
    const res = await fetch("/api/render", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ markdown: props.markdown })
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(body.error ?? "render failed");
    }
    const blob = await res.blob();
    if (pdfUrl.value) URL.revokeObjectURL(pdfUrl.value);
    pdfUrl.value = URL.createObjectURL(blob);
  } catch (e) {
    error.value = (e as Error).message;
  } finally {
    loading.value = false;
  }
}

watch(() => props.markdown, () => { error.value = null; });
</script>

<template>
  <section class="panel">
    <div class="bar">
      <button :disabled="loading" data-testid="render-btn" @click="render">
        {{ loading ? "rendering..." : "render pdf" }}
      </button>
      <a v-if="pdfUrl" :href="pdfUrl" download="resume.pdf" data-testid="download-link">download</a>
    </div>
    <p v-if="error" class="err">{{ error }}</p>
    <iframe v-if="pdfUrl" :src="pdfUrl" data-testid="pdf-frame"></iframe>
    <div v-else class="empty">press render to see your resume.</div>
  </section>
</template>

<style scoped>
.panel { display: flex; flex-direction: column; gap: 8px; }
.bar { display: flex; gap: 8px; align-items: center; }
button {
  background: #1a1a1a; color: #fdfcf8; border: 0; padding: 10px 14px;
  font-weight: 600; border-radius: 6px; cursor: pointer; letter-spacing: 0.5px;
}
button:disabled { opacity: 0.5; cursor: progress; }
a { color: #c0392b; font-weight: 600; }
iframe { flex: 1; width: 100%; min-height: 70vh; border: 1px solid #ddd; border-radius: 8px; background: #fff; }
.empty { flex: 1; display: grid; place-items: center; color: #999; border: 1px dashed #ccc; border-radius: 8px; }
.err { color: #c0392b; margin: 0; }
</style>
