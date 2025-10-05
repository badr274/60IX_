<script setup lang="ts">
import { ref, watch } from "vue";
import { useRuntimeConfig } from "#imports";
import type { Branch } from "~/interfaces";
import Btn from "../Btn.vue";

// Import Google Maps components

const props = defineProps<{ branch: Branch | undefined }>();
const show = defineModel<boolean>("show");
const config = useRuntimeConfig();

const markerPosition = ref({
  lat: props.branch?.details.lat || 24.7136,
  lng: props.branch?.details.lng || 46.6753,
});

const mapRef = ref<any>(null);
const autocompleteRef = ref<any>(null);
const selectedPlace = ref<any>(null);

watch(
  () => props.branch,
  (branch) => {
    if (branch) {
      markerPosition.value = {
        lat: branch.details.lat,
        lng: branch.details.lng,
      };
    }
  },
  { immediate: true }
);

// @ts-ignore
function handleDragEnd(e: google.maps.MapMouseEvent) {
  if (!e.latLng) return;
  markerPosition.value = { lat: e.latLng.lat(), lng: e.latLng.lng() };
}

// @ts-ignore
// function setPlace(place: google.maps.places.PlaceResult) {
//   console.log(place);
//   if (!place.geometry?.location) return;
//   markerPosition.value = {
//     lat: place.geometry.location.lat(),
//     lng: place.geometry.location.lng(),
//   };
//   selectedPlace.value = place;
// }

function closeModal() {
  show.value = false;
}
</script>

<template>
  <n-modal
    v-model:show="show"
    preset="card"
    :title="props.branch ? props.branch.name + ' Location' : 'Location'"
    class="rounded-xl overflow-hidden w-[95%] max-w-5xl sm:w-[90%] md:w-[80%] lg:w-[70%]"
    :mask-closable="true"
  >
    <div
      v-if="props.branch"
      class="flex flex-col space-y-4 mt-5 w-full relative"
    >
      <!-- <GMapAutocomplete
        ref="autocompleteRef"
        placeholder="Search for a location..."
        :options="{
          bounds: { north: 24.8, south: 24.6, east: 46.8, west: 46.6 },
          strictBounds: false,
        }"
        @place_changed="setPlace"
        class="absolute top-2 left-1/2 transform -translate-x-1/2 w-1/3 z-20 p-3 text-base sm:text-lg bg-white rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary"
      /> -->

      <GMapMap
        ref="mapRef"
        :center="markerPosition"
        :zoom="15"
        :map-type-id="'roadmap'"
        style="width: 100%; height: 70vh"
        :options="{ disableDefaultUI: false }"
      >
        <GMapMarker
          :position="markerPosition"
          :draggable="true"
          @dragend="handleDragEnd"
        />
      </GMapMap>
    </div>

    <template #action>
      <div class="flex justify-end gap-4 mt-4">
        <Btn
          @click="closeModal"
          class="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg"
        >
          Close
        </Btn>
      </div>
    </template>
  </n-modal>
</template>
