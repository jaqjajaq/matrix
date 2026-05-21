<script setup lang="ts">
import type { BlogPostProps } from '@nuxt/ui'

definePageMeta({
  layout: 'sidebar',
});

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

const route = useRoute()
const { data: courses } = await useAsyncData(route.path, () => {
  return queryCollection('courses').order('order', 'ASC').all()
})
</script>

<template>
  <UDashboardPanel id="courses" resizable>
    <template #header>
      <UDashboardNavbar title="Courses">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>
        </template>

      </UDashboardNavbar>
    </template>
    <template #body>
      <h1 class="text-4xl font-bold">
        Courses
      </h1>
      <UBlogPosts>
        <UBlogPost
          v-for="(course, index) in courses"
          :key="index"
          v-bind="course"
          :to="'courses/' + course.slug"
        />
      </UBlogPosts>
    </template>
    
  </UDashboardPanel>
</template>
