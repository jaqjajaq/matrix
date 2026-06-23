<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'
// @ts-expect-error No types for some reason
import { useDebounceFn, onKeyStroke } from '@vueuse/core';

const { quizData, quizAnswers } = defineProps<{ quizData: QuizPayload, quizAnswers?: QuizAnswers }>();

const toast = useToast();

interface QuizAnswers {
    answer_key: {
        correctIndex: number,
        explanation: string,
    }[];
}

interface QuizQuestion {
    id: string;
    group_id?: string | null;
    question: string;
    options: string[];
    group?: {
    title: string;
    content: string;
    } | null;
}

interface QuizPayload {
    title: string;
    questions: QuizQuestion[];
    status: string;
    chosen_answers?: (number | null)[];
    ends_at: string;
}

const route = useRoute();
const supabase = useSupabaseClient();

const timeRemaining = ref<number>(0);

// Automatically formats seconds into MM:SS layout structures
const formattedTime = computed(() => {
    if (timeRemaining.value <= 0) return '00:00';
    const minutes = Math.floor(timeRemaining.value / 60);
    const seconds = timeRemaining.value % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
});

function syncCountdownTick() {
    if (!quizData?.ends_at) return;

    const deadlineUnix = new Date(quizData?.ends_at).getTime();
    const currentSystemUnix = Date.now();

    // Calculate remaining window space
    const secondsLeft = Math.floor((deadlineUnix - currentSystemUnix) / 1000);

    if (secondsLeft <= 0) {
        timeRemaining.value = 0;

        if (submitOnce.value === false)
            submitQuiz(); // ⏰ Time is up! Trigger immediate automated grading

    } else {
        timeRemaining.value = secondsLeft;
    }
}

let timerIntervalId: any = null;

onMounted(() => {
    if (quizData && quizData.status === 'in_progress') {
        syncCountdownTick(); // Run initial delta pass immediately to avoid a 00:00 flickering flash
        timerIntervalId = setInterval(syncCountdownTick, 1000);
    }
});

onUnmounted(() => {
    if (timerIntervalId) clearInterval(timerIntervalId);
});

const currentQuestionIndex = ref(0);
const currentQuestionNumber = computed(() => currentQuestionIndex.value + 1);

const question = computed<QuizQuestion | null>(() => {
  if (!quizData?.questions || quizData.questions.length === 0) return null;
  return quizData.questions[currentQuestionIndex.value] || null;
});

const chosenAnswers = ref(quizData.chosen_answers ?? []);

function updateServerAnswers() {
    supabase
        .from('quizzes')
        .update({ 
            chosen_answers: chosenAnswers.value as number[]
        })
        .eq('id', route.params.id as string)
        .then(({ error }) => {
            if (error) console.error('Supabase real-time progress update failed:', error.message)
        });
}

const debounceSaveAnswers = useDebounceFn(() => {
    updateServerAnswers();
}, 2000);

function nextQuestion() {
    const index = currentQuestionIndex.value;

    if (index < quizData.questions.length - 1)
        currentQuestionIndex.value = index + 1;

    debounceSaveAnswers();
}

function previousQuestion() {
    const index = currentQuestionIndex.value;

    if (index > 0)
        currentQuestionIndex.value = index - 1;

    debounceSaveAnswers();
}

function jumpToQuestion(index: number) {
    const clampedIndex = Math.min(Math.max(index, 0), quizData.questions.length);

    currentQuestionIndex.value = clampedIndex;

    updateServerAnswers();
}

function chooseAnswer(optionIndex: number) {
    chosenAnswers.value[currentQuestionIndex.value] = optionIndex;

    debounceSaveAnswers.cancel();
    updateServerAnswers();
}

onKeyStroke(['ArrowRight'], (e: Event) => {
  e.preventDefault()

  nextQuestion();
});

onKeyStroke(['ArrowLeft'], (e: Event) => {
  e.preventDefault()

  previousQuestion();
});

const isSubmitLoading = ref(false);
const submitOnce = ref(false);

async function submitQuiz() {
    isSubmitLoading.value = true;

    const { data, error } = await supabase.functions.invoke('submit-quiz', {
        body: { 
            quiz_id: route.params.id
        }
    });

    if (error) { 
        showError({
            statusText: error.message
        }) 
    };

    isSubmitLoading.value = false;
    submitOnce.value = true;
    reloadNuxtApp();
}

function getOptionStyles(index: number): string {
    const baseStyles = 'p-4 border rounded-xl transition-all text-left flex items-center gap-3 w-full';

    const currentChoice = chosenAnswers.value[currentQuestionIndex.value];
    const isSelected = currentChoice === index;

    const correctAnswerIndex = quizAnswers?.answer_key?.[currentQuestionIndex.value]?.correctIndex;
    const isCorrectAnswer = correctAnswerIndex === index;

    // Right answer
    if (isCorrectAnswer) {
        return `${baseStyles} border-emerald-500 bg-emerald-500/10 text-emerald-400 font-medium ring-2 ring-emerald-500/20`;
    }

    // Wrong answer
    if (isSelected && !isCorrectAnswer && quizData.status === 'submitted') {
        
        return `${baseStyles} border-rose-500 bg-rose-500/10 text-rose-400 font-medium ring-2 ring-rose-500/20`;
    }

    if (isSelected) {
        return `${baseStyles} border-primary bg-primary/10 text-primary-400 font-medium ring-2 ring-primary/20`;
    }

    return `${baseStyles} border-default bg-elevated/25 text-default hover:border-muted`;
}

const breadcrumb: BreadcrumbItem[] = [
    {
        label: 'Practice',
        to: '/app/practice'
    },
    {
        label: quizData.title,
        to: `#`
    },
]
</script>

<template>
    <UDashboardPanel id="quiz" :ui="{ body: 'p-16!' }">
        <template #header>
            <UDashboardNavbar title="Practice">
                <template #left>
                    <UDashboardSidebarCollapse />
                    <UBreadcrumb :items="breadcrumb" />
                </template>

                <template #right>
                    <TokenDisplay></TokenDisplay>
                </template>
            </UDashboardNavbar>
        </template>

        <template #body>
            <div class="grid grid-cols-[4fr_1fr] gap-8 h-full">
                <div class='flex flex-col'>
                    
                    <!-- Question progress -->
                    <div class="mb-8">
                        <div class="flex flex-row justify-between items-end">
                            <span class="text-2xl font-bold">{{ quizData.title }}</span>
                            <span class="text-muted font-semibold ">Question {{ currentQuestionNumber }} of {{ quizData?.questions?.length ?? 0 }}</span>
                        </div>
                        
                        <UProgress v-model="currentQuestionNumber" class="mt-2" :min="0" :max="quizData?.questions?.length ?? 0" />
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
                                    <p class="text-muted font-semibold">Question {{ currentQuestionNumber }}</p>
                                    <UButton  icon="i-lucide-bookmark" size="md" color="neutral" variant="ghost" :ui="{
                                        base: 'p-1'
                                    }" />
                                </div>
                                <p class="text-xl" v-math="question?.question">
                                    {{ question?.question }}
                                </p>
                            </div>

                            <div class="flex flex-col gap-6">
                                <div 
                                    v-if="quizData.status === 'submitted' && !(chosenAnswers[currentQuestionIndex])"
                                    class="
                                        p-4 border rounded-xl transition-all text-left flex items-center gap-3 w-full
                                        border-rose-500 bg-rose-500/10 text-rose-400 font-medium ring-2 ring-rose-500/20
                                    "
                                >
                                    <UIcon 
                                        name="lucide:circle-x" 
                                        class="size-6 shrink-0 mt-0.5" 
                                    />
                                    No choice selected
                                </div>

                                <button 
                                    v-for="(option, index) in question?.options" 
                                    :key="index"
                                    :class="getOptionStyles(index)"
                                    @click="chooseAnswer(index)"
                                    :disabled="quizData.status === 'submitted'"
                                >
                                    <UIcon 
                                        :name="`gravity-ui:circle-letter-${String.fromCharCode(97 + index)}`" 
                                        class="size-6 shrink-0 mt-0.5" 
                                    />
                                    <span v-math="option">{{ option }}</span>
                                </button>

                                <div v-if="quizAnswers" class="bg-primary/10 border border-primary rounded-xl p-4">
                                    <h1 class="font-bold text-xl text-primary mb-1">Explanation</h1>
                                    <span v-math="quizAnswers.answer_key![currentQuestionIndex]!.explanation">
                                        {{ quizAnswers.answer_key![currentQuestionIndex]!.explanation }}
                                    </span>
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
                    <div class="bg-muted p-4 rounded-md font-semibold text-5xl mb-4" v-if="quizData.status !== 'submitted'">
                        {{ formattedTime }}
                    </div>

                    <div class="grid grid-cols-6 gap-4 place-items-center">
                        <UButton v-for="(q, index) in quizData?.questions" :key="q.id" class="w-fit" @click="jumpToQuestion(index)">
                            {{ index + 1 }}
                        </UButton>
                    </div>

                    <UButton class="mt-4" @click="submitQuiz" :loading="isSubmitLoading" v-if="quizData.status !== 'submitted'">
                        Submit Quiz
                    </UButton>
                </div>
            </div>
        </template>
    </UDashboardPanel>

</template>