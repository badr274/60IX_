<script setup lang="ts">
import QrCode from "./icons/QrCode.vue";
import CopyIcon from "./icons/CopyIcon.vue";
import RightArrowIcon from "./icons/RightArrowIcon.vue";
import LocationIcon from "./icons/LocationIcon.vue";
import type { Claim } from "~/interfaces";
import { useCopyService } from "~/composable/useCopyService";

defineProps<{
  claim: Claim;
}>();

const calcPriceAfterDiscount = (price: number, discount: number) => {
  return price - (price * discount) / 100;
};

const { copyService } = useCopyService();
const redmeeID = ref("15121545121");

const statusClasses: Record<string, string> = {
  used: "bg-active-light text-active",
  canceled: "bg-danger-light text-danger",
  new: "bg-primary-light text-primary",
};
</script>

<template>
  <div
    v-if="claim"
    class="flex flex-col p-3 space-y-3 bg-white light-shadow sm:p-4 rounded-xl claim-card"
  >
    <header class="flex items-center justify-between">
      <div
        class="text-xs flex items-center gap-1 sm:text-sm md:text-base text-primary"
      >
        <LocationIcon class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" /><span>{{
          claim.location
        }}</span>
      </div>
      <div
        :class="[
          'text-[10px] sm:text-xs md:text-sm py-1 px-2 sm:px-3 rounded-lg capitalize',
          statusClasses[claim.status] || '',
        ]"
      >
        {{ claim?.status }}
      </div>
    </header>

    <div class="border-[1.5px] border-[#eee] rounded-sm" />

    <div class="flex items-center justify-between gap-2">
      <h4 class="text-sm font-medium sm:text-base md:text-lg">
        {{ claim.title }}
      </h4>
      <div
        class="px-2 sm:px-3 py-1 text-[10px] sm:text-xs md:text-sm text-white rounded-lg discount bg-primary text-nowrap"
      >
        {{ claim.discount }}% OFF
      </div>
    </div>

    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-semibold line-through sm:text-sm text-gray">
        {{ claim.price.toFixed(2) }} SAR
      </span>
      <div
        class="text-sm font-semibold sm:text-base text-primary after-discount"
      >
        {{ calcPriceAfterDiscount(claim.price, claim.discount).toFixed(2) }} SAR
      </div>
    </div>

    <NuxtLink
      :to="`/${claim.id}`"
      class="flex items-center gap-0.5 text-xs capitalize sm:text-sm text-gray"
    >
      <span>show your details</span>
      <RightArrowIcon class="w-2.5 h-2.5 sm:w-3 sm:h-3" />
    </NuxtLink>
    <div v-if="claim.status === 'used'" class="flex flex-col gap-2">
      <div class="text-[12px] sm:text-sm">Used on 30 May 2025</div>

      <div class="flex flex-1 items-end justify-between gap-2 actions mt-1">
        <button
          class="flex items-center gap-1 px-3 py-1 text-xs border rounded-lg cursor-pointer w-auto sm:text-sm border-secondary hover:bg-accent"
        >
          <QrCode class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          <span>View QR</span>
        </button>
        <button
          @click="copyService(redmeeID, 'Redmee ID copied to clipboard')"
          class="flex items-center gap-1 px-3 py-1 text-xs border rounded-lg cursor-pointer w-auto sm:text-sm border-secondary hover:bg-accent"
        >
          <CopyIcon class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          <span>Copy ID</span>
        </button>
      </div>
    </div>

    <div
      v-else-if="claim.status === 'new'"
      class="flex flex-1 items-end justify-between gap-2 actions"
    >
      <button
        class="flex items-center gap-1 px-3 py-1 text-xs border rounded-lg cursor-pointer w-auto sm:text-sm border-secondary hover:bg-accent"
      >
        <QrCode class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        <span>View QR</span>
      </button>
      <button
        @click="copyService(redmeeID, 'Redmee ID copied to clipboard')"
        class="flex items-center gap-1 px-3 py-1 text-xs border rounded-lg cursor-pointer w-auto sm:text-sm border-secondary hover:bg-accent"
      >
        <CopyIcon class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
        <span>Copy ID</span>
      </button>
    </div>

    <div
      v-else-if="claim.status === 'canceled'"
      class="flex flex-col gap-1 flex-1 justify-end"
    >
      <strong class="text-sm font-medium sm:text-base">Reason</strong>
      <span class="text-[11px] text-gray sm:text-xs font-semibold">
        I don't like it
      </span>
    </div>
  </div>
</template>
