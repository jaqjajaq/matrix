<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

definePageMeta({
  layout: 'sidebar',
});

</script>

<template>
  <UDashboardPanel id="home" resizable>
    <template #header>
      <UDashboardNavbar title="Home">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>
        </template>

      </UDashboardNavbar>
    </template>
    <template #body>
      <h1>dashboaryd</h1>
    </template>
    
  </UDashboardPanel>

</template>
