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

    if (!categoryData.value) await navigateTo('/app/resources');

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

    if (!categoryData.value) await navigateTo('/app/resources');
    if (!articleData.value) await navigateTo('/app' + categoryPath);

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
            <!-- Category Page -->
            <div v-if="isCategory && categoryData">
                <div class="flex items-center gap-3 mb-2">
                    <UIcon :name="categoryData.icon" class="w-8 h-8" />
                    <h1 class="text-4xl font-bold">{{ categoryData.title }}</h1>
                </div>
                <p class="text-muted mb-8">{{ categoryData.description }}</p>

                <div class="flex flex-col gap-4">
                    <NuxtLink v-for="article in childArticles" :key="article.path" :to="`/app${article.path}`"
                        class="block focus:outline-none">
                        <UCard class="hover:ring-2 hover:ring-primary-500 cursor-pointer transition-all">
                            <h3 class="font-bold text-lg">{{ article.title }}</h3>
                            <p class="text-sm text-muted">{{ article.description }}</p>
                        </UCard>
                    </NuxtLink>
                </div>
            </div>

            <!-- Article Page -->
            <template v-else-if="!isCategory && articleData">
                <UPage>
                    <template #default>
                        <UPageHeader :title="articleData.title" :description="articleData.description" />

                        <UPageBody>
                            <ContentRenderer :value="articleData" />
                        </UPageBody>
                    </template>
                    
                    <template #right v-if="articleData?.body?.toc?.links?.length">
                        <UContentToc :links="articleData.body.toc.links" />
                    </template>
                </UPage>

                <!-- 
                <h1>{{ articleData.title }}</h1>
                <p class="text-gray-500 italic mb-8">{{ articleData.description }}</p>

                <ContentRenderer :value="articleData" />
                -->
            </template>
        </template>
    </UDashboardPanel>
</template>