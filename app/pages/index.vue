<script setup lang="ts">
import DiscountsNav from "~/components/DiscountsNav.vue";
import type { IClaimData } from "~/interfaces";
import { ref } from "vue";
import { claims, claimsStatus } from "~/data";
import ClaimCard from "~/components/claimCard.vue";

const filteredClaims = ref<IClaimData[]>(claims);
const handleFilter = (val: string) => {
  if (val === "All") {
    filteredClaims.value = [...claims];
  } else {
    filteredClaims.value = claims.filter(
      (ele) => ele.status === val.toLowerCase()
    );
  }
};
</script>

<template>
  <div class="container px-5 mx-auto sm:px-2 my-10">
    <BackHeader title="discount" />
    <DiscountsNav :claims-types="claimsStatus" @filter-claims="handleFilter" />
    <div class="grid grid-cols-12 gap-4 my-5" v-if="filteredClaims.length > 0">
      <ClaimCard
        v-for="claim in filteredClaims"
        :key="claim.id"
        :claim="claim"
        class="col-span-12 sm:col-span-6 xl:col-span-4 2xl:col-span-3"
      />
    </div>
    <div v-else class="my-5 text-3xl font-bold text-center">
      There is no data found
    </div>
  </div>
</template>
