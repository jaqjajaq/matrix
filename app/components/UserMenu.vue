<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

defineProps<{
  collapsed?: boolean
}>()

const supabase = useSupabaseClient();
const user = useSupabaseUser();

console.log(`YOOOO ${user.value?.email}`)

const toast = useToast();
const colorMode = useColorMode();

const userObject = ref({
  name: 'Firstname Lastname',
  avatar: {
    src: 'https://github.com/benjamincanac.png',
    alt: 'Firstname Lastname'
  }
})

const items = computed<DropdownMenuItem[][]>(() => {
  return [[
    {
      label: 'Settings',
      icon: 'i-lucide-cog'
    },
    {
      label: 'Theme',
      icon: 'i-lucide-sun-moon',
      children: [
        {
          label: 'Light',
          icon: 'i-lucide-sun',
          type: 'checkbox',
          checked: colorMode.value === 'light',
          onSelect(e: Event) {
            e.preventDefault()

            colorMode.preference = 'light'
          }
        }, 
        {
          label: 'Dark',
          icon: 'i-lucide-moon',
          type: 'checkbox',
          checked: colorMode.value === 'dark',
          onUpdateChecked(checked: boolean) {
            if (checked) {
              colorMode.preference = 'dark'
            }
          },
          onSelect(e: Event) {
            e.preventDefault()
          }
        }
      ]
    },
    {
      label: 'Log out',
      icon: 'i-lucide-log-out',
      async onSelect(e: Event) {
        e.preventDefault()

        const { error } = await supabase.auth.signOut({ scope: 'local' });

        if (error) {
          console.error(error);
          
          toast.add({
            color: 'error',
            title: 'Error logging out',
            description: error.message,
          })
          return;
        }

        navigateTo('/login')
      }
    }
  ]]
})
</script>

<template>
  <UDropdownMenu :items="items" :content="{ align: 'center', collisionPadding: 12 }"
    :ui="{ content: collapsed ? 'w-40' : 'w-(--reka-dropdown-menu-trigger-width)' }">
    <UButton v-bind="{
      ...userObject,
      label: collapsed ? undefined : user?.email,
      trailingIcon: collapsed ? undefined : 'i-lucide-chevrons-up-down'
    }" color="neutral" variant="ghost" block :square="collapsed" class="data-[state=open]:bg-elevated" :ui="{
      trailingIcon: 'text-dimmed'
    }" />
  </UDropdownMenu>
</template>