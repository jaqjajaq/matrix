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

const progress = ref(50);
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
                    <!-- Question progress -->
                    <div class="text-muted font-semibold">
                        Question 1 of 50
                        <UProgress v-model="progress" class="mt-2" />
                    </div>
                    <div class="flex flex-row gap-8">
                        <!-- Optional question context/passage -->
                        <div class="bg-elevated/25 border border-default h-full rounded-xl p-8">
                            <h1 class="text-xl font-bold mb-2">Excerpt (The Great Gatsby)</h1>
                            <p class="">
                                He smiled understandingly—much more than understandingly. It was one of those rare smiles with a quality of eternal reassurance in it, that you may come across four or five times in life. It faced—or seemed to face—the whole external world for an instant, and then concentrated on you with an irresistible prejudice in your favor.
                            </p>
                        </div>

                        <!-- Question text -->
                        <div class="bg-elevated/25 border border-default h-full rounded-xl p-8">
                            <p class="text-muted font-semibold mb-2">Question 1</p>
                            <p class="text-xl">
                                Working alone, a veteran painter can paint a house in 8 hours. If a beginner helps, the same house can be painted in 5 hours. How long would it take for the beginner to paint the house working entirely on their own?
                            </p>
                        </div>
                    </div>
                    <div class="flex flex-col gap-6">
                        <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl">
                            A. Option A
                        </div>
                        <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl">
                            B. Option B
                        </div>
                        <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl">
                            C. Option C
                        </div>
                        <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl">
                            D. Option D
                        </div>
                    </div>
                </div>

                <div class="bg-elevated/25 border border-default p-4 rounded-xl">
                    04:53 left

                    <div class="grid grid-cols-3 gap-4 place-items-center mt-4">
                        <UButton v-for="(q, index) in quizData.questions" :key="q.id" class="w-fit">
                            {{ index + 1 }}
                        </UButton>
                    </div>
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