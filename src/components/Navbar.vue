<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import help from '@/assets/images/help.png'
import hamburger from '@/assets/images/hamburguesa.png'
import perla from '@/assets/images/plan-perla.svg'
import diamante from '@/assets/images/plan-diamante.svg'
import platino from '@/assets/images/plan-platino.svg'
import planes from '@/assets/images/planes.png'

import NavLinks from '@/components/NavLinks.vue'
import { usePlanActive } from '@/composables/planActive'
import type { plan } from '@/interfaces/plan.interface'
import { useSesionActiva } from '@/composables/useSesionActiva'

const menuOpen = ref(false)
const router = useRouter()

const {
    isAuthenticated,
    cerrarSesion: cerrarSesionActiva
} = useSesionActiva()

const { 
    activePlanId 
} = usePlanActive()

const planImages: Record<plan['id'], string> = {
    perla,
    diamante,
    platino,
}

const activePlanImage = computed(() =>
    activePlanId.value ? planImages[activePlanId.value] : planes
)

const emit = defineEmits<{
    toggleHelp: []
}>()

function closeMenu() {
    menuOpen.value = false
}

function toggleMenu() {
    menuOpen.value = !menuOpen.value
}

function cerrarSesion() {
    cerrarSesionActiva()
    closeMenu()
    void router.replace('/inicio')
}
</script>

<template>
    <nav class="navbar" @keydown.esc="closeMenu">

        <NavLinks
            :menu-open="menuOpen"
            :active-plan-image="activePlanImage"
            :active-plan-id="activePlanId"
            :is-authenticated="isAuthenticated"
            @close-menu="closeMenu"
            @logout="cerrarSesion"
            @toggle-help="emit('toggleHelp')"
        />

        <div class="mobile-nav">
            <button
                class="menu-toggle"
                type="button"
                aria-controls="route-menu"
                :aria-expanded="menuOpen"
                aria-label="Abrir menú de navegación"
                @click="toggleMenu"
            >
                <img :src="hamburger" alt="" />
            </button>

            <button
                class="help-toggle"
                type="button"
                aria-label="Abrir ayuda"
                @click="emit('toggleHelp')"
            >
                <img :src="help" alt="" />
            </button>
        </div>

    </nav>
</template>

<style scoped>
.navbar {
    position: sticky;
    top: 0;
    z-index: 4;
    display: flex;
    flex: 0 0 74px;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.25rem;
    width: 100%;
    height: 74px;
    padding: 0.75rem clamp(1rem, 4vw, 2rem);
    box-sizing: border-box;
    border-bottom: 1px solid rgba(255, 255, 255, 0.15);
    background-color: rgba(15, 15, 25, 0.45);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
}

.menu-toggle,
.help-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0.35rem 0.55rem;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 0.5rem;
    background: rgba(15, 15, 25, 0.5);
    cursor: pointer;
}

.help-toggle {
    width: 44px;
}

.help-toggle img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.menu-toggle:focus-visible,
.help-toggle:focus-visible {
    outline: 2px solid #6be9ff;
    outline-offset: 2px;
}

.mobile-nav {
    display: none;
}

@media (max-width: 1024px) {
    .navbar {
        position: relative;
        gap: 0.35rem;
        padding: 0.5rem;
    }

    .mobile-nav {
        display: flex;
        align-items: center;
        gap: 0.45rem;
    }

    .menu-toggle,
    .help-toggle {
        width: 44px;
        height: 44px;
        padding: 0;
    }

    .menu-toggle img,
    .help-toggle img {
        width: clamp(28px, 9vw, 40px);
        height: clamp(28px, 9vw, 40px);
    }
    
}
</style>