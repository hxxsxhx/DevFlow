// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Vuetify
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        dark: true,
        colors: {
          background: '#0a0a0a', // 진한 검정
          surface: '#1a1a1a', // 카드 배경
          primary: '#3b82f6', // 밝은 블루
          secondary: '#8b5cf6', // 보라
          success: '#10b981', // 에메랄드 그린
          error: '#ef4444', // 레드
          warning: '#f59e0b', // 앰버
          info: '#06b6d4', // 시안
        },
      },
      light: {
        colors: {
          primary: '#3b82f6',
          secondary: '#64748b',
          success: '#10b981',
          error: '#ef4444',
          warning: '#f59e0b',
          info: '#3b82f6',
        },
      },
    },
  },
})
