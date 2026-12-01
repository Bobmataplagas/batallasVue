import { computed } from 'vue'
import { usePlanActive } from '@/composables/planActive'
import { useSesionActiva } from '@/composables/useSesionActiva'

export function useMembershipAccess() {
    const { activePlanId } = usePlanActive()
    const { isAdmin } = useSesionActiva()
    const canPurchase = computed(() =>
        isAdmin.value || activePlanId.value === 'perla' || activePlanId.value === 'platino'
    )
    const canRent = computed(() =>
        isAdmin.value || activePlanId.value === 'platino'
    )
    const canAsist = computed(() =>
        isAdmin.value || activePlanId.value === 'perla' ||activePlanId.value === 'platino'
    )

    return { 
        canPurchase, 
        canRent, 
        canAsist 
    }
}
