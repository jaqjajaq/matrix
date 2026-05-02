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

const isCollapsed = ref(false)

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
        <div class="flex flex-col border-r border-default" :class="isCollapsed ? 'flex flex-col items-center py-6 w-16' : 'p-6 w-100'">
          <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold" v-if="!isCollapsed">Chats</h1>

            <UTooltip 
              text="Open chat history"
              :content="{
                side: 'right',
              }"
            >
              <UButton 
                variant="ghost"
                color="neutral"
                icon="i-lucide-menu"
                @click="isCollapsed = !isCollapsed"
              />
            </UTooltip>
            
          </div>
          
          <UNavigationMenu 
            tooltip 
            orientation="vertical"
            :collapsed="isCollapsed" 
            :items="actions"
            :ui="isCollapsed ? {
              linkLeadingIcon: 'text-default',
            } : {}"
          />

          <USeparator class="my-4" v-if="!isCollapsed" />

          <div class="overflow-y-auto" v-if="!isCollapsed">
            <UNavigationMenu orientation="vertical" :collapsed="isCollapsed" :items="chats" />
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
