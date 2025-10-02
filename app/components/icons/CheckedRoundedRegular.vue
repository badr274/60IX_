<script setup lang="ts">
interface Props {
  size?: number | string;
  color?: string;
}

withDefaults(defineProps<Props>(), {
  size: 79,
  color: "var(--color-primary)",
});
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 79 79"
    fill="none"
  >
    <path
      d="M26.4375 40.8457L34.0894 48.4975C34.4522 48.8598 34.8895 49.1387 35.3709 49.315C35.8523 49.4912 36.3663 49.5606 36.8773 49.5182C37.3882 49.4759 37.8838 49.3228 38.3296 49.0697C38.7755 48.8166 39.1609 48.4695 39.4591 48.0524L54.6992 26.7148"
      :stroke="color"
      stroke-width="4.59252"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle
      cx="39.3833"
      cy="39.6723"
      r="36.7402"
      :stroke="color"
      stroke-width="4.23925"
    />
  </svg>
</template>
