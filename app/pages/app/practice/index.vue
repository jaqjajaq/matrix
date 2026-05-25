<script setup lang="ts">
const supabase = useSupabaseClient()

definePageMeta({
  layout: 'sidebar',
});

const fetchedQuestions = ref<any>('hey');

async function fetchQuestions() {
  /*
  const { data: questions } = await supabase
    .from('questions')
    .select('*')
    .limit(3)

  fetchedQuestions.value = questions;
  */

  const { data: questions, error } = await supabase.functions.invoke('create-quiz', {
    body: { config: { limit: 3 } }
  })

  fetchedQuestions.value = questions;
  console.log(questions);
}
</script>

<template>
  <UDashboardPanel id="practice">
    <template #header>
      <UDashboardNavbar title="Practice">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>
        </template>

      </UDashboardNavbar>
    </template>

    <template #body>
      <UModal title="New practice quiz" description="Customize quiz options">
        <div class="
          rounded-4xl
          p-8 h-64 
          flex flex-col 
          bg-linear-to-r from-primary/30 to-secondary/50
          hover:cursor-pointer
          hover:from-primary/40 hover:to-secondary/60 transition
        ">
          <h1 class="text-4xl font-bold mt-auto">Start new practice</h1>
        </div>

        <template #body>
          <UButton @click="fetchQuestions">Start Quiz</UButton>
        </template>
      </UModal>

      <pre class="whitespace-pre-wrap">
        {{ fetchedQuestions }}
      </pre>
    </template>
  </UDashboardPanel>
</template>
