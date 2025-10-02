<script setup lang="ts">
const props = defineProps<{
  title: string;
}>();

const show = defineModel<boolean>("show");

const emits = defineEmits<{
  (e: "cancel"): void;
  (e: "confirm"): void;
}>();

function cancel() {
  emits("cancel");
}

function confirm() {
  emits("confirm");
}
</script>

<template>
  <n-modal
    v-model:show="show"
    preset="card"
    :title="props.title"
    :mask-closable="true"
    class="rounded-xl overflow-hidden w-[95%] max-w-lg sm:w-[90%] md:w-[70%] lg:w-[600px]"
  >
    <div class="flex flex-col items-center space-y-6 mt-5 w-full">
      <slot />
    </div>

    <template #action>
      <div class="flex items-center justify-between gap-12 w-full mt-3">
        <button
          class="w-full sm:w-auto py-3 px-6 sm:px-10 rounded-lg bg-accent font-semibold"
          @click="cancel"
        >
          Cancel
        </button>
        <button
          class="w-full sm:w-auto py-3 px-6 sm:px-10 rounded-lg bg-primary text-white font-semibold"
          @click="confirm"
        >
          Save
        </button>
      </div>
    </template>
  </n-modal>
</template>

<style>
.n-card > .n-card__action {
  background-color: transparent;
}
.n-card > .n-card-header .n-card-header__close {
  display: none;
}
.n-card > .n-card-header,
.n-card > .n-card__content {
  @apply pb-0 sm:pb-2 md:pb-3;
}
.n-card > .n-card-header .n-card-header__main {
  @apply text-center w-full text-xl sm:text-2xl font-semibold;
}
</style>
