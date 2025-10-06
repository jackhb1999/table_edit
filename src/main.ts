import { createApp } from "vue";
import App from "./App.vue";
import 'virtual:windi.css'

import Idux from "./idux";
import {router} from "@/router";

createApp(App).use(router).use(Idux).mount("#app");
