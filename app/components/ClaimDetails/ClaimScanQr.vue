<script setup lang="ts">
import BigQrCode from "../icons/BigQrCode.vue";
</script>

<template>
  <div class="flex flex-col space-y-4 sm:space-y-5 items-center">
    <h3 class="text-base sm:text-lg md:text-xl font-medium text-center">
      Scan qr code or get id number
    </h3>
    <BigQrCode class="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32" />
  </div>
</template>
