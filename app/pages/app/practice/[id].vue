<script setup>
const route = useRoute();
const supabase = useSupabaseClient();

definePageMeta({
    layout: 'sidebar',
});

// The primary key index ensures this query fetches the data instantly
const { data: quizData, error } = await useAsyncData(`quiz-${route.params.id}`, async () => {
    const { data } = await supabase
        .from('quizzes')
        .select('questions, status')
        .eq('id', route.params.id)
        .single();
    return data;
});
</script>

<template>
    <UDashboardPanel id="quiz" :ui="{ body: 'p-16!' }">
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
            <div class="grid grid-cols-[4fr_1fr] gap-8 h-full">
                <div class='flex flex-col gap-8'>
                    <div class="bg-muted/50 h-16 rounded-xl">
                        Question 10/50
                    </div>
                    <div class="bg-muted/50 h-full rounded-xl">
                        Question 10/50
                    </div>
                </div>

                <div class="bg-muted/50 h-full rounded-xl">
                    04:53 left
                </div>
            </div>
            
            <!-- 
            <div v-if="quizData">
                <div v-for="(q, index) in quizData.questions" :key="q.id">
                    <h3>Question {{ index + 1 }}</h3>
                    <p>{{ q.question }}</p>

                    <div v-for="option in q.options" :key="option">
                        <label>
                            <input type="radio" :name="q.id" :value="option" />
                            {{ option }}
                        </label>
                    </div>
                </div>
            </div>
            <div v-else-if="error">
                <p>Quiz record not found or link has expired.</p>
            </div>
            -->
        </template>
    </UDashboardPanel>

</template>