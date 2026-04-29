<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

defineProps<{
  collapsed?: boolean
}>()

const user = ref({
  name: 'Firstname Lastname',
  avatar: {
    src: 'https://github.com/benjamincanac.png',
    alt: 'Firstname Lastname'
  }
})

const items = computed<DropdownMenuItem[][]>(() => {
  return [[{
    label: 'Settings',
    icon: 'i-lucide-cog'
  }, {
    label: 'Log out',
    icon: 'i-lucide-log-out'
  }]]
})
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ align: 'center', collisionPadding: 12 }"
    :ui="{ content: collapsed ? 'w-40' : 'w-(--reka-dropdown-menu-trigger-width)' }"
  >
    <UButton
      v-bind="{
        ...user,
        label: collapsed ? undefined : user?.name,
        trailingIcon: collapsed ? undefined : 'i-lucide-chevrons-up-down'
      }"
      color="neutral"
      variant="ghost"
      block
      :square="collapsed"
      class="data-[state=open]:bg-elevated"
      :ui="{
        trailingIcon: 'text-dimmed'
      }"
    />
  </UDropdownMenu>
</template>