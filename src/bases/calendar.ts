import type { CategoriaCalendario, EventoCalendario } from '@/interfaces/calendar.interface'

export const categorias: CategoriaCalendario[] = [
    { id: "todos", nombre: "Todos" },
    { id: "aniversarios", nombre: "Aniversarios" },
    { id: "partidas amistosas", nombre: "Partidas amistosas" },
    { id: "lanzamientos", nombre: "Lanzamientos" },
];

export const eventos: EventoCalendario[] = [
    {
        id: "pokemon-sol-y-luna",
        title: "Pokémon Sol y Luna",
        date: "2026-11-18",
        extendedProps: {
            categoria: "aniversarios",
            consola: "Nintendo 3DS",
            lanzamiento: "18 de noviembre de 2016",
            descripcion: "10 años de la salida de Pokémon Sol ☀️y Pokémon Luna 🌙 juegos de la consola Nintendo 3DS. En ellos visitamos la región de Alola basada en Hawái para conocer las técnicas de los movimientos Z , además de los ultra entes y por primera vez un sistema diferente a las Gym Pokémon con las pruebas Kahuna y los Pokémon dominantes. También debutaron las formas Alola que daban nueva vida a antiguos diseños de Pokémon y las pokemonturas que remplazaban a los movimientos MO. ¿Que recuerdos tienes de estos juegos?",
            imagen: "https://nintendoeverything.com/wp-content/uploads/pokemon-refresh.png",
        },
    },
    {
        id: "pokemon-oras",
        title: "12 años de Pokémon ORAS",
        date: "2026-11-21",
        extendedProps: {
            categoria: "aniversarios",
            consola: "Nintendo 3DS",
            lanzamiento: "21 de noviembre de 2014",
            descripcion: "Hace 12 años fueron lanzados Pokémon Omega Ruby y Pokémon Alpha Sapphire. Son remakes mejorados de los RPG de 2003, Pokémon Ruby y Pokémon Sapphire. Los juegos son parte de la 6ta generación de la serie Pokémon",
            imagen: "https://static.oraswiki.com/assets/media/2024/08/oras-concept-art.jpg",
        },
    },
    {
        id: "mario-kart-64",
        title: "Partida amistosa de Mario Kart 64",
        date: "2026-12-05",
        extendedProps: {
            categoria: "partidas amistosas",
            consola: "Nintendo 64",
            horario: "18:00-20:00",
            descripcion: "¡Participa en una partida amistosa de Mario Kart 64 con la comunidad!",
            imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-3s0ZmvAMbdC3hbhPhNKj9KFiDR3DhsUM3D6YgvdAnA&s=10",
        },
    },
    {
        id: "street-fighter-3rd-strike",
        title: "Torneo de Street Fighter III: 3rd Strike",
        date: "2026-12-02",
        extendedProps: {
            categoria: "partidas amistosas",
            consola: "Arcade",
            horario: "16:00-18:00",
            descripcion: "Torneo amistoso de Street Fighter 3rd Strike. ¡Ven a probar de que estás hecho!",
            imagen: "https://d1lss44hh2trtw.cloudfront.net/resize?type=webp&url=https%3A%2F%2Fshacknews-www.s3.amazonaws.com%2Fassets%2Farticle%2F2024%2F07%2F29%2F3rd-strike-header_feature.jpg&width=1032&sign=XEMEx9JTW7qcjq1YKxMlyIOL40hjUM0eBKwjqW6KlMU",
        },
    },
    {
        id: "mario-party",
        title: "Partidas de Mario Party",
        date: "2026-12-06",
        extendedProps: {
            categoria: "partidas amistosas",
            consola: "Nintendo DS",
            horario: "21:00-23:00",
            descripcion: "Juguemos juntos partidas nocturnas de Mario Party DS :D",
            imagen: "https://www.ultimagame.es/imagen-i190862-in.jpg",
        },
    },
    {
        id: "xenoblade-chronicles-3",
        title: "Xenoblade Chronichles 3: Nintendo Switch 2 Edition",
        date: "2026-12-03",
        extendedProps: {
            categoria: "lanzamientos",
            consola: "Nintendo Switch",
            lanzamiento: "03 de diciembre de 2026",
            descripcion: "Disfruta los nuevos elementos y contenido del juego que están disponibles únicamente para la versión Nintendo Switch 2 Edition del juego. Explora con una resolución de 4K* en el modo TV y full HD en el modo portátil, y avanza con la fluidez de la reproducción de imágenes a 60 fotogramas por segundo que brindan escenas cinemáticas más orgánicas y nítidas.",
            imagen: "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_656/b_white/f_auto/q_auto/store/software/switch2/70010000122696/f9c705e8b4990d25cd97239bbf8efc941fdcb39730e6fcb193b72eb3bfe38b73",
        },
    },
    {
        id: "edenwound",
        title: "Edenwound",
        date: "2026-11-30",
        extendedProps: {
            categoria: "lanzamientos",
            consola: "PC",
            lanzamiento: "03 de diciembre de 2026",
            descripcion: "Edenwound is a dungeon crawler rpg with roguelike and survival horror elements and a high level of difficulty. Descend into the depths of Eden, a mysterious abyss filled with corrupted explorers and abominations. Fight, manage resources, and survive as you descend further into the abyss. What lies at the bottom of Eden? And how did this cursed place come to be?",
            imagen: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3890260/391966fb3ea793d7cf646e7c916c03d6138b9c2c/capsule_616x353.jpg?t=1795087248",
        },
    },
];