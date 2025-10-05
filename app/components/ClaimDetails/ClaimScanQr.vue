<script setup lang="ts">
import { shallowRef } from "vue";
import { useQRCode } from "@vueuse/integrations/useQRCode";

const text = shallowRef("http://localhost:3000");

const qrcode = useQRCode(text);
</script>

<template>
  <div class="flex flex-col space-y-4 sm:space-y-5 items-center">
    <h3 class="text-base sm:text-lg md:text-xl font-medium text-center">
      Scan QR code or get ID number
    </h3>

    <NuxtImg
      :src="qrcode"
      alt="QR Code"
      format="webp"
      quality="80"
      sizes="sm:100vw md:400px"
      class="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-xl"
    />
  </div>
</template>
