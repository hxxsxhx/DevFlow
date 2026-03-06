<template>
  <v-container fluid class="help-container pa-0">
    <!-- Hero Section -->
    <section class="hero-section">
      <v-container style="max-width: 1200px;">
        <v-row justify="center" align="center" class="py-8">
          <v-col cols="12" class="text-center">
            <div class="hero-badge mb-4">
              <v-chip color="amber" variant="flat" size="small" class="px-4">
                <v-icon start size="16">mdi-help-circle-outline</v-icon>
                도움말 및 문제 해결
              </v-chip>
            </div>
            <h1 class="hero-title mb-6">
              DevFlow<br>
              <span class="gradient-text">팁 & 해결책</span>
            </h1>
            <p class="hero-subtitle mb-8">
              DevFlow 사용 시 유용한 팁과<br>
              자주 발생하는 문제 해결 방법을 안내합니다.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Help Content Section -->
    <section class="help-content-section py-16">
      <v-container style="max-width: 1200px;">
        <!-- 유용한 팁 카드 -->
        <div class="help-card-modern mb-8">
          <div class="help-card-header">
            <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
              <v-icon size="32" color="white">mdi-lightbulb-on</v-icon>
            </div>
            <div class="header-text">
              <h2 class="header-title">유용한 팁</h2>
              <p class="header-subtitle">DevFlow를 더 효과적으로 사용하는 방법</p>
            </div>
          </div>
          <div class="help-card-body">
            <div class="tips-grid">
              <div class="tip-item-modern">
                <div class="tip-icon">
                  <v-icon size="32" color="#f59e0b">mdi-clock-fast</v-icon>
                </div>
                <div class="tip-content">
                  <h4>작업 직후 로그 작성</h4>
                  <p>코드 작업 후 즉시 로그를 작성하면 AI가 변경 사항을 더 정확하게 요약할 수 있습니다.</p>
                </div>
              </div>

              <div class="tip-item-modern">
                <div class="tip-icon">
                  <v-icon size="32" color="#10b981">mdi-pencil-outline</v-icon>
                </div>
                <div class="tip-content">
                  <h4>제목 수정 가능</h4>
                  <p>AI가 자동으로 생성한 제목은 Step 3에서 언제든지 수정할 수 있습니다.</p>
                </div>
              </div>

              <div class="tip-item-modern">
                <div class="tip-icon">
                  <v-icon size="32" color="#3b82f6">mdi-link-variant</v-icon>
                </div>
                <div class="tip-content">
                  <h4>Notion 바로 이동</h4>
                  <p>최근 작업 로그를 클릭하면 해당 Notion 페이지로 바로 이동할 수 있습니다.</p>
                </div>
              </div>

              <div class="tip-item-modern">
                <div class="tip-icon">
                  <v-icon size="32" color="#8b5cf6">mdi-shield-lock-outline</v-icon>
                </div>
                <div class="tip-content">
                  <h4>안전한 키 저장</h4>
                  <p>API 키는 브라우저 LocalStorage에만 저장되어 서버로 전송되지 않습니다.</p>
                </div>
              </div>

              <div class="tip-item-modern">
                <div class="tip-icon">
                  <v-icon size="32" color="#06b6d4">mdi-source-commit</v-icon>
                </div>
                <div class="tip-content">
                  <h4>자동 커밋</h4>
                  <p>Notion에 저장할 때 Git 커밋도 자동으로 실행됩니다. 커밋 메시지는 "[DevFlow] 제목" 형식입니다.</p>
                </div>
              </div>

              <div class="tip-item-modern">
                <div class="tip-icon">
                  <v-icon size="32" color="#ec4899">mdi-refresh</v-icon>
                </div>
                <div class="tip-content">
                  <h4>자동 갱신</h4>
                  <p>Notion 저장이 완료되면 최근 작업 로그가 자동으로 갱신됩니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 자주 발생하는 문제 카드 -->
        <div class="help-card-modern">
          <div class="help-card-header">
            <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);">
              <v-icon size="32" color="white">mdi-alert-circle</v-icon>
            </div>
            <div class="header-text">
              <h2 class="header-title">자주 발생하는 문제</h2>
              <p class="header-subtitle">일반적인 문제와 해결 방법</p>
            </div>
          </div>
          <div class="help-card-body">
            <v-expansion-panels variant="accordion" class="troubleshooting-panels-modern">
              <!-- 문제 1 -->
              <v-expansion-panel class="problem-panel-modern">
                <v-expansion-panel-title class="problem-title-modern">
                  <div class="d-flex align-center">
                    <v-icon size="20" color="#ef4444" class="mr-3">mdi-alert-circle</v-icon>
                    <span>"Git diff 추출에 실패했습니다" 에러가 발생해요.</span>
                  </div>
                </v-expansion-panel-title>
                <v-expansion-panel-text class="solution-text-modern">
                  <div class="solution-content-modern">
                    <p class="solution-label"><strong>원인:</strong></p>
                    <ul class="solution-list-modern mb-4">
                      <li>현재 디렉토리가 Git 저장소가 아닙니다.</li>
                      <li>변경 사항이 없습니다.</li>
                      <li>Git이 설치되어 있지 않습니다.</li>
                    </ul>
                    <p class="solution-label"><strong>해결 방법:</strong></p>
                    <ul class="solution-list-modern">
                      <li>프로젝트가 Git 저장소인지 확인하세요. (<code class="code-inline">git status</code> 실행)</li>
                      <li>파일을 수정한 후 다시 시도하세요.</li>
                      <li>Git이 설치되어 있는지 확인하세요.</li>
                    </ul>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>

              <!-- 문제 2 -->
              <v-expansion-panel class="problem-panel-modern">
                <v-expansion-panel-title class="problem-title-modern">
                  <div class="d-flex align-center">
                    <v-icon size="20" color="#ef4444" class="mr-3">mdi-alert-circle</v-icon>
                    <span>"API Key를 등록해주세요" 에러가 발생해요.</span>
                  </div>
                </v-expansion-panel-title>
                <v-expansion-panel-text class="solution-text-modern">
                  <div class="solution-content-modern">
                    <p class="solution-label"><strong>원인:</strong></p>
                    <ul class="solution-list-modern mb-4">
                      <li>OpenAI 또는 Notion API Key가 등록되지 않았습니다.</li>
                      <li>API Key가 잘못 입력되었습니다.</li>
                    </ul>
                    <p class="solution-label"><strong>해결 방법:</strong></p>
                    <ul class="solution-list-modern">
                      <li>Settings 페이지로 이동하세요.</li>
                      <li>OpenAI API Key와 Notion API Key를 정확히 입력하세요.</li>
                      <li>API Key 앞뒤에 공백이 없는지 확인하세요.</li>
                      <li>"저장" 버튼을 눌러 저장하세요.</li>
                    </ul>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>

              <!-- 문제 3 -->
              <v-expansion-panel class="problem-panel-modern">
                <v-expansion-panel-title class="problem-title-modern">
                  <div class="d-flex align-center">
                    <v-icon size="20" color="#ef4444" class="mr-3">mdi-alert-circle</v-icon>
                    <span>Notion에 저장은 되는데 Git 커밋이 실패해요.</span>
                  </div>
                </v-expansion-panel-title>
                <v-expansion-panel-text class="solution-text-modern">
                  <div class="solution-content-modern">
                    <p class="solution-label"><strong>원인:</strong></p>
                    <ul class="solution-list-modern mb-4">
                      <li>Git 설정(user.name, user.email)이 되어 있지 않습니다.</li>
                      <li>커밋할 변경 사항이 없습니다.</li>
                    </ul>
                    <p class="solution-label"><strong>해결 방법:</strong></p>
                    <ul class="solution-list-modern mb-3">
                      <li>터미널에서 다음 명령어를 실행하여 Git 설정을 확인하세요:</li>
                    </ul>
                    <div class="code-block-modern mb-3">
                      <code class="code-line">git config --global user.name "Your Name"</code>
                      <code class="code-line">git config --global user.email "your@email.com"</code>
                    </div>
                    <ul class="solution-list-modern">
                      <li>Notion 저장은 성공했으므로, 필요시 수동으로 커밋하셔도 됩니다.</li>
                    </ul>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>

              <!-- 문제 4 -->
              <v-expansion-panel class="problem-panel-modern">
                <v-expansion-panel-title class="problem-title-modern">
                  <div class="d-flex align-center">
                    <v-icon size="20" color="#ef4444" class="mr-3">mdi-alert-circle</v-icon>
                    <span>Notion Database에 연결할 수 없어요.</span>
                  </div>
                </v-expansion-panel-title>
                <v-expansion-panel-text class="solution-text-modern">
                  <div class="solution-content-modern">
                    <p class="solution-label"><strong>원인:</strong></p>
                    <ul class="solution-list-modern mb-4">
                      <li>Notion Integration이 데이터베이스에 연결되지 않았습니다.</li>
                      <li>Database ID가 잘못 입력되었습니다.</li>
                      <li>데이터베이스 속성이 올바르지 않습니다.</li>
                      <li>2개의 Database ID를 모두 설정하지 않았습니다.</li>
                    </ul>
                    <p class="solution-label"><strong>해결 방법:</strong></p>
                    <ul class="solution-list-modern mb-4">
                      <li>Settings 페이지에서 2개의 Database ID를 모두 입력했는지 확인하세요:</li>
                    </ul>
                    <div class="info-box-help mb-3">
                      <div><strong>개발 로그 Database ID</strong> - 개발자 작업 로그용</div>
                      <div><strong>PM 작업 Database ID</strong> - PM 프로젝트 관리용</div>
                    </div>
                    <ul class="solution-list-modern">
                      <li>각 Notion 데이터베이스 페이지에서 "..." 메뉴 클릭</li>
                      <li>"Connect to" 메뉴에서 생성한 Integration(DevFlow)을 선택</li>
                      <li>데이터베이스 URL에서 Database ID를 정확히 복사 (예시: https://notion.so/<strong>abc123def456</strong>)</li>
                      <li>필수 속성이 있는지 확인: 이름(Title), Date, Category, Files Changed</li>
                    </ul>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>

              <!-- 문제 5 -->
              <v-expansion-panel class="problem-panel-modern">
                <v-expansion-panel-title class="problem-title-modern">
                  <div class="d-flex align-center">
                    <v-icon size="20" color="#f59e0b" class="mr-3">mdi-currency-usd</v-icon>
                    <span>OpenAI API 요금이 걱정돼요.</span>
                  </div>
                </v-expansion-panel-title>
                <v-expansion-panel-text class="solution-text-modern">
                  <div class="solution-content-modern">
                    <p class="solution-label"><strong>답변:</strong></p>
                    <p class="mb-3 solution-description">
                      DevFlow는 GPT-4o-mini 모델을 사용하여 비용을 최소화합니다.
                    </p>
                    <ul class="solution-list-modern mb-4">
                      <li>GPT-4o-mini는 매우 저렴한 모델입니다. (입력: $0.150/1M 토큰, 출력: $0.600/1M 토큰)</li>
                      <li>일반적인 코드 변경 요약은 토큰 500~2000개를 사용합니다.</li>
                      <li>하루에 10번 사용해도 월 $1 미만의 비용이 발생합니다.</li>
                    </ul>
                    <p class="solution-label"><strong>팁:</strong></p>
                    <ul class="solution-list-modern">
                      <li>OpenAI 플랫폼에서 사용량 제한을 설정할 수 있습니다.</li>
                      <li>Settings > Billing > Usage limits에서 월 한도를 설정하세요.</li>
                    </ul>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>

              <!-- 문제 6 -->
              <v-expansion-panel class="problem-panel-modern">
                <v-expansion-panel-title class="problem-title-modern">
                  <div class="d-flex align-center">
                    <v-icon size="20" color="#ef4444" class="mr-3">mdi-alert-circle</v-icon>
                    <span>최근 작업 로그가 표시되지 않아요.</span>
                  </div>
                </v-expansion-panel-title>
                <v-expansion-panel-text class="solution-text-modern">
                  <div class="solution-content-modern">
                    <p class="solution-label"><strong>원인:</strong></p>
                    <ul class="solution-list-modern mb-4">
                      <li>Notion API Key 또는 Database ID가 잘못되었습니다.</li>
                      <li>데이터베이스에 아직 로그가 없습니다.</li>
                      <li>네트워크 연결 문제가 있습니다.</li>
                    </ul>
                    <p class="solution-label"><strong>해결 방법:</strong></p>
                    <ul class="solution-list-modern">
                      <li>"로그 불러오기" 버튼을 다시 클릭해보세요.</li>
                      <li>Settings에서 API Key와 Database ID를 확인하세요.</li>
                      <li>Notion에서 직접 데이터베이스를 확인하여 로그가 있는지 확인하세요.</li>
                      <li>브라우저 콘솔(F12)에서 에러 메시지를 확인하세요.</li>
                    </ul>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </div>
        </div>
      </v-container>
    </section>
  </v-container>
</template>

<script>
export default {
  name: 'TroubleshootingView',
};
</script>

<style scoped>
/* Container */
.help-container {
  background: #0a0a0a;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Background gradient effect */
.help-container::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(245, 158, 11, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 0% 50%,
    rgba(251, 191, 36, 0.1) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 100% 50%,
    rgba(217, 119, 6, 0.1) 0%,
    transparent 50%
  );
  pointer-events: none;
  z-index: 0;
}

.help-container > * {
  position: relative;
  z-index: 1;
}

/* Hero Section */
.hero-section {
  min-height: 50vh;
  display: flex;
  align-items: center;
  padding-bottom: 0;
}

.hero-badge {
  animation: fadeInUp 0.6s ease-out;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.2;
  color: white;
  animation: fadeInUp 0.6s ease-out 0.1s backwards;
}

.gradient-text {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.25rem;
  line-height: 1.8;
  opacity: 0.85;
  color: rgba(255, 255, 255, 0.8);
  animation: fadeInUp 0.6s ease-out 0.2s backwards;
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

/* Help Content Section */
.help-content-section {
  background: transparent;
  padding: 20px 0 80px 0;
}

/* Help Card Modern */
.help-card-modern {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(245, 158, 11, 0.15);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.4s ease;
}

.help-card-modern:hover {
  background: rgba(26, 26, 26, 0.6);
  border-color: rgba(245, 158, 11, 0.3);
  box-shadow: 0 16px 48px rgba(245, 158, 11, 0.12);
}

.help-card-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 32px 40px;
  border-bottom: 1px solid rgba(245, 158, 11, 0.1);
}

.header-icon-wrapper {
  min-width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.header-text {
  flex: 1;
}

.header-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
  letter-spacing: -0.5px;
}

.header-subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.help-card-body {
  padding: 40px;
}

/* Tips Grid */
.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
}

.tip-item-modern {
  display: flex;
  gap: 20px;
  padding: 28px;
  background: rgba(26, 26, 26, 0.3);
  border: 1px solid rgba(245, 158, 11, 0.1);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.tip-item-modern:hover {
  background: rgba(26, 26, 26, 0.5);
  border-color: rgba(245, 158, 11, 0.25);
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(245, 158, 11, 0.1);
}

.tip-icon {
  min-width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(26, 26, 26, 0.6);
  border-radius: 12px;
}

.tip-content {
  flex: 1;
}

.tip-content h4 {
  font-size: 1.15rem;
  font-weight: 600;
  color: white;
  margin-bottom: 10px;
}

.tip-content p {
  font-size: 0.95rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

/* Troubleshooting Panels Modern */
.troubleshooting-panels-modern {
  background: transparent;
}

.problem-panel-modern {
  background: rgba(26, 26, 26, 0.3) !important;
  border: 1px solid rgba(245, 158, 11, 0.1) !important;
  border-radius: 12px !important;
  margin-bottom: 16px !important;
  overflow: hidden;
  transition: all 0.3s ease;
}

.problem-panel-modern:hover {
  background: rgba(26, 26, 26, 0.4) !important;
  border-color: rgba(245, 158, 11, 0.2) !important;
}

.problem-title-modern {
  font-size: 1.05rem;
  font-weight: 500;
  color: white;
  padding: 20px 24px !important;
}

.solution-text-modern {
  background: rgba(26, 26, 26, 0.5) !important;
}

.solution-content-modern {
  padding: 24px 0;
}

.solution-label {
  font-size: 1rem;
  font-weight: 600;
  color: #f59e0b;
  margin-bottom: 12px;
}

.solution-description {
  font-size: 0.95rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.8);
}

.solution-list-modern {
  padding-left: 24px;
  margin: 0;
}

.solution-list-modern li {
  font-size: 0.95rem;
  line-height: 1.9;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 10px;
}

.code-block-modern {
  background: rgba(26, 26, 26, 0.7);
  border: 1px solid rgba(245, 158, 11, 0.15);
  border-radius: 10px;
  padding: 16px 20px;
  font-family: 'Courier New', monospace;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.code-line {
  display: block;
  font-size: 0.9rem;
  color: #fbbf24;
  font-family: 'Courier New', monospace;
}

.code-inline {
  background: rgba(245, 158, 11, 0.15);
  color: #fbbf24;
  padding: 3px 8px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  font-weight: 600;
}

.info-box-help {
  background: rgba(99, 102, 241, 0.08);
  border: 1px solid rgba(99, 102, 241, 0.25);
  border-radius: 10px;
  padding: 14px 18px;
  font-size: 0.95rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.85);
}

.info-box-help strong {
  color: #818cf8;
}
</style>
