<script setup lang="ts">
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
  chosen_answers?: (number | null)[];
}

const route = useRoute();
const supabase = useSupabaseClient();

definePageMeta({
    layout: 'sidebar'
});

// The primary key index ensures this query fetches the data instantly
const { data: quizData, error } = await useAsyncData<QuizPayload>(`quiz-${route.params.id}`, async () => {
    const { data, error: queryError } = await supabase
        .from('quizzes')
        .select('questions, status, chosen_answers')
        .eq('id', route.params.id as string)
        .single();

    if (queryError) { 
        // toast error?

        throw queryError
    };

    return data as unknown as QuizPayload;
});

if (error.value) {
    throw createError({
        statusCode: 500,
        statusMessage: 'Failed to establish connection with the database.',
        fatal: true
    });
}

if (!quizData.value) {
    throw createError({
        statusCode: 404,
        statusMessage: 'This quiz practice session could not be found.',
        fatal: true
    });
}

const status = computed(() => quizData.value?.status);
</script>

<template>
    <QuizLivePage v-if="status === 'in_progress'" :quizData="quizData!" />
    <QuizReviewPage v-else />
</template>