<template>
    <form class="message-box" @submit.prevent="sendMessage">
      <input
        type="text"
        placeholder="Escribe tu mensaje..."
        aria-label="Escribe tu mensaje"
        v-model="message"
        @input="notifyTyping"
      />
      <button type="submit" aria-label="Enviar mensaje">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          stroke="currentColor"
        >
          <path
            d="M11.5 12H5.42M5.25 12.8l-1 3c-.55 1.64-.83 2.46-.63 2.97.17.44.54.77.99.9.52.15 1.31-.21 2.89-.92l10.14-4.56c1.54-.69 2.31-1.04 2.55-1.52.21-.42.21-.91 0-1.33-.24-.48-1.01-.83-2.55-1.52L7.48 5.24c-1.57-.71-2.36-1.06-2.88-.92-.45.13-.82.46-.99.9-.2.5.07 1.33.62 2.97l1.03 3.09c.09.28.14.42.16.57.02.13.02.26 0 .39-.02.14-.07.28-.16.56Z"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </form>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const emits = defineEmits<{
  sendMessage: [text: string]
  typing: []
}>();


const message=ref('');

const notifyTyping = () => {
  if (message.value.trim()) emits('typing');
};

const sendMessage = () => {
  if (!message.value) return;
  console.log(message.value);
  emits('sendMessage', message.value);
  message.value='';
};
</script>

<style scoped>
.message-box {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(27, 29, 42, 0.98);
}

.message-box input {
  min-width: 0;
  flex: 1;
  padding: 0.65rem 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  outline: none;
  background: rgba(255, 255, 255, 0.07);
  color: #f5f2e8;
  font: inherit;
  font-size: 0.95rem;
}

.message-box input::placeholder {
  color: rgba(245, 242, 232, 0.55);
}

.message-box input:focus {
  border-color: #70d7d1;
  box-shadow: 0 0 0 2px rgba(112, 215, 209, 0.16);
}

.message-box button {
  display: grid;
  flex: 0 0 2.65rem;
  width: 2.65rem;
  height: 2.65rem;
  place-items: center;
  border: 1px solid rgba(255, 201, 107, 0.55);
  border-radius: 0.5rem;
  background: rgba(255, 201, 107, 0.16);
  color: #ffc96b;
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease;
}

.message-box button:hover {
  transform: translateY(-1px);
  background: rgba(255, 201, 107, 0.27);
}

.message-box button:focus-visible {
  outline: 2px solid #70d7d1;
  outline-offset: 2px;
}
</style>