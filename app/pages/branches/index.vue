<script setup lang="ts">
import BranchComponent from "~/components/BranchComponent.vue";
import BranchLocationModal from "~/components/modals/BranchLocationModal.vue";
import { branches } from "~/data";
import type { Branch } from "~/interfaces";

const showLocation = ref(false);
const selectedBranch = ref(undefined as undefined | Branch);
</script>
<template>
  <div class="container px-5 mx-auto sm:px-2 my-10 max-w-5xl">
    <h2 class="text-xl sm:text-2xl md:text-3xl mb-7 font-medium">
      All Branches
    </h2>
    <n-collapse
      ><BranchComponent
        v-for="(branch, idx) in branches"
        :key="idx"
        :name="String(idx + 1)"
        :branch="branch"
        @show-location="
          (b) => {
            selectedBranch = b;
            showLocation = true;
          }
        "
    /></n-collapse>
    <BranchLocationModal
      v-model:show="showLocation"
      :branch="selectedBranch"
      @cancel="showLocation = false"
    />
  </div>
</template>

<style>
.n-collapse-item:not(:first-child) {
  padding-top: 0 !important;
}
.n-collapse-item {
  border-radius: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  padding: 1rem;
  transition: all 0.3s ease;
}
.n-collapse-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.n-collapse
  .n-collapse-item
  .n-collapse-item__header
  .n-collapse-item__header-main {
  align-items: start !important;
  gap: 10px;
}
</style>
