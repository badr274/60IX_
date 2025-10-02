<script setup lang="ts">
import { useRoute } from "vue-router";
import { computed } from "vue";
import { branches } from "~/data";
import { GoogleMap, Marker } from "vue3-google-map";

const route = useRoute();
const branchId = Number(route.params.id);
const branch = branches.find((b) => b.id === branchId);

const center = computed(() => ({
  lat: branch?.details.lat || 24.7136,
  lng: branch?.details.lng || 46.6753,
}));

const markerPosition = ref(center.value);

const config = useRuntimeConfig();
</script>

<template>
  <div class="container mx-auto p-4">
    <h1 class="text-xl font-bold mb-4">{{ branch?.name }} Location</h1>
    <GoogleMap
      :api-key="config.public.googleMapsApiKey"
      style="width: 100%; height: 80vh"
      :center="center"
      :zoom="15"
      language="en"
      :options="{ position: center, draggable: true }"
    >
      <Marker
        :options="{ position: markerPosition, draggable: true }"
        @dragend="
          (e) => {
            const lat = e?.latLng?.lat?.() ?? markerPosition.lat;
            const lng = e?.latLng?.lng?.() ?? markerPosition.lng;
            markerPosition = { lat, lng };
            console.log('Marker dragged to:', markerPosition);
          }
        "
      />
    </GoogleMap>

    <button
      @click="$router.back()"
      class="mt-4 px-4 py-2 bg-gray-500 text-white rounded"
    >
      Back
    </button>
  </div>
</template>
