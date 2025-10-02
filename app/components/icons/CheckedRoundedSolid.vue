<script setup lang="ts">
interface Props {
  size?: number | string;
  color?: string;
}

withDefaults(defineProps<Props>(), {
  size: 68,
  color: "var(--color-primary)",
});
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 68 68"
    fill="none"
  >
    <circle cx="34.1311" cy="34.4201" r="33.5607" :fill="color" />
    <path
      d="M18.2344 33.1599L28.8325 45.2721L50.0288 25.5898"
      stroke="white"
      stroke-width="9.08411"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
