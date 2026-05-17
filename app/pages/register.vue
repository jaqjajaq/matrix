<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent, AuthFormField } from '@nuxt/ui'

const toast = useToast()

const supabase = useSupabaseClient()
const user = useSupabaseUser()

watchEffect(() => {
    if (user.value) {
        navigateTo('/app')
    }
})

const fields: AuthFormField[] = [{
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'Enter your email',
    required: true
}, {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    required: true
}]

const providers = [{
    label: 'Google',
    icon: 'i-simple-icons-google',
    onClick: () => {
        toast.add({ title: 'Google', description: 'Sign up with Google' })
    }
}]

const schema = z.object({
    email: z.email('Invalid email'),
    password: z.string('Password is required').trim().min(8, 'Must be at least 8 characters')
})

type Schema = z.output<typeof schema>

const infoMessage = ref('');
const errorMessage = ref('');
const isLoading = ref(false);

async function onSubmit(payload: FormSubmitEvent<Schema>) {
    infoMessage.value = '';
    errorMessage.value = '';
    isLoading.value = true;

    const { data, error } = await supabase.auth.signUp({
        email: payload.data.email,
        password: payload.data.password,
        options: {
            emailRedirectTo: `${window.location.origin}/confirm`,
        }
    })

    isLoading.value = false;

    if (error) {
        console.log(error)
        errorMessage.value = error.message;
        return;
    }

    infoMessage.value = 'Check your email to confirm your account';
}

/*
function onSubmit(payload: FormSubmitEvent<Schema>) {
    console.log('Submitted', payload)

    toast.add({
        title: `Email: ${payload.data.email}`,
        description: `Password: ${payload.data.password}`,
        icon: 'i-lucide-calendar-days'
    })
}
*/
</script>

<template>
    <div class="flex flex-col items-center justify-center gap-4 p-4">
        <UPageCard class="w-full max-w-md">
            <UAuthForm 
                :schema="schema" 
                title="Register" 
                description="Enter your credentials to create your account."
                icon="i-lucide-user" 
                :fields="fields" 
                :providers="providers" 
                @submit="onSubmit"
                :loading="isLoading"
            >
                <template #validation>
                    <UAlert 
                        v-if="errorMessage" 
                        color="error" 
                        icon="i-lucide-info" 
                        title="Error"
                        :description="errorMessage"
                        variant="subtle"
                    />
                    <UAlert 
                        v-if="infoMessage"
                        color="success" 
                        icon="i-lucide-info" 
                        title="Success"
                        :description="infoMessage"
                        variant="subtle"
                    />
                </template>
            </UAuthForm>
        </UPageCard>
    </div>
</template>
