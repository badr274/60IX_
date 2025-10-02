<script setup lang="ts">
import { ref } from "vue";

defineProps<{
  claimsTypes: string[];
}>();

let activeItem = ref("All");

const emits = defineEmits<{
  (e: "filterClaims", val: string): void;
}>();

const handleClick = (val: string) => {
  emits("filterClaims", val);
  activeItem.value = val;
};
</script>

<template>
  <div
    class="overflow-x-auto discounts-nav no-scrollbar-x sm:overflow-x-visible"
  >
    <ul
      class="flex items-center space-x-4 sm:space-x-5 md:space-x-6 lg:space-x-7 whitespace-nowrap sm:flex-wrap sm:justify-center"
    >
      <li
        v-for="(item, idx) in claimsTypes"
        :key="idx"
        @click="handleClick(item)"
        :class="[
          'px-4 py-1.5 text-sm transition duration-300 cursor-pointer rounded-lg shrink-0 sm:px-5 sm:py-2 md:py-2.5 md:px-6 sm:text-base',

          activeItem === item
            ? 'bg-primary text-white'
            : 'bg-accent hover:bg-primary hover:text-white',
        ]"
      >
        {{ item }}
      </li>
    </ul>
  </div>
</template>
