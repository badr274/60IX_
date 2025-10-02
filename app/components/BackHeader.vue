<script setup lang="ts">
import BackArrow from "./icons/BackArrow.vue";

defineProps<{
  title: string;
}>();
const router = useRouter();
</script>
<template>
  <h1
    class="text-xl cursor-pointer capitalize font-bold my-4 sm:text-2xl md:text-3xl flex items-center gap-1 md:gap-2"
    @click="router.go(-1)"
  >
    <BackArrow
      class="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-10 xl-h-10"
    />
    <span>{{ title }}</span>
  </h1>
</template>
