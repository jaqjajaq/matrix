<script setup>
definePageMeta({
    layout: 'sidebar',
});

const route = useRoute()

// Grab the slug array from the URL
const slug = route.params.slug
const contentPath = '/resources/' + slug.join('/')

// Determine the page type instantly without hitting the database
const isCategory = slug.length === 1

// We declare our refs to hold the data
const categoryData = ref(null)
const childArticles = ref([])
const articleData = ref(null)

// Execute ONLY the queries needed for this specific depth
if (isCategory) {
    // Fetch the category index data (title, description, icon)
    const { data: cat } = await useAsyncData(`cat-${contentPath}`, () => queryCollection('resource_categories').path(contentPath).first())
    categoryData.value = cat.value

    // Fetch the articles inside this category folder
    const { data: children } = await useAsyncData(`children-${contentPath}`, () => queryCollection('resources').where('path', 'LIKE', `${contentPath}/%`).all())
    childArticles.value = children.value

} else {
    // Fetch just the single article text
    const { data: art } = await useAsyncData(`art-${contentPath}`, () => queryCollection('resources').path(contentPath).first())
    articleData.value = art.value
}
</script>

<template>
    <div class="max-w-4xl mx-auto py-10 px-4">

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

    </div>
</template>