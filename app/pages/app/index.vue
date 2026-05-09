<script setup lang="ts">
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
      <div class="
        rounded-4xl
        p-8 h-64 
        flex flex-col 
        bg-linear-to-r from-primary/30 to-secondary/50
      ">
        <h1 class="text-4xl font-bold mt-auto">Welcome back, boi!</h1>
        <h2 class="text-default/80">Continue learning</h2>
      </div>
    </template>
    
  </UDashboardPanel>

</template>
