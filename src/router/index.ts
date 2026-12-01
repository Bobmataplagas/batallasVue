import { createRouter, createWebHistory } from 'vue-router';
import Inicioview from '../views/Inicioview.vue';
import Sesionview from '../views/Sesionview.vue';
import Tiendaview from '../views/Tiendaview.vue';
import Nosotrosview from '../views/Nosotrosview.vue';
import Jugarview from '../views/Jugarview.vue';
import Planesview from '@/views/Planesview.vue';
import TiendaDetalleview from '@/views/TiendaDetalleview.vue';
import JugarDetalleview from '@/views/JugarDetalleview.vue';
import Calendarview from '@/views/Calendarview.vue';
import { useSesionActiva } from '@/composables/useSesionActiva';
import { getRandomGame, lastGamePlayed } from '@/composables/useGameNavigation';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Inicioview },
    { path: '/inicio', component: Inicioview },
    { path: '/nosotros', component: Nosotrosview },
    { path: '/calendar', component: Calendarview },
    { path: '/jugar', component: Jugarview},
    { path: '/jugar/last', component: JugarDetalleview, props: true },
    { path: '/jugar/random', component: JugarDetalleview, props: true },
    { path: '/jugar/:id', component: JugarDetalleview, props: true },
    { path: '/sesion', component: Sesionview },
    { path: '/tienda/', component: Tiendaview },
    { path: '/tienda/:id', component: TiendaDetalleview, props: true },
    { path: '/planes/:id', component: Planesview, props: true },
  ],
});

router.beforeEach((to) => {
  const { isAuthenticated } = useSesionActiva();
  if ((to.path.startsWith('/jugar/') || to.path.startsWith('/calendar')) && !isAuthenticated.value) {
    return { path: '/sesion', query: { redirect: to.fullPath } };
  }

  if (to.path === '/jugar/last') {
    const gameId = lastGamePlayed();
    return { path: gameId ? `/jugar/${gameId}` : '/jugar'};
  }

  if (to.path === '/jugar/random') {
    const gameId = getRandomGame();
    return { path: gameId ? `/jugar/${gameId}` : '/jugar'};
  }
});

export default router;