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

const collapsed = ref(false)

definePageMeta({
  layout: 'sidebar',
});
</script>

<template>
  <UDashboardPanel id="chat" resizable 
    :ui="{
      body: 'sm:p-0 p-0'
    }"
  >
    <template #header>
      <!-- Header Navbar -->
      <UDashboardNavbar title="AI Tutor">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>

          <!-- Mobile Slideover for Chat History -->
          <USlideover title="Chats" close-icon="i-lucide-arrow-right">
            <UButton variant="soft" color="neutral" icon="i-lucide-messages-square" class="sm:hidden ml-2" />

            <template #body>
              <UNavigationMenu orientation="vertical" :items="actions" />
              <USeparator class="py-4" />
              <UNavigationMenu orientation="vertical" :items="chats" />
            </template>
          </USlideover>
        </template>

      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="flex flex-row h-full">

        <TutorSidebar :actions="actions" :chats="chats" />

        <!-- Chat Interface -->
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
