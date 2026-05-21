<script setup lang="ts">
import type { BreadcrumbItem, NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const slug = route.path.split('/').at(-1)

const { data: course } = await useAsyncData(route.path, () => {
    return queryCollection('courses').where('slug', '=', slug).first()
});

if (!course.value)
    navigateTo('/app/courses')

//const courseContent = formatCourseContent(course.value!)

const crumbs = ref<BreadcrumbItem[]>([
    {
        label: 'Courses',
        //icon: 'i-lucide-book-open',
        to: '/app/courses'
    },
    {
        label: course.value!.title,
        //icon: 'i-lucide-box',
        to: route.path,
    },
])

const subjectItems = ref<NavigationMenuItem[]>()

/*
const subjectItems = ref<NavigationMenuItem[]>([
    {
        label: 'Guide',
        icon: 'i-lucide-book-open',
    }
])
    */

definePageMeta({
    layout: 'sidebar',
});

const { courseTree, globalSubjectTree, pending } = useCourseCurriculum(course.value)
const tabs = [
    {
        label: 'Subtest View',
        slot: 'subtest' as const
    },
    {
        label: 'Subject View',
        slot: 'subject' as const
    }
]
</script>

<template>
    <UDashboardPanel id="courses" resizable>
        <template #header>
            <UDashboardNavbar title="UPCAT Course">
                <template #left>
                    <UDashboardSidebarCollapse />
                    <UBreadcrumb :items="crumbs" />
                </template>

                <template #right>
                    <TokenDisplay></TokenDisplay>
                </template>

            </UDashboardNavbar>
        </template>
        <template #body>
            <h1 class="text-4xl font-bold">
                {{ course!.title }}
            </h1>

            <ContentRenderer :value="course!.body" />

            <h2 class="text-3xl font-bold">Course Content</h2>

            <UTabs :items="tabs" variant="link">
                <template #subtest>
                    <div class="md:grid md:grid-cols-4 gap-8">
                        <UCard v-for="subtest in courseTree">
                            <template #header>
                                {{ subtest.title }}
                            </template>

                            <UNavigationMenu orientation="vertical" :items="mapNodesToMenuItems(subtest.children!, node => {
                                return {
                                    open: true,
                                    to: `${course!.slug}/${node.id}`
                                }
                            })" />
                        </UCard>
                    </div>
                </template>
                <template #subject>
                    <div class="md:grid md:grid-cols-4 gap-8">
                        <UCard v-for="subject in globalSubjectTree">
                            <template #header>
                                {{ subject.title }}
                            </template>

                            <UNavigationMenu orientation="vertical" :items="mapNodesToMenuItems(subject.children!, node => {
                                return {
                                    open: true,
                                    to: `${course!.slug}/${node.id}`
                                }
                            })" />
                        </UCard>
                    </div>
                </template>
            </UTabs>
        </template>

    </UDashboardPanel>
</template>
