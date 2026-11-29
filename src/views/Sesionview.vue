<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useRoute, useRouter } from 'vue-router'
import { useSesion } from '@/composables/useSesion'
import tomodachi from '@/assets/images/tomodachi.gif'

const route = useRoute()
const router = useRouter()
const loginRequiredMessage = computed(() => {
    const redirect = route.query.redirect
    if (typeof redirect !== 'string') return ''
    if (redirect.startsWith('/jugar/')) return 'Necesitas iniciar sesión antes de jugar'
    if (redirect.startsWith('/calendar')) return 'Necesitas iniciar sesión antes de usar el calendario'
    if (redirect.startsWith('/planes/')) return 'Necesitas iniciar sesión antes de obtener un plan'
    return ''
})

const {
    nombre,
    telefono,
    edad,
    correo,
    contraseña,
    esRegistro,
    enviado,
    noenviado,
    confirmarInscripcion,
    cambiarModo
} = useSesion()

function handleSubmit() {
    confirmarInscripcion()
    if (!enviado.value) return

    const redirect = route.query.redirect
    const destination =
        typeof redirect === 'string' && redirect.startsWith('/')
            ? redirect
            : '/inicio'
    void router.replace(destination)
}

</script>

<template>
    <main class="text-left enrollment-page sesion-view">
        <RouterLink :to="`/inicio`" class="back-link">← Volver al inicio</RouterLink>
        <section class="session-card">
            <div class="text-center">
                <h1 class="color3">{{ esRegistro ? 'Registrarse' : 'Iniciar Sesión' }}</h1>
                <p v-if="loginRequiredMessage" class="login-required" role="status">
                    {{ loginRequiredMessage }}
                </p>
                <p v-if="!esRegistro" class="login-hint">
                    Admin: admin@retropinata.com / admin123.
                </p>
                <button v-if="!enviado" class="mode-toggle" type="button" @click="cambiarModo">
                    <h3 class="color4">{{ esRegistro ? '¿Ya tienes cuenta? Inicia sesión' : 'Regístrate aquí para unirte' }}</h3>
                </button>
            </div>
            <form v-if="!enviado" class="enrollment-form" @submit.prevent="handleSubmit">
                <input v-if="esRegistro" v-model="nombre" placeholder="Nombre" aria-label="Nombre">
                <input v-if="esRegistro" v-model="telefono" placeholder="Teléfono" aria-label="Teléfono">
                <input v-if="esRegistro" v-model="edad" placeholder="Edad" aria-label="Edad">
                <input v-model="correo" type="email" placeholder="Correo electrónico" aria-label="Correo electrónico">
                <input v-model="contraseña" type="password" placeholder="Contraseña" aria-label="Contraseña">
                <div class="submit-action">
                    <button class="submit-button" type="submit">{{ esRegistro ? 'Registrarse' : 'Iniciar sesión' }}</button>
                    <img :src="tomodachi" alt="" aria-hidden="true">
                </div>
            </form>
            <p v-if="noenviado" class="color3"><strong>Por favor, complete todos los campos</strong></p>
            <p v-if="enviado" class="color3"><strong>¡Disfrute jugar en nuestra plataforma!</strong></p>
        </section>
    </main>
</template>

<style scoped>
.enrollment-page {
    z-index: 3;
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-width: 0;
    min-height: 0;
    margin: 0 auto;
    padding: clamp(0.75rem, 2.5vh, 2rem) clamp(0.75rem, 4vw, 2rem);
    box-sizing: border-box;
}

.back-link {
    display: inline-block;
    width: min(100%, 36rem);
    margin: 0 auto 0.75rem;
    color: rgb(0, 10, 153);
    font-size: clamp(1rem, 2.4vw, 1.5rem);
    line-height: 1.4;
}

.session-card {
    width: min(100%, 36rem);
    margin: 0 auto;
    padding: clamp(1rem, 3vw, 1.75rem);
    box-sizing: border-box;
    border: 1px solid rgba(8, 8, 8, 0.2);
    border-radius: 12px;
    background: rgba(201, 201, 201, 0.349);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
}

.session-card > .text-center {
    margin-top: 0;
    padding-top: 0;
}

.session-card .text-center h1 {
    margin: 0 0 0.75rem;
    font-size: clamp(1.6rem, 5vw, 2.5rem);
}

.login-hint {
    margin: 0 0 0.75rem;
    color: #242424;
    font-size: clamp(0.85rem, 2.5vw, 1rem);
}

.login-required {
    margin: 0 0 0.75rem;
    color: #8b1e1e;
    font-weight: 700;
}

.mode-toggle {
    max-width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
}

.mode-toggle h3 {
    margin: 0;
    font-size: clamp(0.9rem, 2.8vw, 1.2rem);
    line-height: 1.4;
}

.enrollment-form {
    width: min(100%, 28rem);
    margin: 0 auto;
}

.session-card > p {
    margin: 0.5rem 0 0;
    text-align: center;
    font-size: clamp(0.95rem, 2.8vw, 1.2rem);
}

.enrollment-form input {
    display: block;
    width: 100%;
    min-width: 0;
    min-height: 2.4rem;
    margin: 0.2rem 0 0.55rem;
    padding: 0.45rem 0.6rem;
    border: 3px solid #0f0707;
    background-color: rgba(255, 228, 196, 0.555);
    border-radius: 0.4rem;
    font: inherit;
    font-size: clamp(0.9rem, 2.6vw, 1rem);
    box-sizing: border-box;
}

.submit-button {
    margin-top: 0.25rem;
    padding: 0.55rem 0.9rem;
    border: 0;
    border-radius: 0.5rem;
    background: #ff7e42;
    color: white;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
}

.submit-action {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
}

.submit-action img {
    width: 3.5rem;
    height: 3.5rem;
    object-fit: contain;
}

.submit-button:hover {
    background: #aa5217
}

:global(#app:has(.sesion-view)) {
    height: auto;
    min-height: 100svh;
    overflow-x: hidden;
    overflow-y: auto;
    background-image: url('../assets/images/sesion.gif');
    background-position: center bottom;
    background-size: cover;
    background-repeat: no-repeat;
    background-attachment: fixed;
}

:global(#app:has(.sesion-view) .route-content) {
    flex: 1 0 auto;
    height: auto;
    min-height: calc(100svh - 74px);
}

@media (max-height: 650px) {
    .enrollment-page {
        justify-content: flex-start;
        padding-block: 0.75rem;
    }

    .session-card {
        padding: 0.85rem;
    }
}

@media (max-width: 420px) {
    .enrollment-page {
        padding-inline: 0.65rem;
    }

    .session-card {
        padding: 0.85rem;
    }

    .enrollment-form input {
        border-width: 2px;
    }
}

</style>
