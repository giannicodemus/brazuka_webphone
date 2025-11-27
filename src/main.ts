import { createApp } from "vue";
import App from "./App.vue";
import global from "./plugins/global.js";
import "./style.css";

const app = createApp(App);

app.use(global);

app.mount("#app");
