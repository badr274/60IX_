<script setup lang="ts">
interface Props {
  size?: number;
  color?: string;
}
withDefaults(defineProps<Props>(), {
  size: 68,
  color: "var(--color-primary)",
});
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 68 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M34.0617 37.9516C38.8809 37.9516 42.7875 34.0449 42.7875 29.2258C42.7875 24.4067 38.8809 20.5 34.0617 20.5C29.2426 20.5 25.3359 24.4067 25.3359 29.2258C25.3359 34.0449 29.2426 37.9516 34.0617 37.9516Z"
      :stroke="color"
      stroke-width="5.29907"
    />
    <path
      d="M10.6164 24.1312C16.126 -0.0884269 52.008 -0.060459 57.4896 24.1592C60.7058 38.3666 51.8682 50.3925 44.1212 57.8318C38.4998 63.2575 29.6062 63.2575 23.9568 57.8318C16.2378 50.3925 7.40018 38.3386 10.6164 24.1312Z"
      :stroke="color"
      stroke-width="5.29907"
    />
  </svg>
</template>
