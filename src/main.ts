
import Vue from 'vue';
import App from './App.vue';
import store from "@/store"
import { Dialog, Input, Button } from 'element-ui';
import ViewUI from 'view-design';
import 'view-design/dist/styles/iview.css';

// 注册vue指令
import "./directive/index"

Vue.use(Dialog)
Vue.use(Input)
Vue.use(Button)

// 注册 iView (ViewUI)
Vue.use(ViewUI);

Vue.config.productionTip = false;
new Vue({
  render: (h) => h(App),
  store
}).$mount("#app");




