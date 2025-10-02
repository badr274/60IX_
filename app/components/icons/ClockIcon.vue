<script setup lang="ts">
interface Props {
  size?: number | string;
  color?: string;
}

withDefaults(defineProps<Props>(), {
  size: 58,
  color: "var(--color-primary)",
});
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 58 58"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M29.3665 55.5729C44.0039 55.5729 55.8698 43.707 55.8698 29.0697C55.8698 14.4323 44.0039 2.56641 29.3665 2.56641C14.7292 2.56641 2.86328 14.4323 2.86328 29.0697C2.86328 43.707 14.7292 55.5729 29.3665 55.5729Z"
      :stroke="color"
      stroke-width="4.24052"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M26.4258 17.293V32.017H41.1498"
      :stroke="color"
      stroke-width="4.24052"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
