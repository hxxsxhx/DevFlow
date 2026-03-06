// Vue CLI 프로젝트에서 개발 서버 설정, 빌드 설정, 플러그인 설정 등을 커스터마이징하기 위해 사용되는 설정 파일

const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  
  // 개발 서버(proxy) 설정
  // 개발 환경에서 API 서버(백엔드 서버)로 요청을 우회(proxy)시켜줄 때 사용
  // Vue 프로젝트에서 프론트(Vue)와 백엔드(Node.js)를 분리해서 개발하고 있다면, 이 프록시 설정은 정말 중요
  devServer: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        origin: true
      }
    }
  },

  pluginOptions: {
    vuetify: {
			// https://github.com/vuetifyjs/vuetify-loader/tree/next/packages/vuetify-loader
		}
  }
})