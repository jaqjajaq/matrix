<script setup lang="ts">
const open = ref(false);

const links = [{
    label: 'Home',
    icon: 'i-lucide-house',
    to: '/app',
    onSelect: () => {
        open.value = false
    }
}, {
    label: 'Learn',
    icon: 'i-lucide-library-big',
    to: '/app/courses',
    onSelect: () => {
        open.value = false
    }
}, {
    label: 'Resources',
    icon: 'i-lucide-notebook-text',
    to: '/app/resources',
    onSelect: () => {
        open.value = false
    }
}, {
    label: 'Practice',
    icon: 'i-lucide-book-open-check',
    to: '/app/practice',
    onSelect: () => {
        open.value = false
    }
}, {
    label: 'AI Tutor',
    icon: 'i-lucide-messages-square',
    to: '/app/tutor',
    onSelect: () => {
        open.value = false
    }
}, {
    label: 'Tokens',
    icon: 'material-symbols:token-outline',
    to: '/app/tokens',
    onSelect: () => {
        open.value = false
    }
}];
</script>

<template>
    <UDashboardGroup>
        <UDashboardSidebar 
            collapsible 
            resizable 
            :ui="{ 
                footer: 'border-t border-default', 
                body: 'bg-elevated/25',
                header: 'bg-elevated/25 border-b border-default' 
            }"
        >
            <template #header="{ collapsed }">
                <UserMenu :collapsed="collapsed" />
            </template>

            <template #default="{ collapsed }">
                <UNavigationMenu :collapsed="collapsed" :items="links" orientation="vertical" tooltip popover />
            </template>
        </UDashboardSidebar>

        <slot />
    </UDashboardGroup>
</template>