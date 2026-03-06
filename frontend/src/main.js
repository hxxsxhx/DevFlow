import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'

// axios는 JavaScript에서 HTTP 요청(예: GET, POST 등)을 보내기 위한 라이브러리
// 주로 서버와 통신할 때 사용, REST API로부터 데이터를 가져오거나 서버에 데이터를 보낼 때 사용
import axios from "axios"

loadFonts()

var app = createApp(App)
  .use(router)
  .use(store)
  .use(vuetify)

// axios를 전역(Global) 속성으로 등록
// 등록 후에는 모든 Vue 컴포넌트에서 this.$axios로 axios에 접근
app.config.globalProperties.$axios = axios

app.mount('#app')