<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const chats = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
  ],
])

const actions = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'New chat',
      icon: 'i-lucide-plus',
    },
    {
      label: 'Search',
      icon: 'i-lucide-search',
    },
  ],
])

definePageMeta({
  layout: 'sidebar',
});
</script>

<template>
  <UDashboardPanel id="chat" resizable :ui="{
    body: 'sm:p-0 p-0'
  }
    ">
    <template #header>
      <UDashboardNavbar title="AI Tutor">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>
        </template>

      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="flex flex-row h-full">
        <div class="flex flex-col border-r border-default w-100 p-6">
          <h1 class="text-2xl font-bold mb-2">Chats</h1>

          <UNavigationMenu orientation="vertical" :items="actions" />

          <USeparator class="my-4" />

          <div class="overflow-y-auto">
            <UNavigationMenu orientation="vertical" :items="chats" />
          </div>
        </div>

        <UContainer>
          <h1>sup</h1>

          <UChatPrompt variant="subtle">
            <UChatPromptSubmit />
          </UChatPrompt>
        </UContainer>
      </div>
    </template>
  </UDashboardPanel>
</template>
