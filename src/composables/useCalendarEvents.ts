import { computed, ref } from 'vue'
import { eventos as eventosIniciales } from '@/bases/calendar'
import type { EventoCalendario } from '@/interfaces/calendar.interface'

const eventosPersonalizados = ref<EventoCalendario[]>([])

const eventosCalendario = computed(() => [
    ...eventosIniciales,
    ...eventosPersonalizados.value
])

export function useCalendarEvents() {
    function agregarEvento(evento: EventoCalendario) {
        eventosPersonalizados.value.push(evento)
    }

    return {
        eventosCalendario,
        agregarEvento
    }
}