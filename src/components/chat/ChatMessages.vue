<script setup lang="ts">
import type { ChatMessage } from '../../interfaces/chat-message.interface.ts';
import ChatBubble from './ChatBubble.vue';
interface Props {
    messages: ChatMessage[]
}
defineProps<Props>();
</script>

<template>
    <div class="chat-messages">
        <div class="message-list">
            <ChatBubble
                v-for="message in messages"
                :key="message.id"
                v-bind="message"
            />
        </div>
    </div>
</template>

<style scoped>
.chat-messages {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 1rem;
    background:
        radial-gradient(ellipse at top, rgba(112, 215, 209, 0.06), transparent 68%),
        rgba(16, 18, 28, 0.72);
}

.message-list {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
}
</style>
