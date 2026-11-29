import type { EventoCalendario } from '@/interfaces/calendar.interface'

export function filtrarEventos(
    eventos: EventoCalendario[],
    categoria: string
): EventoCalendario[] {

    if (categoria === "todos") {
        return eventos;
    }

    return eventos.filter(
        evento => evento.extendedProps.categoria === categoria
    );
}
