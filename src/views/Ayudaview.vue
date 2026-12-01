<script setup lang="ts">
import ChatMessages from '../components/chat/ChatMessages.vue';
import MessageBox from '../components/chat/MessageBox.vue';
import { useChat } from '../composables/useChat.ts'
import { ref } from 'vue';
const { messages, onMessage, frequentQuestions, onFrequentQuestion } = useChat();
const showFrequentQuestions = ref(true);

const selectQuestion = (index: number) => {
  onFrequentQuestion(index);
  showFrequentQuestions.value = false;
}

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <div class="chat-page" role="dialog" aria-modal="true" aria-label="Chat de ayuda">
    <div class="chat-header">
      <div class="chat-heading">
        <span class="chat-eyebrow">PIÑATAHELPER</span>
        <span class="chat-title">Asistente de ayuda</span>
      </div>
      <button class="close-button" type="button" aria-label="Cerrar chat" @click="emit('close')">×</button>
    </div>

    <section v-if="showFrequentQuestions" class="frequent-questions" aria-label="Preguntas frecuentes">
      <div class="frequent-questions-list">
        <button
          v-for="(item, index) in frequentQuestions"
          :key="item.question"
          type="button"
          @click="selectQuestion(index)"
        >
          {{ item.question }}
        </button>
      </div>
    </section>

    <ChatMessages :messages="messages"/>
    <!-- Notación de tipo kebab-case -->
    <!-- Incluimos el método capturando el evento -->
    <MessageBox
      @typing="showFrequentQuestions = false"
      @send-message="onMessage($event)"
    />

    
  </div>
</template>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  width: min(94vw, 32rem);
  height: min(76svh, 42rem);
  overflow: hidden;
  border: 1px solid rgba(255, 201, 107, 0.4);
  border-radius: 0.85rem;
  background: rgba(20, 22, 34, 0.98);
  color: #f5f2e8;
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.5);
}

.chat-header {
  display: flex;
  min-height: 4.25rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(110deg, rgba(30, 45, 59, 0.98), rgba(31, 27, 44, 0.98));
}

.chat-heading {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  text-align: left;
}

.chat-eyebrow {
  color: #70d7d1;
  font-size: 0.75rem;
  letter-spacing: 0.12em;
}

.chat-title {
  color: #ffc96b;
  font-size: 1.2rem;
}

.close-button {
  width: 2rem;
  height: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.45rem;
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
  cursor: pointer;
  font: inherit;
  font-size: 1.4rem;
  line-height: 1;
}

.close-button:hover {
  background: rgba(255, 255, 255, 0.18);
}

.close-button:focus-visible,
.frequent-questions-list button:focus-visible {
  outline: 2px solid #70d7d1;
  outline-offset: 2px;
}

.frequent-questions {
  padding: 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.035);
}

.frequent-questions-list {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.frequent-questions-list button {
  width: 100%;
  padding: 0.65rem 0.8rem;
  border: 1px solid rgba(255, 201, 107, 0.28);
  border-radius: 0.45rem;
  color: #f5f2e8;
  background: rgba(255, 201, 107, 0.08);
  cursor: pointer;
  font: inherit;
  font-size: 0.9rem;
  line-height: 1.45;
  text-align: left;
  transition: background-color 160ms ease, border-color 160ms ease;
}

.frequent-questions-list button:hover {
  border-color: rgba(255, 201, 107, 0.65);
  background: rgba(255, 201, 107, 0.16);
}
</style>