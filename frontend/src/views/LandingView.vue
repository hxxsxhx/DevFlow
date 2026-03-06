<template>
  <v-container fluid class="landing-container pa-0">
    <!-- Hero Section -->
    <section class="hero-section">
      <v-container style="max-width: 1200px;">
        <v-row justify="center" align="center" class="py-16">
          <v-col cols="12" md="6" class="text-center text-md-left">
            <div class="hero-badge mb-4">
              <v-chip color="primary" variant="flat" size="small" class="px-4">
                <v-icon start size="16">mdi-sparkles</v-icon>
                AI 기반 프로젝트 관리
              </v-chip>
            </div>
            <h1 class="hero-title mb-6">
              프로젝트 계획부터<br>
              개발 완료까지,<br>
              <span class="gradient-text">자동으로 연결</span>
            </h1>
            <p class="hero-subtitle mb-8">
              PM의 계획이 개발자의 작업으로, 코드가 실시간 문서로.<br>
              Notion 하나로 팀 전체가 동기화됩니다.
            </p>
            <div class="d-flex gap-4 justify-center justify-md-start flex-wrap">
              <v-btn
                size="x-large"
                color="primary"
                variant="flat"
                @click="$router.push('/pm')"
                class="hero-btn hero-btn-primary"
                elevation="0"
              >
                <v-icon class="mr-2">mdi-account-tie</v-icon>
                PM 시작하기
                <v-icon class="ml-2">mdi-arrow-right</v-icon>
              </v-btn>
              <v-btn
                size="x-large"
                color="success"
                variant="flat"
                @click="$router.push('/developer')"
                class="hero-btn hero-btn-success"
                elevation="0"
              >
                <v-icon class="mr-2">mdi-code-tags</v-icon>
                개발자 시작하기
                <v-icon class="ml-2">mdi-arrow-right</v-icon>
              </v-btn>
            </div>
          </v-col>
          <v-col cols="12" md="6" class="d-none d-md-block">
            <div class="hero-visual">
              <v-card class="floating-card" elevation="0" color="surface">
                <v-card-text class="pa-6">
                  <div class="d-flex align-center mb-4">
                    <v-avatar color="primary" size="40" class="mr-3">
                      <v-icon color="white">mdi-chart-timeline-variant</v-icon>
                    </v-avatar>
                    <div>
                      <div class="text-subtitle-2 font-weight-bold">실시간 프로젝트 현황</div>
                      <div class="text-caption text-medium-emphasis">DevFlow 대시보드</div>
                    </div>
                  </div>
                  <v-divider class="my-3"></v-divider>
                  <div class="stats-grid">
                    <div class="stat-item">
                      <div class="stat-value text-primary">{{ stats.in_progress }}</div>
                      <div class="stat-label">진행 중인 작업</div>
                    </div>
                    <div class="stat-item">
                      <div class="stat-value text-success">{{ stats.completed }}</div>
                      <div class="stat-label">완료된 작업</div>
                    </div>
                    <div class="stat-item">
                      <div class="stat-value text-info">{{ stats.total }}개</div>
                      <div class="stat-label">전체 작업</div>
                    </div>
                    <div class="stat-item">
                      <div class="stat-value text-secondary">{{ stats.completion_rate }}%</div>
                      <div class="stat-label">전체 진행률</div>
                    </div>
                  </div>
                  <v-progress-linear
                    color="primary"
                    :model-value="stats.completion_rate"
                    height="8"
                    rounded
                    class="mt-4"
                  ></v-progress-linear>
                </v-card-text>
              </v-card>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- 작동 방식 섹션 -->
    <section class="workflow-section py-16">
      <v-container fluid class="workflow-container">
        <div class="text-center mb-12">
          <h2 class="section-title mb-4">어떻게 작동하나요?</h2>
          <p class="section-subtitle">
            PM과 개발자가 Notion을 중심으로 완벽하게 연결됩니다.
          </p>
        </div>

        <div class="workflow-steps-horizontal">
          <!-- Step 1 -->
          <div class="workflow-step-h">
            <div class="workflow-card-h pa-8 text-center d-flex flex-column align-center">
              <div class="step-number-h mb-4">01</div>
              <v-avatar size="70" class="gradient-avatar mb-4" style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);">
                <v-icon size="35" color="white">mdi-account-tie</v-icon>
              </v-avatar>
              <h3 class="workflow-step-title">PM 프로젝트 기획</h3>
              <p class="text-body-2 text-medium-emphasis mb-4">
                PM이 프로젝트 개요와 목표를 입력하면<br>AI가 요구사항을 분석합니다.
              </p>
              <v-chip size="small" color="primary" variant="flat">
                <v-icon start size="14">mdi-clock-outline</v-icon>
                5-10분
              </v-chip>
            </div>
          </div>

          <!-- Step 2 -->
          <div class="workflow-step-h">
            <div class="workflow-card-h pa-8 text-center d-flex flex-column align-center">
              <div class="step-number-h mb-4">02</div>
              <v-avatar size="70" class="gradient-avatar mb-4" style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);">
                <v-icon size="35" color="white">mdi-robot</v-icon>
              </v-avatar>
              <h3 class="workflow-step-title">AI 작업 계획 생성</h3>
              <p class="text-body-2 text-medium-emphasis mb-4">
                GPT-4o가 분석 결과를 바탕으로<br>프로젝트 계획서를 대신 작성합니다.
              </p>
              <v-chip size="small" color="secondary" variant="flat">
                <v-icon start size="14">mdi-lightning-bolt</v-icon>
                30초
              </v-chip>
            </div>
          </div>

          <!-- Step 3 -->
          <div class="workflow-step-h">
            <div class="workflow-card-h pa-8 text-center d-flex flex-column align-center">
              <div class="step-number-h mb-4">03</div>
              <v-avatar size="70" class="gradient-avatar mb-4" style="background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);">
                <v-icon size="35" color="white">mdi-notebook</v-icon>
              </v-avatar>
              <h3 class="workflow-step-title">Notion 자동 동기화</h3>
              <p class="text-body-2 text-medium-emphasis mb-4">
                계획서를 작업별로 분해하여<br>Notion 데이터베이스에 저장합니다.
              </p>
              <v-chip size="small" color="info" variant="flat">
                <v-icon start size="14">mdi-database</v-icon>
                협업 허브
              </v-chip>
            </div>
          </div>

          <!-- Step 4 -->
          <div class="workflow-step-h">
            <div class="workflow-card-h pa-8 text-center d-flex flex-column align-center">
              <div class="step-number-h mb-4">04</div>
              <v-avatar size="70" class="gradient-avatar mb-4" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
                <v-icon size="35" color="white">mdi-code-tags</v-icon>
              </v-avatar>
              <h3 class="workflow-step-title">개발자 코드 작업</h3>
              <p class="text-body-2 text-medium-emphasis mb-4">
                개발자가 Notion의 작업을 확인하고<br>코드를 작성한 후 커밋합니다.
              </p>
              <v-chip size="small" color="success" variant="flat">
                <v-icon start size="14">mdi-git</v-icon>
                개발 진행
              </v-chip>
            </div>
          </div>

          <!-- Step 5 -->
          <div class="workflow-step-h">
            <div class="workflow-card-h pa-8 text-center d-flex flex-column align-center">
              <div class="step-number-h mb-4">05</div>
              <v-avatar size="70" class="gradient-avatar mb-4" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
                <v-icon size="35" color="white">mdi-check-all</v-icon>
              </v-avatar>
              <h3 class="workflow-step-title">자동 완료 체크</h3>
              <p class="text-body-2 text-medium-emphasis mb-4">
                커밋된 내용을 분석해 Notion에 기록하고<br>완료된 작업만 자동 체크합니다.
              </p>
              <v-chip size="small" color="warning" variant="flat">
                <v-icon start size="14">mdi-check-circle</v-icon>
                실시간 추적
              </v-chip>
            </div>
          </div>
        </div>

        <!-- 순환 표시 -->
        <div class="text-center mt-8">
          <v-chip color="primary" size="large" variant="flat" class="px-6">
            <v-icon start size="20">mdi-repeat</v-icon>
            PM은 Notion에서 진행 상황을 실시간으로 확인
          </v-chip>
        </div>
      </v-container>
    </section>

    <!-- 역할별 가이드 섹션 -->
    <section class="role-guide-section py-16">
      <v-container fluid class="role-guide-container">
        <div class="text-center mb-12">
          <h2 class="section-title mb-4">역할별 시작 가이드</h2>
          <p class="section-subtitle">
            당신의 역할에 맞는 설정 방법을 확인하세요
          </p>
        </div>

        <v-row>
          <!-- PM 가이드 -->
          <v-col cols="12" md="6">
            <div class="role-card h-100 pa-8">
                <div class="text-center mb-6">
                  <v-avatar size="80" color="primary" variant="flat" class="mb-4">
                    <v-icon size="40" color="white">mdi-account-tie</v-icon>
                  </v-avatar>
                  <h3 class="text-h5 font-weight-bold">프로젝트 매니저</h3>
                </div>

                <div class="mb-6">
                  <h4 class="text-subtitle-1 font-weight-bold mb-3">
                    <v-icon color="primary" class="mr-2">mdi-cog</v-icon>
                    필요한 설정
                  </h4>
                  <v-list density="compact" class="bg-transparent">
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="primary" size="20">mdi-numeric-1-circle</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        <strong>OpenAI API 키</strong> - GPT-4o로 프로젝트 분석
                      </v-list-item-title>
                    </v-list-item>
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="primary" size="20">mdi-numeric-2-circle</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        <strong>Notion API 키</strong> - Notion 워크스페이스 연동
                      </v-list-item-title>
                    </v-list-item>
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="primary" size="20">mdi-numeric-3-circle</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        <strong>Notion 데이터베이스 생성</strong> - 프로젝트 관리용 DB
                      </v-list-item-title>
                    </v-list-item>
                  </v-list>
                </div>

                <v-alert type="info" variant="tonal" density="compact" class="mb-4">
                  <div class="text-caption">
                    <strong>💡 팁:</strong> PM이 Notion DB를 생성하면, 개발자는 같은 DB URL만 설정하면 됩니다.
                  </div>
                </v-alert>

                <v-btn
                  block
                  size="large"
                  color="primary"
                  variant="flat"
                  @click="$router.push('/settings')"
                >
                  Settings에서 API 키 설정하기
                </v-btn>
            </div>
          </v-col>

          <!-- 개발자 가이드 -->
          <v-col cols="12" md="6">
            <div class="role-card h-100 pa-8">
                <div class="text-center mb-6">
                  <v-avatar size="80" color="success" variant="flat" class="mb-4">
                    <v-icon size="40" color="white">mdi-code-tags</v-icon>
                  </v-avatar>
                  <h3 class="text-h5 font-weight-bold">개발자</h3>
                </div>

                <div class="mb-6">
                  <h4 class="text-subtitle-1 font-weight-bold mb-3">
                    <v-icon color="success" class="mr-2">mdi-cog</v-icon>
                    필요한 설정
                  </h4>
                  <v-list density="compact" class="bg-transparent">
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="success" size="20">mdi-numeric-1-circle</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        <strong>OpenAI API 키</strong> - 코드 변경 사항 자동 요약
                      </v-list-item-title>
                    </v-list-item>
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="success" size="20">mdi-numeric-2-circle</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        <strong>Notion API 키</strong> - 개발 로그 자동 기록
                      </v-list-item-title>
                    </v-list-item>
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="success" size="20">mdi-numeric-3-circle</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        <strong>PM이 공유한 Notion DB URL</strong> - 같은 DB 사용
                      </v-list-item-title>
                    </v-list-item>
                  </v-list>
                </div>

                <v-alert type="success" variant="tonal" density="compact" class="mb-4">
                  <div class="text-caption">
                    <strong>💡 팁:</strong> PM이 생성한 DB를 팀원 초대로 공유받으면, DB ID만 입력하면 됩니다.
                  </div>
                </v-alert>

                <v-btn
                  block
                  size="large"
                  color="success"
                  variant="flat"
                  @click="$router.push('/settings')"
                >
                  Settings에서 API 키 설정하기
                </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- 주요 기능 섹션 -->
    <section class="features-section py-16">
      <v-container fluid class="features-container">
        <div class="text-center mb-12">
          <h2 class="section-title mb-4">주요 기능</h2>
        </div>

        <!-- 3x2 그리드 배치 -->
        <div class="features-grid-container">
          <div class="feature-item">
            <div class="feature-card text-center pa-8 d-flex flex-column align-center">
              <v-avatar size="80" color="secondary" variant="flat" class="mb-5">
                <v-icon size="40" color="white">mdi-robot</v-icon>
              </v-avatar>
              <h3 class="text-h6 font-weight-bold mb-3">AI 기반 자동화</h3>
              <p class="text-body-2 text-medium-emphasis">GPT-4o가 프로젝트를 분석하여 요구사항과 작업으로 자동 분해합니다.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-card text-center pa-8 d-flex flex-column align-center">
              <v-avatar size="80" color="info" variant="flat" class="mb-5">
                <v-icon size="40" color="white">mdi-notebook</v-icon>
              </v-avatar>
              <h3 class="text-h6 font-weight-bold mb-3">Notion 통합</h3>
              <p class="text-body-2 text-medium-emphasis">모든 프로젝트 정보가 구조화되어 Notion에 저장되고 실시간 동기화됩니다.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-card text-center pa-8 d-flex flex-column align-center">
              <v-avatar size="80" color="warning" variant="flat" class="mb-5">
                <v-icon size="40" color="white">mdi-clock-fast</v-icon>
              </v-avatar>
              <h3 class="text-h6 font-weight-bold mb-3">시간 절약</h3>
              <p class="text-body-2 text-medium-emphasis">프로젝트 계획과 개발 로그 작성 시간을 80% 단축합니다.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-card text-center pa-8 d-flex flex-column align-center">
              <v-avatar size="80" color="success" variant="flat" class="mb-5">
                <v-icon size="40" color="white">mdi-account-group</v-icon>
              </v-avatar>
              <h3 class="text-h6 font-weight-bold mb-3">완벽한 협업</h3>
              <p class="text-body-2 text-medium-emphasis">PM과 개발자가 Notion을 통해 실시간으로 소통하고 협업합니다.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-card text-center pa-8 d-flex flex-column align-center">
              <v-avatar size="80" color="primary" variant="flat" class="mb-5">
                <v-icon size="40" color="white">mdi-chart-line</v-icon>
              </v-avatar>
              <h3 class="text-h6 font-weight-bold mb-3">진행률 추적</h3>
              <p class="text-body-2 text-medium-emphasis">Git 커밋을 분석하여 작업 체크리스트를 자동으로 완료 처리합니다.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-card text-center pa-8 d-flex flex-column align-center">
              <v-avatar size="80" color="error" variant="flat" class="mb-5">
                <v-icon size="40" color="white">mdi-calendar-week</v-icon>
              </v-avatar>
              <h3 class="text-h6 font-weight-bold mb-3">주차별 계획</h3>
              <p class="text-body-2 text-medium-emphasis">프로젝트 기간에 맞춰 주차별 작업 페이지를 자동 생성합니다.</p>
            </div>
          </div>
        </div>
      </v-container>
    </section>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  name: 'LandingView',
  data() {
    return {
      stats: {
        in_progress: 15,
        completed: 8,
        total: 23,
        completion_rate: 53
      },
      loading: false
    };
  },
  mounted() {
    this.fetchProjectStats();
  },
  methods: {
    async fetchProjectStats() {
      try {
        this.loading = true;
        const notionApiKey = localStorage.getItem('notion_api_key');
        const notionPmTaskDbId = localStorage.getItem('notion_pmtask_db_id');

        const params = {};
        if (notionApiKey) params.notion_api_key = notionApiKey;
        if (notionPmTaskDbId) params.notion_database_id = notionPmTaskDbId;

        const response = await axios.get('/api/notion-stats', { params });

        if (response.data.success) {
          this.stats = response.data.stats;
        }
      } catch (error) {
        console.log('프로젝트 통계 조회 실패 (샘플 데이터 사용):', error.message);
        // 에러 시 기본 샘플 데이터 유지
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>

<style scoped>
.landing-container {
  background: #0a0a0a;
  position: relative;
  overflow-x: visible;
}

/* 그라데이션 배경 효과 */
.landing-container::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(59, 130, 246, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 0% 50%,
    rgba(139, 92, 246, 0.1) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 100% 50%,
    rgba(59, 130, 246, 0.1) 0%,
    transparent 50%
  );
  pointer-events: none;
  z-index: 0;
}

.landing-container > * {
  position: relative;
  z-index: 1;
}

/* Hero Section */
.hero-section {
  min-height: 60vh;
  display: flex;
  align-items: center;
  padding-bottom: 40px;
}

.hero-badge {
  animation: fadeInUp 0.6s ease-out;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  line-height: 1.2;
  animation: fadeInUp 0.6s ease-out 0.1s backwards;
}

.gradient-text {
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.25rem;
  line-height: 1.8;
  opacity: 0.85;
  animation: fadeInUp 0.6s ease-out 0.2s backwards;
}

.hero-btn {
  padding: 16px 32px !important;
  font-size: 1.125rem !important;
  font-weight: 600 !important;
  border-radius: 12px !important;
  transition: all 0.3s ease !important;
}

.hero-btn-primary {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3) !important;
}

.hero-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(59, 130, 246, 0.4) !important;
}

.hero-btn-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.3) !important;
}

.hero-btn-success:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(16, 185, 129, 0.4) !important;
}

.hero-visual {
  animation: fadeInUp 0.6s ease-out 0.3s backwards;
}

.floating-card {
  background: rgba(26, 26, 26, 0.8) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(59, 130, 246, 0.2);
  animation: float 3s ease-in-out infinite;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.75rem;
  opacity: 0.7;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Workflow Section */
.workflow-section {
  background: transparent;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
}

.section-subtitle {
  font-size: 1.125rem;
  opacity: 0.7;
}

.workflow-steps-horizontal {
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 16px;
  flex-wrap: wrap;
  max-width: 100%;
}

.workflow-step-h {
  flex: 0 1 280px;
  display: flex;
  align-items: center;
  gap: 12px;
}

@media (min-width: 1400px) {
  .workflow-step-h {
    flex: 1 1 0;
    max-width: 280px;
    min-width: 280px;
  }
}

.workflow-step-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 16px;
  line-height: 1.3;
}

.workflow-card-h {
  background: rgba(26, 26, 26, 0.3);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
  flex: 1;
  min-height: 380px;
  width: 100%;
}

.workflow-card-h:hover {
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(59, 130, 246, 0.2);
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(59, 130, 246, 0.15);
}

.step-number-h {
  font-size: 2.5rem;
  font-weight: 800;
  opacity: 0.15;
  line-height: 1;
}

.gradient-avatar {
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
}

.workflow-arrow-h {
  flex-shrink: 0;
}

@media (max-width: 960px) {
  .workflow-step-h {
    width: 100%;
    flex-direction: column;
  }

  .workflow-arrow-h {
    transform: rotate(90deg);
    margin: 16px 0;
  }
}

/* Role Guide Section */
.role-guide-section {
  background: transparent;
}

.role-card {
  background: transparent;
  backdrop-filter: none;
  border: none;
  border-radius: 0;
  transition: all 0.3s ease;
}

.role-card:hover {
  background: transparent;
  border: none;
  transform: translateY(-4px);
  box-shadow: none;
}

/* Features Section */
.features-section {
  background: transparent;
}

.features-grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.feature-item {
  display: flex;
}

.feature-card {
  background: rgba(26, 26, 26, 0.3);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
  min-height: 280px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.feature-card:hover {
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(59, 130, 246, 0.2);
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(59, 130, 246, 0.15);
}

@media (max-width: 960px) {
  .features-grid-container {
    grid-template-columns: 1fr;
  }
}

.gap-4 {
  gap: 16px;
}

/* Workflow Section */
.workflow-section {
  background: transparent;
  width: 92vw;                     /* 적당히 넓게 */
  position: relative;
  left: 50%;
  transform: translateX(-50%);     /* ✅ 중심 보정 */
  padding: 80px 0;
  border-radius: 12px;
}

/* ✅ 전체 폭을 넓히고 가운데 정렬 */
.workflow-container {
  max-width: 100% !important; /* ✅ 90vw → 100% 로 변경 */
  padding-left: 48px;
  padding-right: 48px;
}

/* ✅ 카드들을 한 줄로 정렬하고 가운데 정렬 유지 */
.workflow-steps-horizontal {
  display: flex;
  justify-content: center;
  align-items: stretch;
  flex-wrap: nowrap; /* 줄바꿈 방지 */
  gap: 24px;
  overflow-x: visible;
}

/* ✅ 각 카드 폭 균등 */
.workflow-step-h {
  flex: 1 1 300px;
  min-width: 280px;
  max-width: 320px;
}

.workflow-card-h p {
  font-size: 0.875rem; /* ✅ 기존보다 작게 (약 14px 수준) */
  line-height: 1.5;
  text-align: center;
  opacity: 0.85;
  margin-bottom: 1rem;
}

/* ✅ Role Guide Section (작동 방식 섹션과 동일한 폭) */
.role-guide-section {
  background: transparent;
  width: 92vw;                     /* ✅ workflow-section과 동일 */
  position: relative;
  left: 50%;
  transform: translateX(-50%);     /* ✅ 중앙 정렬 보정 */
  padding: 80px 0;
  border-radius: 12px;
}

/* ✅ 내부 컨테이너 여백 조정 */
.role-guide-container {
  max-width: 100% !important;
  padding-left: 48px;
  padding-right: 48px;
}

/* ✅ Features Section (작동 방식 섹션과 동일한 폭) */
.features-section {
  background: transparent;
  width: 92vw;                     /* ✅ workflow-section, role-guide-section과 동일 */
  position: relative;
  left: 50%;
  transform: translateX(-50%);     /* ✅ 중앙 정렬 유지 */
  padding: 80px 0;
  border-radius: 12px;
}

/* ✅ 내부 컨테이너 여백 통일 */
.features-container {
  max-width: 100% !important;
  padding-left: 48px;
  padding-right: 48px;
}
</style>