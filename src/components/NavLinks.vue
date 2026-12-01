<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import home from '@/assets/images/RetroPiñata_logo.png'
import calendar from '@/assets/images/calendar.png'
import play from '@/assets/images/play.png'
import shop from '@/assets/images/Eshop logo.gif'
import sesion from '@/assets/images/profile.png'
import logout from '@/assets/images/logout.png'
import help from '@/assets/images/help.png'
import type { plan } from '@/interfaces/plan.interface'

const props = defineProps<{
    menuOpen: boolean
    activePlanImage: string
    activePlanId: plan['id'] | null
    isAuthenticated: boolean
}>()

const emit = defineEmits<{
    closeMenu: []
    logout: []
    toggleHelp: []
}>()

const showMenu1 = ref(false)
const showMenu2 = ref(false)

function closeMenu() {
    emit('closeMenu')
}
</script>

<template>
    <div class="desktop-nav nav-section nav-left">
        <RouterLink class="nav-icon icon-home" to="/inicio" aria-label="Inicio - RetroPiñata" title="Inicio">
            <img :src="home" alt="Inicio" />
            <span class="brand-name">RetroPiñata</span>
        </RouterLink>
    </div>
    <div class="desktop-nav nav-section nav-center">
        <RouterLink class="nav-icon icon-calendar" to="/calendar" aria-label="Noticias" title="Noticias">
            <img :src="calendar" alt="Noticias" />
        </RouterLink>

        <div class="dropdown" @mouseenter="showMenu1 = true" @mouseleave="showMenu1 = false">
            <RouterLink class="nav-icon icon-play" to="/jugar" aria-label="Jugar">
                <img :src="play" alt="Jugar" />
            </RouterLink>
            <div v-if="showMenu1" class="dropdown-content">
                <RouterLink to="/jugar/last"> Seguir jugando </RouterLink>
                <RouterLink to="/jugar/random"> Al azar </RouterLink>
            </div>
        </div>

        <RouterLink class="nav-icon icon-shop"
            to="/tienda" aria-label="Tienda" title="Tienda">
            <img :src="shop" alt="Tienda" />
        </RouterLink>
    </div>

    <div class="desktop-nav nav-section nav-right">
        <div class="dropdown" @mouseenter="showMenu2 = true" @mouseleave="showMenu2 = false" >
            <div class="nav-icon icon-plans" aria-label="Planes">
                <img :src="props.activePlanImage" :alt="'Planes'"/>
            </div>
            <div v-if="showMenu2" class="dropdown-content">
                <RouterLink to="/planes/perla"> Plan Perla </RouterLink>
                <RouterLink to="/planes/platino"> Plan Platino </RouterLink>
            </div>
        </div>

        <button
            class="nav-icon icon-help"
            type="button"
            aria-label="Ayuda"
            title="Ayuda"
            @click="emit('toggleHelp')"
        >
            <img :src="help" alt="Ayuda" />
        </button>

        <button 
            v-if="props.isAuthenticated" class="nav-icon icon-logout" type="button" 
            aria-label="Cerrar sesión" title="Cerrar sesión" @click="emit('logout')">
            <img :src="logout" alt="Cerrar sesión"/>
        </button>

        <RouterLink 
            v-else class="nav-icon icon-profile" to="/sesion" 
            aria-label="Iniciar sesión" title="Iniciar sesión">
            <img :src="sesion" alt="Iniciar sesión" />
        </RouterLink>
    </div>

    <!-- MENÚ DE HAMBURGUESA -->
    <div
        v-if="props.menuOpen" id="route-menu" class="route-menu">
        <RouterLink class="route-link" to="/inicio" @click="closeMenu">
            <img :src="home" alt="" />
            <span>Inicio</span>
        </RouterLink>

        <RouterLink class="route-link" to="/calendar" @click="closeMenu">
            <img :src="calendar" alt="" />
            <span>Noticias</span>
        </RouterLink>

        <RouterLink class="route-link" to="/jugar" @click="closeMenu">
            <img :src="play" alt="" />
            <span>Jugar</span>
        </RouterLink>

        <RouterLink class="route-sub-link" to="/jugar/last" @click="closeMenu">
            · Seguir jugando
        </RouterLink>

        <RouterLink class="route-sub-link" to="/jugar/random" @click="closeMenu">
            · Jugar al azar
        </RouterLink>

        <RouterLink class="route-link" to="/tienda" @click="closeMenu">
            <img :src="shop" alt="" />
            <span>Tienda</span>
        </RouterLink>

        <div class="route-group">
            <div class="route-link route-group-heading">
                <img :src="props.activePlanImage" :alt="'Planes'"/>
                <span>Planes</span>
            </div>

            <RouterLink class="route-sub-link" to="/planes/perla" @click="closeMenu">
                · Plan Perla
            </RouterLink>

            <RouterLink class="route-sub-link" to="/planes/platino" @click="closeMenu">
                · Plan Platino
            </RouterLink>
        </div>

        <RouterLink
            v-if="!props.isAuthenticated" class="route-link" to="/sesion" @click="closeMenu">
            <img :src="sesion" alt="" />
            <span>Iniciar sesión</span>
        </RouterLink>

        <button v-else class="route-link logout-link" type="button" @click="emit('logout')">
            <img :src="logout" alt="" />
            <span>Cerrar sesión</span>
        </button>
    </div>
</template>

<style scoped>
.desktop-nav {
    display: flex;
}

.nav-section {
    display: flex;
    align-items: center;
    gap: 1.25rem;
}

.nav-center {
    justify-content: center;
}

.nav-right {
    justify-content: flex-end;
}

.nav-icon img {
    display: block;
    width: 48px;
    height: 48px;
    object-fit: contain;
}

.nav-icon {
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
}

.icon-home {
    position: relative;
}

.brand-name {
    position: absolute;
    top: 50%;
    left: calc(100% + 1.5rem);
    transform: translateY(-50%);
    color: #fff;
    font-size: 2.6rem;
    font-weight: 700;
    white-space: nowrap;
}

.icon-home img {
    transform: scale(200%);
}

.icon-calendar img {
    transform: scale(220%);
    padding-top: 4.2%;
}

.icon-play img {
    transform: scale(200%);
}

.icon-shop img {
    transform: scale(235%);
    padding-left: 5%;
}

.icon-profile img {
    transform: scale(265%);
    padding-bottom: 1%;
    padding-left: 10%;
}

.icon-help img {
    transform: scale(190%);
}

.icon-logout img {
    transform: scale(204%);
    padding-bottom: 1%;
    padding-left: 10%;
}

.icon-calendar:hover img {
    transform: scale(200%);
}

.icon-play:hover img,
.icon-shop:hover img,
.icon-help:hover img,
.icon-logout:hover img {
    transform: scale(180%);
}

.icon-profile:hover img {
    transform: scale(240%);
}

.icon-home:hover img {
    filter: brightness(1.35);
}

.nav-icon img {
    transition: transform 0.2s ease, filter 0.2s ease;
}

/* TOOLTIP */
.desktop-nav .nav-icon {
    position: relative;
}

/* Estilos del tooltip */
.desktop-nav .nav-icon:not(.icon-play):not(.icon-plans)::after {
    content: attr(title);
    position: absolute;
    top: calc(100% + 12px);
    left: 50%;
    transform: translateX(-50%) translateY(-5px);

    padding: 0.35rem 0.65rem;
    border-radius: 0.4rem;

    background: rgba(20, 20, 30, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.2);

    color: white;
    font-size: 1.2rem;
    white-space: nowrap;

    opacity: 0;
    visibility: hidden;
    pointer-events: none;

    transition: opacity 0.2s ease, transform 0.2s ease;
    z-index: 200;
}

/* Mostrar tooltip al pasar el mouse */
.desktop-nav .nav-icon:not(.icon-play):not(.icon-plans):hover::after {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0);
}


/* DROPDOWNS */

.dropdown {
    position: relative;
}

.dropdown-content {
    position: absolute;
    top: 100%;
    z-index: 100;
    min-width: 10rem;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 0.4rem;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 0.75rem;
    background: rgba(26, 27, 38, 0.96);
    box-shadow: 0 0.75rem 2rem rgba(0, 0, 0, 0.35);
}

.nav-right > .dropdown .dropdown-content {
    right: 0;
}

.dropdown-content a {
    padding: 5%;
    border-radius: 0.45rem;
    color: #fff;
    font-size: 1.5rem;
    text-decoration: none;
    transition: background-color 0.2s ease, transform 0.2s ease;
}

.dropdown-content a:hover {
    background: rgba(110, 198, 204, 0.25);
    transform: translateX(0.15rem);
}

/* MENÚ MÓVIL */

.route-menu {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: clamp(0.75rem, 3vw, 2rem);
    z-index: 10;

    display: flex;
    width: min(20rem, calc(100vw - 1.5rem));
    max-height: calc(100svh - 90px);
    flex-direction: column;
    gap: 0.2rem;
    overflow-y: auto;

    padding: 0.65rem;
    box-sizing: border-box;

    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 0.75rem;

    background: rgba(26, 27, 38, 0.98);
    box-shadow: 0 0.75rem 2rem rgba(0, 0, 0, 0.4);
}

.route-link,
.route-sub-link {
    display: flex;
    min-height: 42px;
    align-items: center;
    gap: 0.75rem;
    padding: 0.4rem 0.65rem;
    border-radius: 0.45rem;
    box-sizing: border-box;
    color: #fff;
    font-size: 1rem;
    text-decoration: none;
    transition: background-color 160ms ease;
}

.route-link:hover,
.route-sub-link:hover {
    background: rgba(110, 198, 204, 0.22);
}

.route-link img {
    flex: 0 0 32px;
    width: 32px;
    height: 32px;
    object-fit: contain;
}

.route-sub-link {
    min-height: 36px;
    padding-left: 3.5rem;
    color: #dceaf0;
    font-size: 0.9rem;
}

.route-group {
    display: flex;
    flex-direction: column;
}

.route-group-heading {
    cursor: default;
}

.logout-link {
    width: 100%;
    border: 0;
    background: transparent;
    text-align: left;
    cursor: pointer;
}

@media (min-width: 1025px) {
    .route-menu {
        display: none;
    }
}

@media (max-width: 1024px) {
    .desktop-nav {
        display: none;
    }

    .route-menu {
        right: 0.5rem;
        width: min(20rem, calc(100vw - 1rem));
    }
}
</style>