<template>
  <n-config-provider>
    <n-message-provider>
      <div>
        <NuxtRouteAnnouncer />
        <NuxtLayout></NuxtLayout>
        <NuxtPage />
      </div>
    </n-message-provider>
  </n-config-provider>
</template>
<style>
.no-scrollbar-x::-webkit-scrollbar {
  display: none;
}
.no-scrollbar-x {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.light-shadow {
  box-shadow: 0px 14.13px 98.92px 0px #0000001a;
}
.big-shadow {
  box-shadow: 0px 14.13px 77.72px 0px #0000001a;
}
.field-shadow {
  box-shadow: 0px 10.6px 42.39px 0px #0000001a;
}
</style>
