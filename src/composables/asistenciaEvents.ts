import { ref } from 'vue'
import type { EventoAsistire } from '@/interfaces/calendar.interface'

const eventosAsistire = ref<EventoAsistire[]>([])

function asistirEvento(evento: EventoAsistire) {
    const yaExiste = eventosAsistire.value.some(
        e => e.id === evento.id
    )
    if (!yaExiste) {
        eventosAsistire.value.push(evento)
    }
}

function yaAsiste(eventoId: string) {
    return eventosAsistire.value.some(
        evento => evento.id === eventoId
    )
}

function dejarDeAsistir(eventoId: string) {
    eventosAsistire.value = eventosAsistire.value.filter(
        evento => evento.id !== eventoId
    )
}

export function useAsistenciaEventos() {
    return {
        eventosAsistire,
        asistirEvento,
        yaAsiste,
        dejarDeAsistir
    }
}