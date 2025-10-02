<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "vue-router";
import BackHeader from "~/components/BackHeader.vue";
import ClaimDetails from "~/components/ClaimDetails/ClaimDetails.vue";
import ClaimScanQr from "~/components/ClaimDetails/ClaimScanQr.vue";
import ClaimStatus from "~/components/ClaimDetails/ClaimStatus.vue";
import { claims } from "~/data";
import type { IClaimData } from "~/interfaces";
import ReasonModal from "~/components/modals/ReasonModal.vue";
import ReviewModal from "~/components/modals/ReviewModal.vue";

const route = useRoute();

const claimId = Number(route.params.claimId);
const targetClaim = claims.find((ele) => ele.id === claimId) as IClaimData;

const showReviewModal = ref(false);
const showReasonModal = ref(false);

const reviewData = ref<{ rating: number; reviewText: string } | null>(null);

function handleSubmitReview(payload: { rating: number; reviewText: string }) {
  reviewData.value = payload;
}

function handleSubmitReason(payload: { reasonText: string }) {
  console.log("Reason submitted:", { reason: payload.reasonText });
}
</script>

<template>
  <div class="container mx-auto sm:px-2 px-5 my-10">
    <BackHeader title="Claims Details" />

    <div class="max-w-5xl text-center mx-auto space-y-12">
      <ClaimStatus :claim-status="targetClaim.status" />
      <ClaimScanQr />
      <ClaimDetails
        :details="targetClaim"
        :reviewData="reviewData"
        @open-review-modal="showReviewModal = true"
        @open-reason-modal="showReasonModal = true"
      />
    </div>

    <ReviewModal
      v-model:show="showReviewModal"
      @submit-review="handleSubmitReview"
    />

    <ReasonModal
      v-model:show="showReasonModal"
      @submit-reason="handleSubmitReason"
    />
  </div>
</template>
