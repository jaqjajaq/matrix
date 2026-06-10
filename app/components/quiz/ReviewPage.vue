<script setup lang="ts">
const { quizData } = defineProps<{ quizData: QuizPayload }>();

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
    score?: { total: number, correct: number };
    status: string;
    chosen_answers?: (number | null)[];
}
</script>

<template>
    <UDashboardPanel id="quizReview">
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
            <div>
                {{ quizData.score }}
            </div>
        </template>
    </UDashboardPanel>
</template>