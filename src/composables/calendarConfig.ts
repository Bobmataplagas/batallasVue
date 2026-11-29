import themePlugin from "@fullcalendar/vue3/themes/monarch"
import dayGridPlugin from "@fullcalendar/vue3/daygrid"
import interactionPlugin from "@fullcalendar/vue3/interaction"
import type { EventClickInfo } from "@fullcalendar/vue3"
import type { EventoCalendario } from "@/interfaces/calendar.interface"

export function crearConfiguracionCalendario(
    handleEventClick: (info: EventClickInfo) => void,
    eventos: EventoCalendario[]
) {
    return {
        plugins: [themePlugin, dayGridPlugin, interactionPlugin],
        initialView: "dayGridMonth",
        height: "100%",
        expandRows: true,
        fixedWeekCount: false,
        locale: "es",
        firstDay: 1,
        headerToolbar: {
            left: "prev,next today",
            center: "title",
            right: ""
        },
        prevText: "‹",
        nextText: "›",
        todayText: "Hoy",
        prevHint: "Mes anterior",
        nextHint: "Mes siguiente",
        dayMaxEvents: false,
        eventClick: handleEventClick,
        eventColor: "#a9e3f5",
        eventContrastColor: "#183746",
        events: eventos
    }
}