<script setup>
import { useCountdown } from '@vueuse/core';

const route = useRoute();
const supabase = useSupabaseClient();

const countdownSeconds = 300
const countdown = useCountdown(countdownSeconds, {
  onComplete() {

  },
  onTick() {

  }
})

countdown.start();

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

const passageText = `He smiled understandingly—much more than understandingly. It was one of those rare smiles with a quality of eternal reassurance in it, that you may come across four or five times in life. It faced—or seemed to face—the whole external world for an instant, and then concentrated on you with an irresistible prejudice in your favor.
                                He smiled understandingly—much more than understandingly. It was one of those rare smiles with a quality of eternal reassurance in it, that you may come across four or five times in life. It faced—or seemed to face—the whole external world for an instant, and then concentrated on you with an irresistible prejudice in your favor.
                                He smiled understandingly—much more than understandingly. It was one of those rare smiles with a quality of eternal reassurance in it, that you may come across four or five times in life. It faced—or seemed to face—the whole external world for an instant, and then concentrated on you with an irresistible prejudice in your favor.
                                He smiled understandingly—much more than understandingly. It was one of those rare smiles with a quality of eternal reassurance in it, that you may come across four or five times in life. It faced—or seemed to face—the whole external world for an instant, and then concentrated on you with an irresistible prejudice in your favor.
                                He smiled understandingly—much more than understandingly. It was one of those rare smiles with a quality of eternal reassurance in it, that you may come across four or five times in life. It faced—or seemed to face—the whole external world for an instant, and then concentrated on you with an irresistible prejudice in your favor.`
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
                        <div class="bg-elevated/25 border border-default h-full rounded-xl p-8 max-w-lg">
                            <h1 class="text-xl font-bold mb-2">Excerpt (The Great Gatsby)</h1>
                            <p class="text-sm">
                                {{ passageText }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-8">
                            <!-- Question text -->
                            <div class="bg-elevated/25 border border-default rounded-xl p-8">
                                <div class="flex flex-row justify-between mb-2">
                                    <p class="text-muted font-semibold">Question 1</p>
                                    <UButton  icon="i-lucide-bookmark" size="md" color="neutral" variant="ghost" :ui="{
                                        base: 'p-1'
                                    }" />
                                </div>
                                <p class="text-xl">
                                    Working alone, a veteran painter can paint a house in 8 hours. If a beginner helps, the same house can be painted in 5 hours. How long would it take for the beginner to paint the house working entirely on their own?
                                </p>
                            </div>

                            <div class="flex flex-col gap-6">
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-a" class="size-6" />
                                    I don't know boi
                                </div>
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-b" class="size-6" />
                                    I don't know boi
                                </div>
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-c" class="size-6" />
                                    I don't know boi
                                </div>
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-d" class="size-6" />
                                    I don't know boi
                                </div>
                            </div>

                            <div class="flex flex-row justify-between">
                                <UButton size="xl" color="neutral" variant="subtle" leading-icon="i-lucide-arrow-left">Previous Question</UButton>
                                <UButton size="xl" trailing-icon="i-lucide-arrow-right">Next Question</UButton>
                            </div>
                        </div>

                        
                    </div>
                    
                    
                </div>

                <div class="bg-elevated/25 border border-default p-4 rounded-xl h-fit">
                    <div class="bg-muted p-4 rounded-md font-semibold text-5xl">
                        {{  new Date(unref(countdown.remaining) * 1000).toISOString().slice(11, 19) }}
                    </div>

                    <div class="grid grid-cols-6 gap-4 place-items-center mt-4">
                        <UButton v-for="(q, index) in Array(50).fill({ id: 'h' })" :key="q.id" class="w-fit">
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