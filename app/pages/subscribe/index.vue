<script setup lang="ts">
import Btn from "~/components/Btn.vue";

const paymentMethods = [
  { label: "Payment by Mastercard", value: "mastercard" },
  { label: "Payment by Visa", value: "visa" },
  { label: "Payment via  PayPal", value: "paypal" },
  { label: "Payment by Apple Pay", value: "apple" },
];
const value = ref(null);
</script>
<template>
  <div class="container px-5 mx-auto sm:px-2 my-10">
    <BackHeader title="subscribe" />
    <div
      class="px-5 mx-auto sm:px-2 my-10 max-w-5xl flex flex-col items-center space-y-12 sm:space-y-16 md:space-y-24 lg:space-y-32"
    >
      <n-radio-group
        v-model:value="value"
        name="radiogroup"
        dir="rtl"
        class="flex flex-col space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7 mx-auto mt-10 w-full"
      >
        <PayComponent
          v-for="(item, idx) in paymentMethods"
          :key="idx"
          :item="item"
          class="flex justify-between"
        />
      </n-radio-group>
      <Btn>Continue</Btn>
    </div>
  </div>
</template>
