<script setup lang="ts">

import {ListTable} from "@visactor/vue-vtable";


const tableOptions = {
  width: "1000",
  height: "1000",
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
  <list-table :options="tableOptions" style="width: 1280px; height: 400px"></list-table>


</template>

<style scoped>

</style>