<script setup lang="ts">
import type { Branch } from "~/interfaces";
import BranchIcon from "./icons/BranchIcon.vue";
import ClockIcon from "./icons/ClockIcon.vue";
import LocationIcon from "./icons/LocationIcon.vue";
import CallIcon from "./icons/CallIcon.vue";
defineProps<{
  branch: Branch;
}>();

const emit = defineEmits(["show-location"]);
function goToLocation(branch: Branch) {
  emit("show-location", branch);
}
</script>

<template>
  <n-collapse-item class="p-4 rounded-xl">
    <template #arrow><BranchIcon class="w-7 h-7" /></template>
    <template #header-extra>
      <span
        :class="[
          'px-2 py-1 rounded-full text-xs sm:text-sm font-semibold',
          branch.open
            ? 'bg-active-light text-active'
            : 'bg-primary-light text-primary',
        ]"
      >
        {{ branch.open ? "Open Now" : "Closed Now" }}
      </span>
    </template>

    <template #header>
      <div class="flex flex-col gap-1">
        <div class="text-base font-medium sm:text-lg md:text-xl">
          {{ branch.name }}
        </div>
        <span class="text-xs text-gray-400 sm:text-sm">{{
          branch.region
        }}</span>
      </div>
    </template>

    <div class="space-y-5">
      <div
        class="relative w-full h-48 overflow-hidden sm:h-60 md:h-72 lg:h-80 rounded-2xl"
      >
        <NuxtImg
          :src="branch.details.thumbnail"
          alt="thumbnail"
          class="object-cover w-full h-full"
          format="webp"
          quality="80"
          sizes="sm:100vw md:800px lg:1000px"
        />

        <div class="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

        <span
          class="bg-primary text-white text-[10px] sm:text-sm text-xs px-3 py-2 rounded absolute bottom-3 left-3"
        >
          {{ branch.details.branchType }}
        </span>
      </div>

      <div>
        <h4 class="mb-3 text-base font-semibold sm:text-xl">
          About Our Branch
        </h4>
        <p class="text-xs text-gray sm:text-sm md:text-base">
          {{ branch.details.desc }}
        </p>
      </div>

      <div class="flex gap-2 overflow-x-auto no-scrollbar">
        <NuxtImg
          v-for="(img, idx) in branch.details.images"
          :key="idx"
          :src="img"
          alt="branch image"
          class="object-cover w-16 h-16 rounded sm:w-20 sm:h-20 md:w-24 md:h-24"
          format="webp"
          quality="75"
        />
      </div>

      <div>
        <h3
          class="flex items-center justify-between gap-2 mb-3 font-semibold sm:text-xl"
        >
          Working Hours
          <span
            :class="[
              branch.open ? 'text-active' : 'text-primary',
              'text-xs sm:text-sm font-bold',
            ]"
          >
            • {{ branch.open ? "Open Now" : "Closed Now" }}
          </span>
        </h3>
        <ul class="flex flex-wrap gap-2 text-xs sm:text-sm">
          <li
            v-for="(date, idx) in branch.details.workingHours"
            :key="idx"
            class="flex gap-2 p-3 bg-accent rounded-lg sm:p-3"
          >
            <ClockIcon class="w-5 h-5" />
            <div class="flex flex-col gap-1.5">
              <span class="font-medium text-gray">{{ date.day }}</span>
              <span>{{ date.from }} - {{ date.to }}</span>
            </div>
          </li>
        </ul>
      </div>

      <div class="p-3 bg-white rounded-lg light-shadow flex gap-2">
        <LocationIcon class="w-6 h-6" />
        <div>
          <h3
            class="flex items-center gap-2 mb-1 text-sm font-semibold sm:text-base md:text-lg"
          >
            Address
          </h3>
          <p class="text-xs text-gray sm:text-sm md:text-base">
            {{ branch.details.address }}
          </p>
        </div>
      </div>

      <div class="p-3 bg-white rounded-lg light-shadow flex gap-2">
        <CallIcon class="w-6 h-6" />
        <div>
          <h3
            class="flex items-center gap-2 mb-1 text-sm font-semibold sm:text-base md:text-lg"
          >
            Contact
          </h3>
          <a
            :href="`https://mail.google.com/mail/?view=cm&fs=1&to=${branch.details.contact}`"
            class="text-xs sm:text-sm md:text-base text-gray hover:underline break-all cursor-pointer"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ branch.details.contact }}
          </a>
        </div>
      </div>

      <button
        @click="goToLocation(branch)"
        class="w-full px-4 py-2 mt-2 font-medium text-white bg-primary sm:w-auto text-sm sm:text-base rounded-xl"
      >
        Location on map
      </button>
    </div>
  </n-collapse-item>
</template>
