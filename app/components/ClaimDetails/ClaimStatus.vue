<script setup lang="ts">
import type { IClaimData } from "~/interfaces";
import UserTick from "../icons/UserTick.vue";
import CanceledTick from "../icons/CanceledTick.vue";
import DetailsBG from "../icons/DetailsBG.vue";
import SuccessTick from "../icons/SuccessTick.vue";

defineProps<{
  claimStatus: IClaimData["status"];
}>();
</script>

<template>
  <div class="claim-status flex flex-col items-center w-full space-y-6">
    <div class="relative w-full">
      <DetailsBG class="w-full h-60 sm:h-64 md:h-72" />

      <div
        class="w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full big-shadow flex items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
      >
        <UserTick v-if="claimStatus === 'used'" class="w-16 sm:w-18 md:w-20" />
        <CanceledTick
          v-if="claimStatus === 'canceled'"
          class="w-16 sm:w-18 md:w-20"
        />
        <SuccessTick
          v-if="claimStatus === 'new'"
          class="w-16 sm:w-18 md:w-20"
        />
      </div>
    </div>

    <h2
      v-if="claimStatus === 'used'"
      class="text-center font-bold text-lg sm:text-xl md:text-2xl my-2 sm:my-3 max-w-2xl"
    >
      This claim is currently <span class="text-active">used</span> and ready to
      use
    </h2>
    <h2
      v-else-if="claimStatus === 'canceled'"
      class="text-center font-bold text-lg sm:text-xl md:text-2xl my-2 sm:my-3 max-w-2xl"
    >
      This claim is <span class="text-danger">canceled</span> you have already
      used your discount code
    </h2>
    <h2
      v-else
      class="text-center font-bold text-lg sm:text-xl md:text-2xl my-2 sm:my-3 max-w-2xl"
    >
      Your discount Applied Successfully Waiting you on
      <span class="text-primary">Jane Doe</span>
    </h2>
  </div>
</template>
