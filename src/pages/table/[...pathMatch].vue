<script setup lang="ts">

import {ListTable} from "@visactor/vue-vtable";
import { useRoute } from 'vue-router/auto'
const route = useRoute('/table/[lang]/[...pathMatch]')

const tableOptions = {
  header: [
    {
      field: '0',
      caption: '名称'
    },
    {
      field: '1',
      caption: '年龄'
    },
    {
      field: '2',
      caption: '性别'
    },
    {
      field: '3',
      caption: '爱好'
    }
  ],
  records: new Array(1000).fill(['张三', 18, '男', '🏀'])
};
</script>

<template>
  <p>Lang: {{ route.params.lang }}</p>
  <ListTable :options="tableOptions" style="width: 1280px; height: 400px" />
</template>

<style scoped>

</style>