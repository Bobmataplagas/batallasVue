<template>
    <div v-if="itsMine" class="message-row message-row-mine">
        <div class="chat-bubble chat-bubble-mine">
            {{ message }}
            <img
                v-if="image"
                :src="image"
                alt=""
                class="message-image"
            >
        </div>
    </div>

    <div v-else class="message-row">
        <div class="chat-bubble chat-bubble-received">
            {{ message }}
            <img
                v-if="image"
                :src="image"
                alt=""
                class="message-image"
            >
        </div>
    </div>
</template>
<style scoped>
.message-row {
    display: flex;
}

.message-row-mine {
    justify-content: flex-end;
}

.chat-bubble {
    max-width: min(84%, 22rem);
    padding: 0.7rem 0.85rem;
    border: 1px solid rgba(255, 255, 255, 0.13);
    border-radius: 0.7rem;
    font-size: 0.95rem;
    line-height: 1.45rem;
    overflow-wrap: anywhere;
}

.chat-bubble-mine {
    border-color: rgba(112, 215, 209, 0.35);
    border-bottom-right-radius: 0.2rem;
    background: rgba(49, 112, 119, 0.45);
    color: #f5f2e8;
}

.chat-bubble-received {
    border-bottom-left-radius: 0.2rem;
    background: rgba(255, 255, 255, 0.09);
    color: #f5f2e8;
}

.message-image {
    display: block;
    width: min(13rem, 100%);
    max-height: 13rem;
    margin-top: 0.5rem;
    border-radius: 0.4rem;
    object-fit: cover;
}
</style>
<script setup lang="ts">
    interface Props {
        message: string;
        itsMine: boolean;
        image?:string;
    }

    defineProps<Props>();
</script>