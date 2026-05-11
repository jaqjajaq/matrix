<script setup lang="ts">
definePageMeta({
  layout: 'sidebar',
});

const categories = await queryCollection('resource_categories').all()
</script>

<template>
  <UDashboardPanel id="resources">
    <template #header>
      <UDashboardNavbar title="Resources">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>
        </template>

      </UDashboardNavbar>
    </template>

    <template #body>
      <h1 class="text-4xl font-bold">Resource Hub</h1>
      <USeparator />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <template
          v-for="(category, index) in categories"
          v-bind="category"
        >
          <NuxtLink :to="'/app' + category.path" class="flex-1">
            <div class="
              flex flex-col justify-center items-center 
              p-4 border border-default rounded-md h-80
              hover:bg-muted transition-colors duration-200
            ">
              <UIcon :name="category.icon" class="size-24 mb-4" />
              <h1 class="text-3xl text-center font-bold">{{ category.title }}</h1>
              <h2 class="text-center">{{ category.description }}</h2>
            </div>
          </NuxtLink>
        </template>
      </div>
    </template>
  </UDashboardPanel>
</template>
