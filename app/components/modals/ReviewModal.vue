<script setup lang="ts">
import { ref } from "vue";
import BaseModal from "./BaseModal.vue";
import { useMessage } from "naive-ui";

const message = useMessage();
const show = defineModel<boolean>("show");

const emits = defineEmits<{
  (e: "submitReview", payload: { rating: number; reviewText: string }): void;
}>();

const rating = ref(0);
const reviewText = ref("");

function handleConfirm() {
  if (rating.value === 0 || reviewText.value.trim() === "") {
    message.error("Please provide both rating and review text.");
    return;
  }
  emits("submitReview", { rating: rating.value, reviewText: reviewText.value });
  message.success("Review submitted successfully!");
  rating.value = 0;
  reviewText.value = "";
  show.value = false;
}

function handleCancel() {
  rating.value = 0;
  reviewText.value = "";
  show.value = false;
}
</script>

<template>
  <BaseModal
    v-model:show="show"
    title="Add Review"
    @confirm="handleConfirm"
    @cancel="handleCancel"
  >
    <n-rate
      v-model:value="rating"
      clearable
      allow-half
      color="#B7B7BA"
      :size="26"
      :count="5"
    />
    <textarea
      v-model="reviewText"
      placeholder="Add Your Review"
      class="p-3 text-base sm:text-lg field-shadow resize-none h-24 sm:h-28 w-full rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary"
    />
  </BaseModal>
</template>
