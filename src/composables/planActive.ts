import { computed, ref } from 'vue'
import { plans } from '@/bases/plan'
import type { plan } from '@/interfaces/plan.interface'

const activePlanId = ref<plan['id'] | null>(null)

export function clearActivePlan() {
    activePlanId.value = null
}

export function usePlanActive() {
    const activePlan = computed(() =>
        plans.find((planActual) => planActual.id === activePlanId.value) ?? null
    )

    function activatePlan(id: plan['id']) {
        activePlanId.value = id
    }

    return {
        activePlanId,
        activePlan,
        activatePlan,
        clearActivePlan
    }
}