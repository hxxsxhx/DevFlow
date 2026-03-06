<template>
  <v-app>
    <!-- 다크 모드 헤더 -->
    <v-app-bar app elevation="0" color="surface" class="border-bottom">
      <v-container class="d-flex align-center py-0" style="max-width: 1400px;">
        <!-- 로고 -->
        <div class="d-flex align-center" style="cursor: pointer;" @click="$router.push('/')">
          <v-icon color="primary" size="28" class="mr-2">mdi-transition</v-icon>
          <span class="text-h6 font-weight-bold">DevFlow</span>
        </div>

        <v-spacer></v-spacer>

        <!-- 네비게이션 -->
        <div class="d-flex gap-2">
          <v-btn
            :variant="$route.path === '/' ? 'flat' : 'text'"
            :color="$route.path === '/' ? 'primary' : 'default'"
            @click="$router.push('/')"
            class="text-none"
          >
            <v-icon size="20" class="mr-1">mdi-home-outline</v-icon>
            Home
          </v-btn>

          <v-btn
            :variant="$route.path === '/pm' ? 'flat' : 'text'"
            :color="$route.path === '/pm' ? 'primary' : 'default'"
            @click="$router.push('/pm')"
            class="text-none"
          >
            <v-icon size="20" class="mr-1">mdi-account-tie</v-icon>
            PM Planning
          </v-btn>

          <v-btn
            :variant="$route.path === '/developer' ? 'flat' : 'text'"
            :color="$route.path === '/developer' ? 'success' : 'default'"
            @click="$router.push('/developer')"
            class="text-none"
          >
            <v-icon size="20" class="mr-1">mdi-code-tags</v-icon>
            Developer
          </v-btn>

          <v-btn
            :variant="$route.path === '/guide' ? 'flat' : 'text'"
            :color="$route.path === '/guide' ? 'indigo' : 'default'"
            @click="$router.push('/guide')"
            class="text-none"
          >
            <v-icon size="20" class="mr-1">mdi-book-open-outline</v-icon>
            Guide
          </v-btn>

          <v-btn
            :variant="$route.path === '/settings' ? 'flat' : 'text'"
            :color="$route.path === '/settings' ? 'cyan' : 'default'"
            @click="$router.push('/settings')"
            class="text-none"
          >
            <v-icon size="20" class="mr-1">mdi-cog-outline</v-icon>
            Settings
          </v-btn>

          <v-btn
            :variant="$route.path === '/troubleshooting' ? 'flat' : 'text'"
            :color="$route.path === '/troubleshooting' ? 'amber' : 'default'"
            @click="$router.push('/troubleshooting')"
            class="text-none"
          >
            <v-icon size="20" class="mr-1">mdi-help-circle-outline</v-icon>
            Help
          </v-btn>
        </div>
      </v-container>
    </v-app-bar>

    <!-- 메인 컨텐츠 -->
    <v-main>
      <v-container style="max-width: 1400px;" class="py-8">
        <router-view/>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'App',

  data: () => ({
    //
  }),

  watch: {
    '$route'() {
      // 페이지 전환 시 스크롤을 맨 위로 이동
      window.scrollTo(0, 0);
    }
  }
}
</script>

<style>
/* 전역 스타일 - 다크 모드 */
* {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
}

.border-bottom {
  border-bottom: 1px solid rgba(255, 255, 255, 0.12) !important;
}

.gap-2 {
  gap: 8px;
}

/* 카드 스타일 통일 */
.v-card {
  border-radius: 12px !important;
}

/* 버튼 스타일 개선 */
.v-btn {
  text-transform: none !important;
  letter-spacing: 0 !important;
}

/* Input 스타일 */
.v-text-field {
  font-size: 14px;
}
</style>
