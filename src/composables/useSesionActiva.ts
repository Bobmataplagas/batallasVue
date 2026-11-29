import { computed, ref } from 'vue'
import { clearActivePlan } from '@/composables/planActive'

export type tipoSesion = 'admin' | 'usuario'

const adminEmail = 'admin@retropinata.com'
const adminPassword = 'admin123'

const tipoActivo = ref<tipoSesion | null>(null)
const isAuthenticated = computed(() => tipoActivo.value !== null)
const isAdmin = computed(() => tipoActivo.value === 'admin')

function guardarSesion(tipo: tipoSesion) {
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
