import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// 引入 Element UI
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

// 引入全局样式
import './styles/index.scss'

// 安装 Element UI 插件
Vue.use(ElementUI, {
  size: 'medium', // 默认组件尺寸
})

// 关闭生产提示
Vue.config.productionTip = false

// 创建并挂载根实例
new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount('#app')
