
import { computed, reactive, ref } from 'vue'
import type { EventClickInfo } from '@fullcalendar/vue3'
import { categorias } from '@/bases/calendar'
import { crearConfiguracionCalendario } from '@/composables/calendarConfig'
import { useCalendarEvents } from '@/composables/useCalendarEvents'
import { useSesionActiva } from '@/composables/useSesionActiva'
import { filtrarEventos } from '@/composables/filtrarEvents'
import type { EventoCalendario } from '@/interfaces/calendar.interface'

export function useCalendarPage() {
    const selectedEvent = ref<EventClickInfo | null>(null)
    const categoriaSeleccionada = ref('todos')
    const mostrarFormularioEvento = ref(false)

    const nuevoEvento = reactive({
        title: '',
        date: '',
        categoria: 'aniversarios',
        consola: '',
        lanzamiento: '',
        horario: '',
        descripcion: '',
        imagen: ''
    })

    const { isAdmin } = useSesionActiva()
    const { eventosCalendario, agregarEvento } = useCalendarEvents()

    const categoriasParaNuevoEvento = categorias.filter(
        categoria => categoria.id !== 'todos'
    )

    function handleEventClick(info: EventClickInfo) {
        selectedEvent.value = info
    }

    function closeModal() {
        selectedEvent.value = null
    }

    const eventosFiltrados = computed(() =>
        filtrarEventos(eventosCalendario.value, categoriaSeleccionada.value)
    )

    const calendarOptions = computed(() =>
        crearConfiguracionCalendario(handleEventClick, eventosFiltrados.value)
    )

    function abrirFormularioEvento() {
        if (isAdmin.value) mostrarFormularioEvento.value = true
    }

    function cerrarFormularioEvento() {
        mostrarFormularioEvento.value = false
    }

    function guardarNuevoEvento() {
        if (!isAdmin.value) return

        const requiereLanzamiento = 
            ['aniversarios', 'lanzamientos'].includes(nuevoEvento.categoria)

        const requiereHorario = nuevoEvento.categoria === 'partidas amistosas'

        const evento: EventoCalendario = {
            id: (eventosCalendario.value.length + 1).toString(),
            title: nuevoEvento.title,
            date: nuevoEvento.date,
            extendedProps: {
                categoria: nuevoEvento.categoria,
                consola: nuevoEvento.consola,
                descripcion: nuevoEvento.descripcion,
                imagen: nuevoEvento.imagen,
                ...(requiereLanzamiento && { lanzamiento: nuevoEvento.lanzamiento }),
                ...(requiereHorario && { horario: nuevoEvento.horario })
            }
        }
        agregarEvento(evento)

        Object.assign(nuevoEvento, {
            title: '',
            date: '',
            categoria: 'aniversarios',
            consola: '',
            lanzamiento: '',
            horario: '',
            descripcion: '',
            imagen: ''
        })

        mostrarFormularioEvento.value = false
    }

    return {
        selectedEvent,
        categoriaSeleccionada,
        mostrarFormularioEvento,
        nuevoEvento,
        isAdmin,
        categorias,
        categoriasParaNuevoEvento,
        calendarOptions,
        handleEventClick,
        closeModal,
        abrirFormularioEvento,
        cerrarFormularioEvento,
        guardarNuevoEvento
    }
}