<script setup lang="ts">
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
    layout: 'sidebar'
});

// The primary key index ensures this query fetches the data instantly
const { data: quizData, error } = await useAsyncData(`quiz-${route.params.id}`, async () => {
    const { data, error: queryError } = await supabase
        .from('quizzes')
        .select('questions, status')
        .eq('id', route.params.id!)
        .single();

    if (queryError) throw queryError;

    return data;
});

const currentQuestion = ref(0);

const question = computed(() => {
    if (!quizData.value!.questions) return null;

    return quizData.value!.questions[currentQuestion.value]
})

const progress = computed(() => currentQuestion.value + 1);

const passageText = `test`

function nextQuestion() {
    const index = currentQuestion.value;

    if (index < quizData.value!.questions.length - 1)
        currentQuestion.value = index + 1;
}

function previousQuestion() {
    const index = currentQuestion.value;

    if (index > 0)
        currentQuestion.value = index - 1;
}

function jumpToQuestion(index: number) {
    const clampedIndex = Math.min(Math.max(index, 0), quizData.value!.questions.length);

    currentQuestion.value = clampedIndex;
}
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
                        Question {{ currentQuestion + 1 }} of {{ quizData!.questions.length }}
                        <UProgress v-model="progress" class="mt-2" :min="0" :max="quizData!.questions.length" />
                    </div>
                    <div class="flex flex-row gap-8">
                        <!-- Optional question context/passage -->
                        <div class="bg-elevated/25 border border-default h-full rounded-xl p-8 max-w-lg" v-if="question?.group_id">
                            <h1 class="text-xl font-bold mb-2">Group Title</h1>
                            <p class="text-sm">
                                {{ passageText }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-8 w-full">
                            <!-- Question text -->
                            <div class="bg-elevated/25 border border-default rounded-xl p-8">
                                <div class="flex flex-row justify-between mb-2">
                                    <p class="text-muted font-semibold">Question {{ currentQuestion + 1 }}</p>
                                    <UButton  icon="i-lucide-bookmark" size="md" color="neutral" variant="ghost" :ui="{
                                        base: 'p-1'
                                    }" />
                                </div>
                                <p class="text-xl" v-math="question.question">
                                    {{ question.question }}
                                </p>
                            </div>

                            <div class="flex flex-col gap-6">
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-a" class="size-6" />
                                    <span v-math="question.options[0]">{{ question.options[0] }}</span>
                                </div>
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-b" class="size-6" />
                                    <span v-math="question.options[1]">{{ question.options[1] }}</span>
                                </div>
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-c" class="size-6" />
                                    <span v-math="question.options[2]">{{ question.options[2] }}</span>
                                </div>
                                <div class="bg-elevated/25 border border-default p-4 rounded-xl text-xl flex items-center gap-2">
                                    <UIcon name="gravity-ui:circle-letter-d" class="size-6" />
                                    <span v-math="question.options[3]">{{ question.options[3] }}</span>
                                </div>
                            </div>

                            <div class="flex flex-row justify-between">
                                <UButton size="xl" color="neutral" variant="subtle" leading-icon="i-lucide-arrow-left" @click="previousQuestion">Previous Question</UButton>
                                <UButton size="xl" trailing-icon="i-lucide-arrow-right" @click="nextQuestion">Next Question</UButton>
                            </div>
                        </div>

                        
                    </div>
                    
                    
                </div>

                <div class="bg-elevated/25 border border-default p-4 rounded-xl h-fit">
                    <div class="bg-muted p-4 rounded-md font-semibold text-5xl">
                        {{  new Date(unref(countdown.remaining) * 1000).toISOString().slice(11, 19) }}
                    </div>

                    <div class="grid grid-cols-6 gap-4 place-items-center mt-4">
                        <UButton v-for="(q, index) in quizData!.questions" :key="q.id" class="w-fit" @click="jumpToQuestion(index)">
                            {{ index + 1 }}
                        </UButton>
                    </div>
                </div>
            </div>
        </template>
    </UDashboardPanel>

</template>