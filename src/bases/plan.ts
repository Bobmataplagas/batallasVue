export interface plan {
    id: string;
    name: string;
    description: string;
    price: number;
    features: string[];
}

export const plans: plan [] = [
    {
        id: 'perla',
        name: 'Plan Perla',
        description: 'Plan gratuito, ideal para comenzar a disfrutar de todos los juegos.',
        price: 0,
        features: ['Acceso básico', '1 jugador', 'Solo se podrán realizar compras']
    },
    {
        id: 'platino',
        name: 'Plan Platino',
        description: 'La mejor experiencia para jugadores frecuentes.',
        price: 300,
        features: ['Acceso premium', 'Puedes rentar en la tiena', 'Soporte prioritario 24/7', 'Personalización de video de inicio']
    }
] as const
