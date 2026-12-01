import { afterEach, describe, expect, it } from 'vitest'
import { useCarrito } from '../../src/composables/useCarrito'
import { useLibrary } from '../../src/composables/useLibrary'
import { games } from '../../src/interfaces/games.interface'

const { biblioteca } = useCarrito()

function obtenerEstantes(ids: string[]) {
  biblioteca.value = ids.map((id) => ({
    id,
    nombre: '',
    precio: 0,
    tipo: 'compra'
  }))

  const { activeSection, juegosEnEstantes } = useLibrary()
  activeSection.value = 'Ver todos los juegos'

  return juegosEnEstantes.value
}

afterEach(() => {
  biblioteca.value = []
})

describe('juegosEnEstantes', () => {
  it('agrupa los juegos en estantes de cuatro y conserva el orden', () => {
    const estantes = obtenerEstantes(games.map((game) => game.id))

    expect(estantes).toHaveLength(4)
    expect(estantes.map((estante) => estante.length)).toEqual([4, 4, 4, 2])
    expect(estantes.flat().map((game) => game.id)).toEqual(
      games.map((game) => game.id)
    )
  })

  it('devuelve un estante vacío cuando no hay juegos adquiridos', () => {
    expect(obtenerEstantes([])).toEqual([])
  })

  it('mantiene cuatro juegos juntos en un solo estante', () => {
    const estantes = obtenerEstantes(games.slice(0, 4).map((game) => game.id))

    expect(estantes).toHaveLength(1)
    expect(estantes[0]).toHaveLength(4)
  })
})
