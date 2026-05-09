<script setup lang="ts">
definePageMeta({
  layout: 'sidebar',
});

const posts = await queryCollection('cet').all()
</script>

<template>
  <UDashboardPanel id="resources">
    <template #header>
      <UDashboardNavbar title="Resources">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>
        </template>

      </UDashboardNavbar>
    </template>

    <template #body>
      <h1 class="text-4xl font-bold">Resource Hub</h1>
      <USeparator />

      <div class="flex flex-col lg:flex-row gap-4">
        <NuxtLink to="cets" class="flex-1">
          <div class="
            flex flex-col justify-center items-center 
            p-4 border border-default rounded-md h-80
            hover:bg-muted transition-colors duration-200
          ">
            <UIcon name="i-lucide-lightbulb" class="size-24 mb-4" />
            <h1 class="text-3xl font-bold">Exam Guides</h1>
            <h2>Information & guides for specific CETs</h2>
          </div>
        </NuxtLink>

        <NuxtLink to="study" class="flex-1">
          <div class="
            flex flex-col justify-center items-center 
            p-4 border border-default rounded-md h-80
            hover:bg-muted transition-colors duration-200
          ">
            <UIcon name="streamline:interface-content-book-edit-pencil-content-write-notebook-book-edit-composition-creation" class="size-24 mb-4" />
            <h1 class="text-3xl font-bold">Study Guides</h1>
            <h2>Learn how to study effectively & efficiently</h2>
          </div>
        </NuxtLink>

        <NuxtLink to="test-taking" class="flex-1">
          <div class="
            flex flex-col justify-center items-center 
            p-4 border border-default rounded-md h-80
            hover:bg-muted transition-colors duration-200
          ">
            <UIcon name="fluent:math-symbols-32-filled" class="size-24 mb-4" />
            <h1 class="text-3xl font-bold">Test-taking Guides</h1>
            <h2>Tips, tricks, and shortcuts to ace the exams</h2>
          </div>
        </NuxtLink>
      </div>

      <h2 class="text-2xl font-bold">CET Guides</h2>
      <UBlogPosts>
        <UBlogPost
            v-for="(post, index) in posts"
            :key="index"
            v-bind="post"
            :to="post.path"

            :image="post.image"
          />
      </UBlogPosts>
    </template>
  </UDashboardPanel>
</template>
