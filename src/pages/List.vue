<script setup lang="ts">
import {invoke} from "@tauri-apps/api/core";

const listData: Record<string, unknown>[] = []
for (let i = 0; i < 5; i++) {
  listData.push({
    title: `idux list border ${i}`,
    content: 'Id magna ullamco eiusmod exercitation Lorem sint occaecat do consectetur culpa adipisicing.',
  })
}

async function getList() {
  const list = await invoke("list", {});
  console.log(14, list)
}

getList()
</script>

<template>
  <IxList header="Header" footer="Footer" :borderless="false">
    <IxList-item v-for="item in listData" :key="item.title" :title="item.title" :content="item.content" />
  </IxList>
</template>

<style scoped>

</style>