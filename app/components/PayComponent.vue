<script setup lang="ts">
defineProps<{
  item: { label: string; value: string };
}>();
</script>

<template>
  <n-radio
    :value="item.value"
    class="custom-radio rounded-lg px-2 sm:px-4 md:px-6 py-3 md:py-5 light-shadow w-full cursor-pointer text-sm sm:text-base md:text-lg lg:text-xl font-medium items-center"
  >
    <div class="flex items-center space-x-2 sm:space-x-3" dir="ltr">
      <NuxtImg
        :src="`/images/${item.value}.png`"
        :alt="item.label"
        width="40"
        height="40"
        class="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain shrink-0"
        format="webp"
        loading="lazy"
      />
      <span class="text-gray-800 font-medium break-words">
        {{ item.label }}
      </span>
    </div>
  </n-radio>
</template>

<style scoped>
.n-radio {
  --n-dot-color-active: var(--color-primary) !important;
  --n-box-shadow-active: inset 0 0 0 1px var(--color-primary) !important;
  --n-box-shadow-focus: inset 0 0 0 1px var(--color-primary),
    0 0 0 2px var(--color-danger-light) !important;
  --n-box-shadow-hover: inset 0 0 0 1px var(--color-primary) !important;
}
.n-radio.n-radio--checked {
  @apply border md:border-2 border-primary;
}
</style>
