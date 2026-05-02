<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const collapsed = ref(false);

defineProps<{
  actions: NavigationMenuItem[][],
  chats: NavigationMenuItem[][],
}>()
</script>

<template>
    <div class="hidden sm:flex flex-col border-r border-default"
        :class="collapsed ? 'flex flex-col items-center py-6 w-20' : 'p-6 w-100'">
        <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold" v-if="!collapsed">Chats</h1>

            <UTooltip text="Open chat history" :content="{
                side: 'right',
            }">
                <UButton variant="ghost" color="neutral" icon="i-lucide-menu" @click="collapsed = !collapsed" />
            </UTooltip>

        </div>

        <UNavigationMenu tooltip orientation="vertical" :collapsed="collapsed" :items="actions" :ui="collapsed ? {
            linkLeadingIcon: 'text-default',
        } : {}" />

        <USeparator class="my-4" v-if="!collapsed" />

        <div class="overflow-y-auto" v-if="!collapsed">
            <UNavigationMenu orientation="vertical" :collapsed="collapsed" :items="chats" />
        </div>
    </div>
</template>