<script setup lang="ts">
interface Props {
  size?: number | string;
  color?: string;
}

withDefaults(defineProps<Props>(), {
  size: 49,
  color: "var(--color-secondary)",
});
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 49 49"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19.2664 12.0898L7.04688 24.3094L19.2664 36.529"
      :stroke="color"
      stroke-width="2.1"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M41.2712 24.3086H7.39062"
      :stroke="color"
      stroke-width="2.1"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
