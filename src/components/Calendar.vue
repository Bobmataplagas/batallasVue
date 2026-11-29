<script setup lang="ts">
import FullCalendar from "@fullcalendar/vue3";
import "@fullcalendar/vue3/skeleton.css";
import "@fullcalendar/vue3/themes/monarch/theme.css";
import "@fullcalendar/vue3/themes/monarch/palettes/blue.css";
import { useCalendarPage } from '@/composables/useCalendarPage'
import { useAsistenciaEventos } from "@/composables/asistenciaEvents";

const {
    selectedEvent,
    categoriaSeleccionada,
    mostrarFormularioEvento,
    nuevoEvento,
    isAdmin,
    categorias,
    categoriasParaNuevoEvento,
    calendarOptions,
    closeModal,
    abrirFormularioEvento,
    cerrarFormularioEvento,
    guardarNuevoEvento
} = useCalendarPage()

const {
    eventosAsistire,
    asistirEvento,
    yaAsiste,
    dejarDeAsistir
} = useAsistenciaEventos()

</script>

<template>
    <section class="calendar-page" aria-labelledby="calendar-title">
        <header class="calendar-heading">
            <div class="calendar-heading-copy">
                <span class="calendar-eyebrow">Próximos lanzamientos y aniversarios</span>
                <h1 id="calendar-title" class="calendar-title">Retro🪅News</h1>
            </div>
            <button
                v-if="isAdmin"
                class="calendar-add-button"
                type="button"
                aria-label="Agregar evento"
                title="Agregar evento"
                @click="abrirFormularioEvento"
            >
                +
            </button>
        </header>

        <nav class="calendar-filters" aria-label="Filtrar eventos">
            <button
                v-for="categoria in categorias"
                :key="categoria.id"
                type="button"
                :class="{ active: categoriaSeleccionada === categoria.id }"
                @click="categoriaSeleccionada = categoria.id"
            >
                {{ categoria.nombre }}
            </button>
        </nav>

        <div class="calendar-container">
            <FullCalendar :options="calendarOptions" />
        </div>

        <div v-if="eventosAsistire.length > 0" class="eventos-asistire">
            <h2>Eventos a los que asistirás</h2>
            <div class="eventos-lista">
                <article v-for="evento in eventosAsistire" :key="evento.id" class="evento-asistire">
                    <div class="evento-info">
                        <h3>{{ evento.title }}</h3>
                        <p v-if="evento.extendedProps?.consola">
                            <strong>Consola:</strong>
                            {{ evento.extendedProps.consola }}
                        </p>
                        <p v-if="evento.extendedProps?.lanzamiento">
                            <strong>Lanzamiento:</strong>
                            {{ evento.extendedProps.lanzamiento }}
                        </p>
                        <p v-if="evento.extendedProps?.horario">
                            <strong>Hora:</strong>
                            {{ evento.extendedProps.horario }}
                        </p>
                    </div>

                    <button type="button" class="quitar-asistencia" @click="dejarDeAsistir(evento.id)">
                        Cancelar asistencia
                    </button>
                </article>
            </div>
        </div>
    </section>

    <div v-if="selectedEvent" class="modal-overlay" @click.self="closeModal">
        <section class="modal" role="dialog" aria-modal="true" :aria-label="selectedEvent.event.title">
            <button class="close-button" type="button" aria-label="Cerrar" @click="closeModal">x</button>
            <h2>{{ selectedEvent.event.title }}</h2>
            <p class="modal-detail">
                <strong>Consola:</strong> {{ selectedEvent.event.extendedProps.consola }}
            </p>
            <p  v-if="selectedEvent.event.extendedProps.lanzamiento" class="modal-detail">
                <strong>Lanzamiento:</strong> {{ selectedEvent.event.extendedProps.lanzamiento }}
            </p>
            <p  v-if="selectedEvent.event.extendedProps.horario" class="modal-detail">
                <strong>Hora:</strong> {{ selectedEvent.event.extendedProps.horario }}
            </p>
            <p class="descripcion">
                {{ selectedEvent.event.extendedProps.descripcion }}
            </p>
            <img
                v-if="selectedEvent.event.extendedProps.imagen"
                :src="selectedEvent.event.extendedProps.imagen"
                :alt="selectedEvent.event.title"
                class="game-image"
            >
            <button class="close-modal" type="button" @click="closeModal">Cerrar</button>
            <button
                v-if="selectedEvent"
                class="asistir-modal"
                type="button"
                @click="asistirEvento(selectedEvent.event)">
                {{ yaAsiste(selectedEvent.event.id) ? 'Asistiendo ✓' : 'Asistir' }}
            </button>
        </section>
    </div>

    <div
        v-if="isAdmin && mostrarFormularioEvento"
        class="modal-overlay"
        @click.self="cerrarFormularioEvento"
    >
        <section class="modal modal--event-form" role="dialog" aria-modal="true" aria-labelledby="event-form-title">
            <button
                class="close-button"
                type="button"
                aria-label="Cerrar"
                @click="cerrarFormularioEvento"
            >x</button>
            <h2 id="event-form-title" class="event-form-title">Agregar evento</h2>

            <form class="event-form" @submit.prevent="guardarNuevoEvento">
                <label class="event-form-field">
                    Nombre del evento
                    <input v-model="nuevoEvento.title" type="text" required maxlength="120">
                </label>

                <label class="event-form-field">
                    Categoría
                    <select v-model="nuevoEvento.categoria" required>
                        <option
                            v-for="categoria in categoriasParaNuevoEvento"
                            :key="categoria.id"
                            :value="categoria.id"
                        >
                            {{ categoria.nombre }}
                        </option>
                    </select>
                </label>

                <label class="event-form-field">
                    Fecha del evento
                    <input v-model="nuevoEvento.date" type="date" required>
                </label>

                <label class="event-form-field">
                    Consola o plataforma
                    <input v-model="nuevoEvento.consola" type="text" required>
                </label>

                <label
                    v-if="nuevoEvento.categoria === 'aniversarios' || nuevoEvento.categoria === 'lanzamientos'" class="event-form-field event-form-field--full">
                    Día de lanzamiento
                    <input
                        v-model="nuevoEvento.lanzamiento"
                        type="text"
                        placeholder="Ej. 18 de noviembre de 2016"
                        required
                    >
                </label>

                <label
                    v-if="nuevoEvento.categoria === 'partidas amistosas'" class="event-form-field">
                    Horario
                    <input v-model="nuevoEvento.horario" type="text" placeholder="Ej. 18:00-20:00" required>
                </label>

                <label class="event-form-field event-form-field--full">
                    Descripción
                    <textarea v-model="nuevoEvento.descripcion" rows="3" required maxlength="1000"></textarea>
                </label>

                <label class="event-form-field event-form-field--full">
                    URL de imagen (opcional)
                    <input v-model="nuevoEvento.imagen" type="url">
                </label>

                <div class="event-form-actions">
                    <button class="close-modal" type="button" @click="cerrarFormularioEvento">Cancelar</button>
                    <button class="asistir-modal" type="submit">Guardar evento</button>
                </div>
            </form>
        </section>
    </div>
</template>

<style scoped>
.calendar-page {
    display: flex;
    flex: 0 0 auto;
    flex-direction: column;
    gap: clamp(0.5rem, 1.5vh, 1rem);
    width: 100%;
    min-height: 100%;
    padding: clamp(0.65rem, 1.8vh, 1.25rem) clamp(0.75rem, 4vw, 3rem);
    box-sizing: border-box;
}

.calendar-heading {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    color: #243b49;
}

.calendar-heading-copy {
    min-width: 0;
    text-align: left;
}

.calendar-eyebrow,
.modal-eyebrow {
    display: block;
    color: #0e303d;
    font-size: clamp(0.65rem, 1.3vw, 0.85rem);
    letter-spacing: 0.08em;
    line-height: 1.3;
    text-transform: uppercase;
}

.calendar-title {
    margin: 0;
    color: #243b49;
    font-size: clamp(1.35rem, 3vw, 2.25rem);
    line-height: 1.15;
    letter-spacing: 0.02em;
    text-shadow: 2px 2px 0 #d9edf5;
}

.calendar-sections {
    margin: 0;
    color: #003c5f;
    font-size: 150%;
    line-height: 1.15;
    letter-spacing: 0.02em;
    text-shadow: 2px 2px 0 #ffffff;
}

.calendar-container {
    flex: 0 0 auto;
    height: clamp(25rem, 62svh, 42rem);
    min-height: 25rem;
    overflow: hidden;
    padding: clamp(0.5rem, 1.5vw, 1.25rem);
    border: 3px solid #a9deee;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.97);
    box-shadow: 0 10px 28px rgba(57, 91, 107, 0.2);
    color: #263943;
    font-family: 'PkmnFuente', sans-serif;
    font-size: clamp(0.65rem, 1vw, 0.9rem);
    --fc-monarch-background: #ffffff;
    --fc-monarch-foreground: #263943;
    --fc-monarch-faint: #f7fafb;
    --fc-monarch-muted: #edf2f4;
    --fc-monarch-strong: #dce5e9;
    --fc-monarch-stronger: #cbd8de;
    --fc-monarch-strongest: #bacbd2;
    --fc-monarch-border: #dce5e9;
    --fc-monarch-strong-border: #bfced5;
    --fc-monarch-primary: #a9e3f5;
    --fc-monarch-primary-foreground: #183746;
    --fc-monarch-secondary: #edf2f4;
    --fc-monarch-secondary-foreground: #263943;
    --fc-monarch-event: #a9e3f5;
    --fc-monarch-event-contrast: #183746;
    --fc-monarch-highlight: rgba(116, 207, 235, 0.2);
    --fc-monarch-now: #278db5;
    --fc-monarch-selected: #d6f1f9;
    --fc-monarch-selected-foreground: #183746;
    --fc-monarch-muted-foreground: #71858f;
    --fc-border-color: #dce5e9;
    --fc-page-bg-color: transparent;
    --fc-neutral-bg-color: #f5f8f9;
    --fc-today-bg-color: rgba(116, 207, 235, 0.2);
    --fc-event-border-color: #8bcfe5;
    --fc-event-bg-color: #a9e3f5;
    --fc-event-text-color: #183746;
}

.modal-overlay {
    position: fixed;
    z-index: 9999;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    box-sizing: border-box;
    background: rgba(37, 54, 63, 0.42);
}

.modal {
    position: relative;
    width: min(32rem, 100%);
    max-height: calc(100svh - 2rem);
    overflow: auto;
    padding: clamp(1.25rem, 4vw, 2rem);
    box-sizing: border-box;
    border: 3px solid #a9deee;
    border-radius: 12px;
    background: #ffffff;
    box-shadow: 0 10px 28px rgba(57, 91, 107, 0.24);
    color: #263943;
    text-align: left;
}

.modal h2 {
    margin: 0.5rem 2rem 1rem 0;
    color: #278db5;
    overflow-wrap: anywhere;
    font-size: 2.2rem;
}

.modal-detail,
.descripcion {
    margin: 0.5rem 0;
    font-size: 1.3rem;
    line-height: 1.55;
    overflow-wrap: anywhere;
}

.modal-detail strong {
    color: #278db5;
}

.descripcion {
    margin-top: 1rem;
}

.game-image {
    display: block;
    width: 100%;
    max-height: 250px;
    margin-top: 1rem;
    border-radius: 6px;
    object-fit: contain;
}

.close-button {
    position: absolute;
    top: 0.5rem;
    right: 0.75rem;
    border: 0;
    background: none;
    color: #263943;
    font-size: 1.75rem;
    cursor: pointer;
}

.close-modal {
    margin-top: 1.25rem;
    padding: 0.65rem 1.25rem;
    border: 1px solid #9edcf0;
    border-radius: 6px;
    background: #a9e3f5;
    color: #183746;
    font-family: inherit;
    cursor: pointer;
}

.close-modal:hover {
    background: #8bd5ed;
}

.asistir-modal {
    margin-top: 1.25rem;
    margin-left: 4%;
    padding: 0.65rem 1.25rem;
    border: 1px solid #a5a5a5;
    border-radius: 6px;
    background: #cdced6;
    color: #000000;
    font-family: inherit;
    cursor: pointer;
}

.asistir-modal:hover{
    background: #a5a5a5;
}


.calendar-filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    padding: 0.25rem 0;
}

.calendar-filters button {
    padding: 0.55rem 1rem;
    border: 2px solid #a9deee;
    border-radius: 8px;
    background: #ffffff;
    color: #244454;
    font-family: 'PkmnFuente', sans-serif;
    font-size: clamp(1.7rem, 1vw, 0.85rem);
    cursor: pointer;
    transition:
        background-color 0.2s ease,
        color 0.2s ease,
        border-color 0.2s ease,
        transform 0.2s ease,
        box-shadow 0.2s ease;
}

.eventos-asistire {
    padding: 0.85rem;
    border: 3px solid #a9deee;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.97);
    box-shadow: 0 10px 28px rgba(57, 91, 107, 0.15);
}

.eventos-asistire h2 {
    margin: 0 0 0.7rem;
    color: #000000;
    font-size: 1.75rem;
}

.eventos-lista {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
    gap: 0.65rem;
}

.evento-asistire {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.55rem;
    min-width: 0;
    min-height: 8rem;
    padding: 0.7rem;
    border: 1px solid #dce5e9;
    border-radius: 8px;
    background: #f7fafb;
}

.evento-info {
    min-width: 0;
}

.evento-info h3 {
    margin: 0 0 0.3rem;
    color: #183746;
    font-size: 1.5rem;
    line-height: 1.35;
    overflow-wrap: anywhere;
}

.evento-info p {
    margin: 0.15rem 0;
    color: #526b77;
    font-size: 1.4rem;
    line-height: 1.4;
}

.evento-info strong {
    color: #278db5;
}

.quitar-asistencia {
    padding: 0.4rem 0.65rem;
    border: 1px solid #d0a5a5;
    border-radius: 6px;
    background: #f1d5d5;
    color: #6b3030;
    font-family: inherit;
    font-size: 1.2rem;
    margin: auto;
    cursor: pointer;
}

.quitar-asistencia:hover {
    background: #e8bcbc;
}

.asistir-modal.asistiendo {
    background: #a9e3b5;
    border-color: #78c98a;
    color: #174d25;
}

.asistir-modal.asistiendo:hover {
    background: #91d99f;
}

/* Efecto al pasar el cursor */
.calendar-filters button:hover {
    background: #e2f6fc;
    border-color: #75c6df;
    transform: translateY(-2px);
    box-shadow: 0 3px 7px rgba(57, 91, 107, 0.15);
}

/* Categoría seleccionada */
.calendar-filters button.active {
    background: #a9e3f5;
    border-color: #55b6d5;
    color: #183746;
    box-shadow: inset 0 -3px 0 rgba(39, 141, 181, 0.2);
    font-weight: bold;
}

/* Evitar que el hover altere demasiado el botón activo */
.calendar-filters button.active:hover {
    background: #8bd5ed;
}

/* Accesibilidad al navegar con teclado */
.calendar-filters button:focus-visible {
    outline: 3px solid #278db5;
    outline-offset: 3px;
}

/* Ajustes para pantallas pequeñas */
@media (max-width: 640px) {
    .calendar-filters {
        gap: 0.4rem;
    }

    .calendar-filters button {
        padding: 0.5rem 0.7rem;
        font-size: 0.7rem;
    }
}


@media (max-width: 640px) {
    .calendar-container {
        height: clamp(25rem, 65svh, 34rem);
        padding: 0.45rem;
        border-width: 2px;
        border-radius: 8px;
        box-shadow: 0 6px 18px rgba(57, 91, 107, 0.2);
    }

}

.calendar-add-button {
    display: grid;
    width: 4%;
    aspect-ratio: 1;
    place-items: center;
    border: 2px solid #55b6d5;
    border-radius: 50%;
    background: #a9e3f5;
    color: #183746;
    font-family: inherit;
    font-size: 200%;
    line-height: 1;
    cursor: pointer;
    transition: transform 0.2s ease, background-color 0.2s ease;
}

.calendar-add-button:hover {
    background: #70c2dd;
}

.calendar-add-button:focus-visible {
    outline: 3px solid #278db5;
    outline-offset: 3px;
}

.calendar-event-error {
    margin: 0;
    color: #8b1e1e;
    font-size: 0.85rem;
    text-align: left;
}

.modal--event-form {
    width: min(42rem, 100%);
}

.modal .event-form-title {
    margin: 0.5rem 2rem 1rem 0;
    color: #278db5;
    font-size: 1.5rem;
}

.event-form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
    text-align: left;
}

.event-form-field {
    display: grid;
    min-width: 0;
    gap: 0.3rem;
    color: #263943;
    font-size: 0.8rem;
}

.event-form-field--full {
    grid-column: 1 / -1;
}

.event-form-field input,
.event-form-field select,
.event-form-field textarea {
    width: 100%;
    min-width: 0;
    padding: 0.55rem 0.65rem;
    box-sizing: border-box;
    border: 1px solid #bfced5;
    border-radius: 6px;
    background: #ffffff;
    color: #263943;
    font: inherit;
    font-size: 0.8rem;
}

.event-form-field textarea {
    resize: vertical;
}

.event-form-error {
    grid-column: 1 / -1;
    margin: 0;
    color: #8b1e1e;
    font-size: 0.8rem;
    line-height: 1.4;
}

.event-form-actions {
    display: flex;
    grid-column: 1 / -1;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.6rem;
}

.event-form-actions .close-modal,
.event-form-actions .asistir-modal {
    margin: 0;
}

@media (max-width: 520px) {
    .modal--event-form {
        padding: 1.1rem;
    }

    .event-form {
        grid-template-columns: 1fr;
    }

    .event-form-field--full,
    .event-form-error,
    .event-form-actions {
        grid-column: 1;
    }
}
</style>
