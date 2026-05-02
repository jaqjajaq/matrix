<script setup lang="ts">
import type { BreadcrumbItem, BlogPostProps } from '@nuxt/ui'


const items = ref<BreadcrumbItem[]>([
    {
        label: 'Courses',
        //icon: 'i-lucide-book-open',
        to: '/app/courses'
    },
    {
        label: 'UPCAT Course',
        //icon: 'i-lucide-box',
        to: '/app/courses/upcat'
    },
])

const posts = ref<BlogPostProps[]>([
    {
        title: 'UPCAT Course',
        description: 'University of the Philippines',
        image: 'https://upd.edu.ph/wp-content/uploads/2021/12/upd-oblation.jpg',
        to: '/app/courses/upcat',
    },
    {
        title: 'ACET Course',
        description: 'Ateneo de Manila University',
        image: 'https://prospernet.ias.unu.edu/wp-content/uploads/2021/11/Ateneo-pic-1.jpg',
        to: '/app',
    },
    {
        title: 'DCAT Course',
        description: 'De La Salle University',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/St._La_Salle_Hall_Facade_June_2025.jpg',
        to: '/app',
    },
    {
        title: 'USTET Course',
        description: 'University of Santo Tomas',
        image: 'https://www.ust.edu.ph/wp-content/uploads/2020/03/78682098_2912736678738097_6891877653293301760_o-1024x672.jpg',
        to: '/app',
    },
])

definePageMeta({
    layout: 'sidebar',
});
</script>

<template>
    <UDashboardPanel id="courses" resizable>
        <template #header>
            <UDashboardNavbar title="UPCAT Course">
                <template #left>
                    <UDashboardSidebarCollapse />
                    <UBreadcrumb :items="items" />
                </template>

                <template #right>
                    <TokenDisplay></TokenDisplay>
                </template>

            </UDashboardNavbar>
        </template>
        <template #body>
            <h1 class="text-4xl font-bold">
                UPCAT Course
            </h1>

            <UCard>
                <template #header>
                    Your progress
                </template>

                0%
            </UCard>
        </template>

    </UDashboardPanel>
</template>
