<script setup lang="ts">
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
    correct_index: number;
    group?: {
        title: string;
        content: string;
    } | null;
}

interface QuizPayload {
    questions: QuizQuestion[];
    status: string;
    title: string;
    chosen_answers?: (number | null)[];
    ends_at: string;
}

const route = useRoute();
const supabase = useSupabaseClient();

const quizId = route.params.id as string;

definePageMeta({
    layout: 'sidebar'
});

const [
    { data: quizData, error: quizError },
    { data: quizAnswerData, error: answerError }
] = await Promise.all([

    // Query A: Public Canvas Data Stream
    useAsyncData<QuizPayload>(`quiz-${route.params.id}`, async () => {
        const { data, error: queryError } = await supabase
            .from('quizzes')
            .select('*')
            .eq('id', quizId)
            .maybeSingle();

        if (queryError) throw queryError;
        return data as unknown as QuizPayload;
    }),

    // Query B: Protected Answer Key Data Stream
    useAsyncData<QuizAnswers>(`quiz-answers-${route.params.id}`, async () => {
        const { data, error: queryError } = await supabase
            .from('quiz_answers')
            .select('answer_key')
            .eq('quiz_id', quizId)
            .maybeSingle();

        if (queryError) console.error(queryError);
        return data as unknown as QuizAnswers;
    })
]);

if (quizError.value) {
    throw createError({ statusCode: 500, statusMessage: 'Database connection failed.', fatal: true });
}
if (!quizData.value) {
    throw createError({ statusCode: 404, statusMessage: 'This quiz session could not be found.', fatal: true });
}

if (answerError.value) console.error(answerError.value);
</script>

<template>
    <Quiz :quizData="quizData!" :quizAnswers="quizAnswerData" />
    <!-- <QuizReviewPage v-else :quizData="quizData!" /> -->
</template>