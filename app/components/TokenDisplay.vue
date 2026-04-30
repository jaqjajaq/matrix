<script setup lang="ts">
defineProps<{
  collapsed?: boolean
}>()
</script>

<template>
    <UBadge icon="material-symbols:token-outline" size="md" color="primary" variant="solid">
        <template v-if="!collapsed">
            100
        </template>
    </UBadge>
</template>