<script setup lang="ts">
const supabase = useSupabaseClient()
const user = useSupabaseUser()

const toast = useToast();

const isCreateLoading = ref(false);
const isSubmitAndCreateLoading = ref(false);
const openAbandonQuizModal = ref(false);

definePageMeta({
    layout: 'sidebar',
});

type QuizConfiguration = {
    total?: number,
    subjects?: string[],
    topics?: string[],
    lessons?: string[],
    difficulties?: number[],
    courses?: string[],
    minutes?: number,
}

const { data: quizzes, error, refresh } = await useAsyncData(`get-quizzes-${user.value!.sub}`, async () => {
    const { data, error: queryError } = await supabase
        .from('quizzes')
        .select('id, title, score, status, config')
        .eq('user_id', user.value!.sub)
        .order('submitted_at', { ascending: false });

    if (queryError) console.error(queryError);
    return data;
})
if (error.value) console.error(error.value);

const quizIdInProgress = computed(() => quizzes.value?.find(quiz => quiz.status === 'in_progress')?.id)


async function createQuiz() {
    isCreateLoading.value = true;

    await refresh();
    
    if (quizIdInProgress.value) {
        isCreateLoading.value = false;

        openAbandonQuizModal.value = true;
        return;
    }

    const { data, error: quizError } = await supabase.functions.invoke('create-quiz', {
        body: {
            config: {
                total: 20,
                subjects: ['english', 'science'],
                minutes: 2,
            }
        }
    });

    if (quizError) {
        console.error(quizError);
        isCreateLoading.value = false;
        toast.add({
            title: 'Error',
            description: 'An error has occurred trying to create a quiz.',
            color: 'error',
        })

        return
    }

    navigateTo(`/app/practice/${data.quiz_id}`);
    isCreateLoading.value = false;
}

async function submitQuiz(id: string) {
    const result = await supabase.functions.invoke('submit-quiz', {
        body: { 
            quiz_id: id
        }
    });

    return result;
}

async function submitAndCreateQuiz() {
    isSubmitAndCreateLoading.value = true;
    
    const { data, error } = await submitQuiz(quizIdInProgress.value!);

    if (error) {
        console.error(error);
        // toast error
        isSubmitAndCreateLoading.value = false;
        return;
    }

    await refresh();
    await createQuiz();

    isSubmitAndCreateLoading.value = false;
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
                    <UButton @click="createQuiz" :loading="isCreateLoading">Start Quiz</UButton>

                    <UModal v-model:open="openAbandonQuizModal" title="You still have a quiz ongoing!">
                        <template #body>
                            You must finish a pre-existing quiz or practice before creating a new one. You may finish it now or submit it and continue creating a new one.
                        </template>
                        <template #footer>
                            <UButton :to="`/app/practice/${quizIdInProgress}`">Go to Quiz</UButton>
                            <UButton @click="submitAndCreateQuiz" :loading="isSubmitAndCreateLoading">Submit & Create New</UButton>
                        </template>
                    </UModal>
                </template>
            </UModal>

            <div class="border border-default rounded-xl p-8 gap-4 flex flex-col">
                <p class="font-semibold text-2xl">Recent Quizzes</p>
                
                <NuxtLink v-for="quiz in quizzes" :to="`/app/practice/${quiz.id}`">
                    <div class="p-4 w-full text-left rounded-md hover:bg-elevated bg-muted/50 transition flex flex-row justify-between">
                        <span class="font-semibold">{{ quiz.title }}</span>
                        <span>{{ quiz.score?.correct }}/{{ quiz.score?.total }}</span>
                    </div>
                </NuxtLink>
            </div>
        </template>
    </UDashboardPanel>
</template>
