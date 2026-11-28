import { computed, ref } from 'vue'
import { clearActivePlan } from '@/composables/planActive'

export type tipoSesion = 'admin' | 'usuario'

const storageKey = 'retropinata-session-v2'
const adminEmail = 'admin@retropinata.com'
const adminPassword = 'admin123'

function cargarTipoSesion(): tipoSesion | null {
    const storedRole = typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) : null
    return storedRole === 'admin' || storedRole === 'usuario' ? storedRole : null
}

const tipoActivo = ref<tipoSesion | null>(cargarTipoSesion())
const isAuthenticated = computed(() => tipoActivo.value !== null)
const isAdmin = computed(() => tipoActivo.value === 'admin')

function guardarSesion(tipo: tipoSesion) {
    window.localStorage.setItem(storageKey, tipo)
    tipoActivo.value = tipo
}

export function useSesionActiva() {
    function iniciarSesion(correo: string, contraseña: string) {
        const esAdmin = correo === adminEmail && contraseña === adminPassword
        const tipo: tipoSesion = esAdmin ? 'admin' : 'usuario'
        guardarSesion(tipo)
        return tipo
    }

    function registrarUsuario() {
        guardarSesion('usuario')
    }

    function cerrarSesion() {
        window.localStorage.removeItem(storageKey)
        tipoActivo.value = null
        clearActivePlan()
    }

    return {
        tipoActivo,
        isAuthenticated,
        isAdmin,
        iniciarSesion,
        registrarUsuario,
        cerrarSesion
    }
}
