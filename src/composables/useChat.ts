import { ref } from "vue";
import type { ChatMessage } from "../interfaces/chat-message.interface";
import { sleep } from "../helpers/sleep";

interface NekosBestResponse {
    results?: Array<{
        url?: string;
    }>;
}

interface FrequentQuestion {
    question: string;
    answer: string;
    keywords: string[];
}

export const useChat = () => {

    const frequentQuestions: FrequentQuestion[] = [
        {
            question: '¿Cómo me registro o inicio sesión?',
            answer: 'En el menú, abre “Iniciar sesión”. Para crear una cuenta, selecciona “Regístrate aquí para unirte” y completa tu nombre, teléfono, edad, correo y contraseña. Si una sección requiere iniciar sesión, después volverás a ella automáticamente.',
            keywords: ['sesion', 'iniciar', 'registr', 'cuenta', 'acceder', 'entrar']
        },
        {
            question: '¿Qué incluyen los planes y cuánto cuestan?',
            answer: 'El Plan Perla es gratuito e incluye acceso básico para 1 jugador y compras en la tienda. El Plan Platino cuesta $300/mes e incluye acceso premium, rentas en la tienda, soporte prioritario 24/7 y personalización del video de inicio. Para activarlo, elige un plan desde “Planes”; necesitas iniciar sesión.',
            keywords: ['plan', 'perla', 'platino', 'membresia', 'mensual', 'cuesta', 'precio']
        },
        {
            question: '¿Cómo compro o rento un juego?',
            answer: 'Abre Retro🪅Shop, filtra por consola y agrega el juego al carrito. Para comprar necesitas el Plan Perla o Platino; para rentar, el Plan Platino. La tienda muestra las rentas como gratuitas. Después revisa el carrito y procesa la compra.',
            keywords: ['tienda', 'comprar', 'compra', 'compro', 'rentar', 'renta', 'carrito', 'pagar']
        },
        {
            question: '¿Cómo juego los títulos que adquirí?',
            answer: 'Primero compra o renta un juego desde Retro🪅Shop. Luego inicia sesión, entra en “Jugar”, selecciona la consola y el juego de tu colección, y pulsa “Jugar”.',
            keywords: ['jugar', 'juego', 'juegos', 'biblioteca', 'coleccion', 'consola', 'adquirido', 'adquirir']
        },
        {
            question: '¿Qué puedo hacer en Retro🪅News?',
            answer: 'Retro🪅News reúne próximos lanzamientos, aniversarios y otros eventos. Inicia sesión para consultar los detalles de un evento y marcar que asistirás; tus eventos elegidos aparecerán en “Eventos a los que asistirás”.',
            keywords: ['calendario', 'retro news', 'retronews', 'evento', 'asistir', 'lanzamiento', 'aniversario', 'noticias']
        },
    ];

    const messages = ref<ChatMessage[]>([]);
    const fallbackAnswer = 'Puedo ayudarte con tu cuenta, los planes, compras y rentas, tu colección de juegos o Retro🪅News. Pregúntame sobre uno de esos temas o elige una pregunta frecuente.';

    const getNekosBestGif = async (): Promise<string> => {
        const response = await fetch('https://nekos.best/api/v2/happy');
        if (!response.ok) {
            throw new Error(`Nekos.best respondió con el estado ${response.status}.`);
        }

        const data = await response.json() as NekosBestResponse;
        const image = data.results?.find((result) => result.url)?.url;
        if (!image) {
            throw new Error('Nekos.best no devolvió un GIF de la categoría happy.');
        }

        return image;
    };

    const onMessage = async (text: string) => {
        if (!text.trim()) return;
        messages.value.push({
            id: new Date().getTime(),
            itsMine: true,
            message: text,
        });

        const normalizedText = text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
        const matchedQuestion = frequentQuestions.find((item) =>
            item.keywords.some((keyword) => normalizedText.includes(keyword))
        );
        const isQuestion = text.trimEnd().endsWith('?');

        await sleep(0.5);

        if (!isQuestion) {
            messages.value.push({
                id: new Date().getTime() + 1,
                itsMine: false,
                message: matchedQuestion?.answer ?? fallbackAnswer,
            });
            return;
        }

        try {
            const image = await getNekosBestGif();
            messages.value.push({
                id: new Date().getTime() + 1,
                itsMine: false,
                message: matchedQuestion?.answer ?? fallbackAnswer,
                image,
            });
        } catch (error) {
            messages.value.push({
                id: new Date().getTime() + 1,
                itsMine: false,
                message: matchedQuestion?.answer ?? fallbackAnswer,
            });
            messages.value.push({
                id: new Date().getTime() + 2,
                itsMine: false,
                message: `No se pudo cargar el GIF: ${error instanceof Error ? error.message : 'error desconocido.'}`,
            });
        }
    };

    const onFrequentQuestion = (questionIndex: number) => {
        const selectedQuestion = frequentQuestions[questionIndex];
        if (!selectedQuestion) return;

        messages.value.push({
            id: new Date().getTime(),
            itsMine: true,
            message: selectedQuestion.question,
        });
        messages.value.push({
            id: new Date().getTime() + 1,
            itsMine: false,
            message: selectedQuestion.answer,
        });
    };


    return {
        messages,
        onMessage,
        frequentQuestions,
        onFrequentQuestion,
    }
}