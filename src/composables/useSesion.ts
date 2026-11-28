import { ref } from 'vue'
import { useSesionActiva } from '@/composables/useSesionActiva'

export function useSesion() {
    const { iniciarSesion, registrarUsuario } = useSesionActiva()
    const nombre = ref('')
    const telefono = ref('')
    const edad = ref('')
    const correo = ref('')
    const contraseña = ref('')
    const esRegistro = ref(false)
    const enviado = ref(false)
    const noenviado = ref(false)

    function confirmarInscripcion() {
        const camposRequeridos = esRegistro.value
            ? [nombre.value, telefono.value, edad.value, correo.value, contraseña.value]
            : [correo.value, contraseña.value]

        if (camposRequeridos.some((campo) => !campo.trim())) {
            noenviado.value = true
            enviado.value = false
        } else {
            noenviado.value = false
            enviado.value = true
            if (esRegistro.value) {
                registrarUsuario()
            } else {
                iniciarSesion(correo.value, contraseña.value)
            }
        }
    }

    function cambiarModo() {
        esRegistro.value = !esRegistro.value
        noenviado.value = false
        enviado.value = false
    }

    return {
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
    }
}