<script setup lang="ts">
import type { IClaimData } from "~/interfaces";
import CopyIcon from "../icons/CopyIcon.vue";
import MapIcon from "../icons/MapIcon.vue";
import StarIcon from "../icons/StarIcon.vue";
import { useCopyService } from "~/composable/useCopyService";
import Btn from "../Btn.vue";
defineProps<{
  details: IClaimData;
  reviewData: { rating: number; reviewText: string } | null;
}>();

defineEmits<{
  (e: "open-review-modal"): void;
  (e: "open-reason-modal"): void;
}>();

const { copyService } = useCopyService();
const redmeeID = ref("15121545121");
</script>

<template>
  <div class="details mt-5 space-y-4 flex flex-col">
    <div
      class="box bg-[#F9F8FF] p-3 sm:p-4 md:p-5 rounded-xl shadow-lg flex flex-col space-y-5 flex-1"
    >
      <div class="flex items-center justify-between">
        <div class="name text-gray text-base sm:text-lg md:text-lg">
          Service
        </div>
        <div class="value font-medium text-lg sm:text-xl md:text-xl">
          {{ details.title }}
        </div>
      </div>
      <div class="flex items-center justify-between">
        <div class="name text-gray text-base sm:text-lg md:text-lg">Price</div>
        <div class="value font-medium text-lg sm:text-xl md:text-xl">
          {{ calcPriceAfterDiscount(details.price, details.discount) }} EGP
        </div>
      </div>
      <div class="flex items-center justify-between">
        <div class="name text-gray text-base sm:text-lg md:text-lg">Status</div>
        <div
          :class="`value font-medium text-lg sm:text-xl md:text-xl capitalize ${
            details.status === 'used'
              ? 'text-active'
              : details.status === 'canceled'
              ? 'text-danger'
              : details.status === 'new'
              ? 'text-primary'
              : ''
          }`"
        >
          {{ details.status }}
        </div>
      </div>
      <div class="flex items-center justify-between">
        <div class="name text-gray text-base sm:text-lg md:text-lg">
          Distance
        </div>
        <div class="value font-medium text-lg sm:text-xl md:text-xl">
          2.5 km
        </div>
      </div>
    </div>

    <div
      class="box bg-[#F9F8FF] p-3 sm:p-4 md:p-5 rounded-xl shadow-lg flex items-center justify-between"
    >
      <div class="flex flex-col gap-1 items-start">
        <div class="name text-gray text-base sm:text-lg md:text-lg">
          Redmee ID
        </div>
        <div class="value font-medium text-lg sm:text-xl md:text-xl">
          {{ redmeeID }}
        </div>
      </div>
      <CopyIcon
        @click="copyService(redmeeID, 'Redmee ID copied to clipboard')"
        class="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 cursor-pointer"
        color="var(--color-primary)"
      />
    </div>

    <div
      class="box bg-[#F9F8FF] p-3 sm:p-4 md:p-5 rounded-xl shadow-lg flex items-center justify-between"
    >
      <div class="flex flex-col gap-1 items-start">
        <div class="name text-gray text-base sm:text-lg md:text-lg">
          Location
        </div>
        <div class="value font-medium text-lg sm:text-xl md:text-xl">
          Ahmed Maher
        </div>
      </div>
      <MapIcon
        class="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 cursor-pointer"
        color="var(--color-primary)"
      />
    </div>
    <div
      v-if="details.status === 'canceled'"
      class="box bg-[#F9F8FF] p-3 sm:p-4 md:p-5 rounded-xl shadow-lg flex items-center justify-between"
    >
      <div class="flex flex-col gap-1 items-start">
        <div class="name text-gray text-base sm:text-lg md:text-lg">Reason</div>
        <div class="value font-medium text-lg sm:text-xl md:text-xl">
          I don't like this service
        </div>
      </div>
    </div>
    <div
      v-if="details.status !== 'canceled' && reviewData?.reviewText"
      class="box bg-[#F9F8FF] p-3 sm:p-4 md:p-5 rounded-xl shadow-lg flex items-center justify-between"
    >
      <div class="flex flex-col gap-1 items-start">
        <div class="name text-gray text-base sm:text-lg md:text-lg">Review</div>
        <div class="value font-medium text-lg sm:text-xl md:text-xl">
          {{ reviewData?.reviewText }}
        </div>
      </div>
      <div
        class="flex items-center gap-2 text-lg sm:text-xl md:text-xl font-medium rounded-2xl border-[2px] sm:border-[2.5px] border-primary py-0.5 px-2 sm:py-1 sm:px-3"
      >
        <StarIcon class="w-4 h-4 sm:w-5 sm:h-5" />
        <span>
          {{ reviewData?.rating }}
        </span>
      </div>
    </div>

    <Btn
      v-if="details.status === 'used' && !reviewData?.reviewText"
      @click="$emit('open-review-modal')"
    >
      Add Review</Btn
    >
    <Btn v-if="details.status === 'new'" @click="$emit('open-reason-modal')">
      Cancel</Btn
    >
  </div>
</template>
