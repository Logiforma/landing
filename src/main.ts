import { createApp } from "vue";
import Ecosphere from "vue-ecosphere";

import App from "./App.vue";
import router from "./router";
import "vue-ecosphere/styles.css";
import "./assets/main.css";

const app = createApp(App);

app.use(router);
app.use(Ecosphere);

app.mount("#app");
