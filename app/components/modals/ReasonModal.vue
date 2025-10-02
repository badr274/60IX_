<script setup lang="ts">
import { ref } from "vue";
import BaseModal from "./BaseModal.vue";
import { useMessage } from "naive-ui";

const show = defineModel<boolean>("show");
const message = useMessage();
const emits = defineEmits<{
  (e: "submitReason", payload: { reasonText: string }): void;
}>();

const reasonText = ref("");

function handleConfirm() {
  if (reasonText.value.trim() === "") {
    message.error("Reason cannot be empty.");
    return;
  }
  emits("submitReason", { reasonText: reasonText.value });
  message.success("Reason submitted successfully!");
  reasonText.value = "";
  show.value = false;
}

function handleCancel() {
  reasonText.value = "";
  show.value = false;
}
</script>

<template>
  <BaseModal
    v-model:show="show"
    title="Add Your Reason"
    @confirm="handleConfirm"
    @cancel="handleCancel"
  >
    <textarea
      v-model="reasonText"
      placeholder="Add Your Reason"
      class="p-3 text-base sm:text-lg field-shadow resize-none h-24 sm:h-28 w-full rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary"
    />
  </BaseModal>
</template>
