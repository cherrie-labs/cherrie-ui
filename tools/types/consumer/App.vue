<!-- 소비자 시험: 생성 Vue 부품(Dialog)을 vue-tsc 로 검사한다. @cherrie-labs/ui/vue 진입점과 그 타입이 생기기 전까지 알려진 빈틈(consumer-gaps.json)이다 -->
<script setup lang="ts">
import { ref } from "vue";
import { Dialog } from "@cherrie-labs/ui/vue";

const open = ref(false);
</script>

<template>
  <Dialog v-model:open="open">
    <Dialog.Trigger>열기</Dialog.Trigger>
    <Dialog.Overlay aria-label="확인">
      <Dialog.Content size="lg">본문</Dialog.Content>
    </Dialog.Overlay>
  </Dialog>
</template>
