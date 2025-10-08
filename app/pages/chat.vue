<script setup lang="ts">
const { chat, messages, sendMessage } = useChat();

const isTyping = ref(false);

const handleSendMessage = async (message: string) => {
  isTyping.value = true;
  await sendMessage(message);
  isTyping.value = false;
};

const appConfig = useAppConfig();
const title = computed(() =>
  chat.value?.title ? chat.value.title : appConfig.title
);

useHead({
  title,
});
</script>

<template>
  <ChatWindow :chat :messages @send-message="handleSendMessage" :is-typing="isTyping" />
</template>
