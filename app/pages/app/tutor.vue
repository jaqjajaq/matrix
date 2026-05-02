<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const chats = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
    {
      label: 'My first chat',
    },
    {
      label: 'What are integrals?',
    },
    {
      label: 'What is igneous rock?',
    },
    {
      label: 'Study tips and advice',
    },
    {
      label: 'Math tips and tricks',
    },
  ],
])

const actions = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'New chat',
      icon: 'i-lucide-plus',
    },
    {
      label: 'Search',
      icon: 'i-lucide-search',
    },
  ],
])

const messages = ref([
  {
    id: '1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: 'Hello! I am your AI Tutor. I see you just finished the Diagnostic Mock Exam for Mathematics. How can I help you review today?'
      }
    ]
  },
  {
    id: '2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q',
    role: 'user',
    parts: [
      {
        type: 'text',
        text: 'Can you explain question 14? I got it wrong. It was about logarithms.'
      }
    ]
  },
  {
    id: '3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: "Of course! Let's break down Question 14. The problem asked you to solve for x in the following equation:\n\nlog₂(x) + log₂(x - 3) = 2\n\nHere is the step-by-step solution to find where you went wrong:\n\n1. **Use the Product Rule of Logarithms:** Recall that log_b(m) + log_b(n) = log_b(m * n). Applying this to the left side gives us:\nlog₂(x * (x - 3)) = 2\n\n2. **Convert to Exponential Form:** Remember that log_b(y) = c is the exact same thing as b^c = y. So, we convert the equation to:\n2² = x(x - 3)\n\n3. **Simplify and Solve the Quadratic:**\n4 = x² - 3x\nWait, let's move everything to one side to get zero:\nx² - 3x - 4 = 0\n\nNow, we factor the quadratic equation:\n(x - 4)(x + 1) = 0\nThis gives us two possible mathematical solutions: x = 4 or x = -1.\n\n4. **Check for Extraneous Solutions:** Logarithms are only mathematically defined for strictly positive numbers. If we plug x = -1 back into the very first equation, we get log₂(-1), which is undefined. Therefore, we must throw that answer out.\n\nThe only valid solution is x = 4."
      }
    ]
  },
  {
    id: '4d5e6f7g-8h9i-0j1k-2l3m-4n5o6p7q8r9s',
    role: 'user',
    parts: [
      {
        type: 'text',
        text: 'Oh wow, I see. I completely forgot to check for extraneous solutions at the end. I chose the option that said "x = -1, x = 4".'
      }
    ]
  },
  {
    id: '5e6f7g8h-9i0j-1k2l-3m4n-5o6p7q8r9s0t',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: 'That is an incredibly common trap on the UPCAT! They almost always include the extraneous solution as one of the multiple-choice options just to catch students who forget that final step. Always remember: the domain of a logarithmic function log_b(x) requires x > 0.\n\nWould you like to try a similar practice problem right now to lock in this concept before we move on to the next mistake?'
      }
    ]
  },
  {
    id: '6f7g8h9i-0j1k-2l3m-4n5o-6p7q8r9s0t1u',
    role: 'user',
    parts: [
      {
        type: 'text',
        text: 'Yes please, give me a similar one.'
      }
    ]
  },
  {
    id: '7g8h9i0j-1k2l-3m4n-5o6p-7q8r9s0t1u2v',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: 'Alright, here is your redemption problem:\n\nSolve for x: log₃(x + 2) + log₃(x - 6) = 2\n\nTake your time, work it out on some scratch paper using the 4 steps we just reviewed, and let me know what your final answer is!'
      }
    ]
  },
  {
    id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    role: 'user',
    parts: [
      {
        type: 'text',
        text: 'Wait, let me get my calculator really quick.'
      }
    ]
  },
  {
    id: '9i0j1k2l-3m4n-5o6p-7q8r-9s0t1u2v3w4x',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: 'Remember, the actual UPCAT and ACET exams do not allow calculators! Try to solve this quadratic equation purely by factoring or using the quadratic formula by hand. It will be great practice for test day. Let me know if you get stuck on the factoring!'
      }
    ]
  },
  {
    id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    role: 'user',
    parts: [
      {
        type: 'text',
        text: 'Wait, let me get my calculator really quick.'
      }
    ]
  },
  {
    id: '9i0j1k2l-3m4n-5o6p-7q8r-9s0t1u2v3w4x',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: 'Remember, the actual UPCAT and ACET exams do not allow calculators! Try to solve this quadratic equation purely by factoring or using the quadratic formula by hand. It will be great practice for test day. Let me know if you get stuck on the factoring!'
      }
    ]
  },
  {
    id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    role: 'user',
    parts: [
      {
        type: 'text',
        text: 'Wait, let me get my calculator really quick.'
      }
    ]
  },
  {
    id: '9i0j1k2l-3m4n-5o6p-7q8r-9s0t1u2v3w4x',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: 'Remember, the actual UPCAT and ACET exams do not allow calculators! Try to solve this quadratic equation purely by factoring or using the quadratic formula by hand. It will be great practice for test day. Let me know if you get stuck on the factoring!'
      }
    ]
  },
  {
    id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    role: 'user',
    parts: [
      {
        type: 'text',
        text: 'Wait, let me get my calculator really quick.'
      }
    ]
  },
  {
    id: '9i0j1k2l-3m4n-5o6p-7q8r-9s0t1u2v3w4x',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: 'Remember, the actual UPCAT and ACET exams do not allow calculators! Try to solve this quadratic equation purely by factoring or using the quadratic formula by hand. It will be great practice for test day. Let me know if you get stuck on the factoring!'
      }
    ]
  },
])

definePageMeta({
  layout: 'sidebar',
});
</script>

<template>
  <UDashboardPanel id="chat" resizable :ui="{
    body: 'sm:p-0 p-0'
  }">
    <template #header>
      <!-- Header Navbar -->
      <UDashboardNavbar title="AI Tutor">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <TokenDisplay></TokenDisplay>

          <!-- Mobile Slideover for Chat History -->
          <USlideover title="Chats" close-icon="i-lucide-arrow-right">
            <UButton variant="soft" color="neutral" icon="i-lucide-messages-square" class="sm:hidden ml-2" />

            <template #body>
              <UNavigationMenu orientation="vertical" :items="actions" />
              <USeparator class="py-4" />
              <UNavigationMenu orientation="vertical" :items="chats" />
            </template>
          </USlideover>
        </template>

      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="flex flex-row h-full">
        <TutorSidebar :actions="actions" :chats="chats" />

        <!-- Chat Interface -->
        <div class="flex-1 flex flex-col min-h-0">
          <div class="flex-1 flex flex-col h-full w-full max-w-3xl mx-auto min-h-0 relative">
            <UChatMessages 
              class="flex overflow-y-auto no-scrollbar pt-6 sm:pt-24 pb-64 sm:pb-56 sm:px-8" 
              :messages="messages" 
              :assistant="{
                avatar: { icon: 'hugeicons:teacher' },
              }" 
              :auto-scroll="{
                color: 'neutral',
                variant: 'outline'
              }" 
            />

            <div class="shrink-0 px-4 absolute bottom-4 sm:bottom-12 left-0 w-full z-10">
              <UChatPrompt variant="subtle">
                <UChatPromptSubmit />
              </UChatPrompt>
            </div>
          </div>
        </div>

      </div>
    </template>
  </UDashboardPanel>
</template>
