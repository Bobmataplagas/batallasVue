import { computed, ref } from 'vue'
import { plans, type plan } from '@/bases/plan'

const activePlanId = ref<plan['id'] | null>(null)
const storageKey = 'retropinata-active-plan'

function cargarPlanActivo(): plan['id'] | null {
    if (typeof window === 'undefined') return null
    const storedPlanId = window.localStorage.getItem(storageKey)
    return plans.find((planActual) => planActual.id === storedPlanId)?.id ?? null
}

activePlanId.value = cargarPlanActivo()

export function clearActivePlan() {
    activePlanId.value = null
    window.localStorage.removeItem(storageKey)
}

export function usePlanActive() {
    const activePlan = computed(() =>
        plans.find((planActual) => planActual.id === activePlanId.value) ?? null
    )

    function activatePlan(id: plan['id']) {
        activePlanId.value = id
        window.localStorage.setItem(storageKey, id)
    }

    return { activePlanId, activePlan, activatePlan, clearActivePlan }
}
