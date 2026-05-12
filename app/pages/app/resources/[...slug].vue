<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

definePageMeta({
    layout: 'sidebar',
});

const route = useRoute()

const slug = route.params.slug as string[]
const contentPath = '/resources/' + slug.join('/')

const breadcrumb: BreadcrumbItem[] = [
    {
        label: 'Resources',
        to: '/app/resources'
    },
]

const isCategory = slug.length === 1

// We declare our refs to hold the data
const categoryData = ref()
const childArticles = ref()
const articleData = ref()

// Execute ONLY the queries needed for this specific depth
if (isCategory) {
    // Fetch the category index data (title, description, icon)
    const { data: cat } = await useAsyncData(`cat-${contentPath}`, () => queryCollection('resource_categories').path(contentPath).first())
    categoryData.value = cat.value

    // Fetch the articles inside this category folder
    const { data: children } = await useAsyncData(`children-${contentPath}`, () => queryCollection('resources').where('path', 'LIKE', `${contentPath}/%`).all())
    childArticles.value = children.value

    breadcrumb.push({
        label: categoryData.value.title,
        to: '/app' + contentPath,
    })
} else {
    const categoryPath = '/resources/' + slug[0];
    const { data: cat } = await useAsyncData(`cat-${contentPath}`, () => queryCollection('resource_categories').path(categoryPath).first())
    categoryData.value = cat.value

    const { data: art } = await useAsyncData(`art-${contentPath}`, () => queryCollection('resources').path(contentPath).first())
    articleData.value = art.value

    breadcrumb.push({
        label: categoryData.value.title,
        to: '/app' + categoryPath,
    }, {
        label: articleData.value.title,
        to: '/app' + contentPath,
    });
}

const items = ref<BreadcrumbItem[]>(breadcrumb)
</script>

<template>
    <UDashboardPanel>
        <template #header>
            <UDashboardNavbar>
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
            {{ slug }}
            {{ contentPath }}

            <div v-if="isCategory && categoryData">
                <div class="flex items-center gap-3 mb-2">
                    <UIcon :name="categoryData.icon" class="w-8 h-8 text-primary-500" />
                    <h1 class="text-3xl font-bold">{{ categoryData.title }}</h1>
                </div>
                <p class="text-gray-500 mb-8">{{ categoryData.description }}</p>

                <div class="flex flex-col gap-4">
                    <NuxtLink v-for="article in childArticles" :key="article.path" :to="`/app${article.path}`"
                        class="block focus:outline-none">
                        <UCard class="hover:ring-2 hover:ring-primary-500 cursor-pointer transition-all">
                            <h3 class="font-bold text-lg">{{ article.title }}</h3>
                            <p class="text-sm text-gray-600">{{ article.description }}</p>
                        </UCard>
                    </NuxtLink>
                </div>
            </div>

            <div v-else-if="!isCategory && articleData" class="prose prose-primary max-w-none">
                <h1>{{ articleData.title }}</h1>
                <p class="text-gray-500 italic mb-8">{{ articleData.description }}</p>

                <ContentRenderer :value="articleData" />
            </div>

            <div v-else>
                <h1 class="text-2xl font-bold">404 - Document not found</h1>
                <p>{{ isCategory }}</p>
                <p>data: {{ categoryData }}</p>
                <p>{{ route.fullPath }}</p>
            </div>
        </template>
    </UDashboardPanel>
</template>