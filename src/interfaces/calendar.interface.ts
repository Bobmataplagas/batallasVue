export interface EventoCalendario {
    id: string
    title: string
    date: string
    extendedProps: {
        categoria: string
        consola: string
        lanzamiento?: string
        horario?: string
        descripcion: string
        imagen: string
    }
}

export interface EventoAsistire {
    id: string
    title: string
    extendedProps: {
        consola?: string
        lanzamiento?: string
        horario?: string
    }
}

export interface CategoriaCalendario {
    id: string
    nombre: string
}
