import { games } from '@/interfaces/games.interface'
import { useCarrito } from '@/composables/useCarrito'

const lastPlayedStorageKey = 'gamebattles-last-played-game'

export function registerPlayedGame(gameId: string) {
    const { biblioteca } = useCarrito()
    const isInBiblioteca = biblioteca.value.some(producto => producto.id === gameId)
    if (!isInBiblioteca) return

    localStorage.setItem(lastPlayedStorageKey, gameId)
}

export function lastGamePlayed(): string | null {
    const { biblioteca } = useCarrito()
    const gameId = localStorage.getItem(lastPlayedStorageKey)
    const isInBiblioteca = biblioteca.value.some(producto => producto.id === gameId)
    return gameId && isInBiblioteca && games.some(game => game.id === gameId)
        ? gameId : null
}

export function getRandomGame(): string | null {
    const { biblioteca } = useCarrito()
    const juegosAdquiridos = games.filter(game =>
        biblioteca.value.some(producto => producto.id === game.id)
    )

    if (juegosAdquiridos.length === 0) return null

    const randomID = Math.floor(Math.random() * juegosAdquiridos.length)
    return juegosAdquiridos[randomID].id
}
