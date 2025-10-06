<script setup lang="ts">
import {Reactive, reactive, ref} from "vue";
import {invoke} from "@tauri-apps/api/core";
import List from "@/pages/List.vue";

let greetMsg = ref("2");

</script>

<template>

  <IxResult status="success" title="Successfully watch the website." subtitle="Welcome again">
<!--    <template #extra>-->
<!--      <IxButton mode="primary">Go console</IxButton>-->
<!--      <IxButton>Buy Again</IxButton>-->
<!--    </template>-->
    <nav>
      <router-link to="/List">List</router-link>
      <IxDivider vertical/>
      <router-link to="/Table">Table</router-link>
      <IxDivider vertical/>
      <router-link :to="'/table/'+greetMsg + '/12'">table2</router-link>
    </nav>
  </IxResult>


  <router-view></router-view>


</template>