<script setup lang="ts">
import BackHeader from "~/components/BackHeader.vue";
import Btn from "~/components/Btn.vue";
import CheckedRoundedRegular from "~/components/icons/CheckedRoundedRegular.vue";
import CheckedRoundedSolid from "~/components/icons/CheckedRoundedSolid.vue";
import GetDiscountIcon from "~/components/icons/GetDiscountIcon.vue";

const discountFeatures = [
  "Over 300 Copilot uses per day",
  "Unlock GPT-4 & Claude 2",
  "Pro support from our team",
  "Early access to new features",
];

const router = useRouter();
const handleSubscribe = () => {
  router.push("/subscribe");
};
</script>

<template>
  <div class="container px-5 mx-auto sm:px-2 my-10">
    <BackHeader title="get discount" />
    <div
      class="container px-5 mx-auto sm:px-2 my-10 max-w-5xl flex flex-col items-center space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-14"
    >
      <div
        class="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full bg-[#F9F8FF] flex items-center justify-center"
      >
        <GetDiscountIcon class="w-14 sm:w-16 md:w-20" />
      </div>

      <h2
        class="text-center font-medium text-base sm:text-xl md:text-2xl lg:text-3xl my-2 sm:my-3 max-w-2xl leading-snug"
      >
        "<span class="text-primary">Unlock this offer!</span> You must subscribe
        to a package to get the discount."
      </h2>

      <div class="space-y-10 sm:space-y-12 md:space-y-16 lg:space-y-20 w-full">
        <div class="w-full">
          <ul
            class="space-y-3 sm:space-y-4 md:space-y-5 list-none text-sm sm:text-base md:text-lg bg-white rounded-lg p-4 sm:p-6 md:p-8 light-shadow w-full"
          >
            <li
              v-for="(feature, idx) in discountFeatures"
              :key="idx"
              class="flex items-center space-x-2 sm:space-x-3 flex-nowrap"
            >
              <CheckedRoundedRegular
                class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 shrink-0"
              />
              <span
                class="text-gray text-xs sm:text-sm md:text-base lg:text-lg leading-snug truncate"
              >
                {{ feature }}
              </span>
            </li>
          </ul>

          <div
            class="flex items-center justify-center space-x-2 sm:space-x-3 mt-5 sm:mt-7 md:mt-8 lg:mt-9 sm:mx-6 lg:mx-10 bg-[#F9F8FF] rounded-lg py-3 sm:py-4 md:py-5 px-2 sm:px-5 md:px-10 light-shadow"
          >
            <CheckedRoundedSolid
              class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 shrink-0"
            />
            <p
              class="text-xs sm:text-sm md:text-lg font-semibold leading-snug text-center"
            >
              Free 7-day trial, then <span class="font-bold">$39.99</span>/year
            </p>
          </div>
        </div>

        <Btn @click="handleSubscribe">Subscribe</Btn>
      </div>
    </div>
  </div>
</template>
