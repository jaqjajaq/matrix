<script setup lang="ts">
// @ts-expect-error No types for some reason
import { useCountdown } from '@vueuse/core';

interface QuizQuestion {
  id: string;
  group_id?: string | null;
  question: string;
  options: string[];
  correct_index: number;
  group?: {
    title: string;
    content: string;
  } | null;
}

interface QuizPayload {
  questions: QuizQuestion[];
  status: string;
}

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
const { data: quizData, error } = await useAsyncData<QuizPayload>(`quiz-${route.params.id}`, async () => {
    const { data, error: queryError } = await supabase
        .from('quizzes')
        .select('questions, status')
        .eq('id', route.params.id!)
        .single();

    if (queryError) throw queryError;

    return data as unknown as QuizPayload;
});

const currentQuestion = ref(0);

const question = computed<QuizQuestion | null>(() => {
  if (!quizData.value?.questions || quizData.value.questions.length === 0) return null;
  return quizData.value.questions[currentQuestion.value] || null;
});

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
                        Question {{ currentQuestion + 1 }} of {{ quizData?.questions?.length ?? 0 }}
                        <UProgress v-model="progress" class="mt-2" :min="0" :max="quizData?.questions?.length ?? 0" />
                    </div>

                    <div class="flex flex-row gap-8">
                        <!-- Optional question context/passage -->
                        <div class="bg-elevated/25 border border-default h-fit rounded-xl p-8 max-w-lg" v-if="question?.group_id">
                            <h1 class="text-xl font-bold mb-2">{{ question.group!.title }}</h1>
                            <p class="text-sm">
                                {{ question.group!.content }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-8 w-full pb-16">
                            <!-- Question text -->
                            <div class="bg-elevated/25 border border-default rounded-xl p-8">
                                <div class="flex flex-row justify-between mb-2">
                                    <p class="text-muted font-semibold">Question {{ currentQuestion + 1 }}</p>
                                    <UButton  icon="i-lucide-bookmark" size="md" color="neutral" variant="ghost" :ui="{
                                        base: 'p-1'
                                    }" />
                                </div>
                                <p class="text-xl" v-math="question?.question">
                                    {{ question?.question }}
                                </p>
                            </div>

                            <div class="flex flex-col gap-6">
                                <button 
                                    v-for="(option, index) in question?.options" 
                                    :key="index"
                                    class="
                                        bg-elevated/25 border border-default p-4 rounded-xl text-xl
                                        hover:bg-primary/25 hover:cursor-pointer hover:border-primary transition
                                        flex items-start gap-2
                                    "
                                >
                                    <UIcon 
                                        :name="`gravity-ui:circle-letter-${String.fromCharCode(97 + index)}`" 
                                        class="size-6 shrink-0 mt-0.5" 
                                    />
                                    <span v-math="option" class="text-left">{{ option }}</span>
                                </button>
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
                        <UButton v-for="(q, index) in quizData?.questions" :key="q.id" class="w-fit" @click="jumpToQuestion(index)">
                            {{ index + 1 }}
                        </UButton>
                    </div>
                </div>
            </div>
        </template>
    </UDashboardPanel>

</template>