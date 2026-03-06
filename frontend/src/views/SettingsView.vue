<template>
  <v-container fluid class="settings-container pa-0">
    <!-- Hero Section -->
    <section class="hero-section">
      <v-container style="max-width: 1200px;">
        <v-row justify="center" align="center" class="py-8">
          <v-col cols="12" class="text-center">
            <div class="hero-badge mb-4">
              <v-chip color="cyan" variant="flat" size="small" class="px-4">
                <v-icon start size="16">mdi-cog-outline</v-icon>
                API 설정 및 연결 관리
              </v-chip>
            </div>
            <h1 class="hero-title mb-6">
              DevFlow<br>
              <span class="gradient-text">설정</span>
            </h1>
            <p class="hero-subtitle mb-8">
              API 키를 설정하고 연결 상태를 확인하세요.<br>
              모든 설정은 안전하게 브라우저에 저장됩니다.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Settings Content Section -->
    <section class="settings-content-section py-16">
      <v-container style="max-width: 1200px;">
        <v-row>
          <!-- Main Settings Area -->
          <v-col cols="12" md="8">
            <!-- OpenAI API Settings Card -->
            <div class="settings-card-modern mb-8">
              <div class="settings-card-header">
                <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                  <img :src="chatGPTLogo" alt="ChatGPT" class="header-logo" />
                </div>
                <div class="header-text">
                  <h2 class="header-title">OpenAI API 설정</h2>
                  <p class="header-subtitle">Git 변경 사항 AI 요약 및 코드 리뷰</p>
                </div>
              </div>

              <div class="settings-card-body">
                <div class="info-box-modern mb-6">
                  <v-icon size="20" color="#06b6d4" class="mr-2">mdi-information</v-icon>
                  <div class="info-text">
                    <strong>OpenAI API Key</strong>는 GPT-4o-mini 모델을 사용하여 코드를 분석합니다.
                    <a href="https://platform.openai.com/api-keys" target="_blank" class="link-cyan">
                      OpenAI Platform <v-icon size="14">mdi-open-in-new</v-icon>
                    </a>에서 발급받으세요.
                  </div>
                </div>

                <v-text-field
                  v-model="openaiApiKey"
                  label="OpenAI API Key"
                  placeholder="sk-proj-xxxxx 또는 sk-xxxxx"
                  variant="outlined"
                  density="comfortable"
                  :type="showOpenaiKey ? 'text' : 'password'"
                  :append-inner-icon="showOpenaiKey ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showOpenaiKey = !showOpenaiKey"
                  class="mb-4 input-modern"
                  color="cyan"
                  hide-details
                ></v-text-field>

                <div class="button-group-modern">
                  <v-btn
                    color="cyan"
                    @click="saveOpenaiKey"
                    :disabled="!openaiApiKey"
                    variant="flat"
                    size="large"
                  >
                    <v-icon size="20" class="mr-2">mdi-content-save</v-icon>
                    저장
                  </v-btn>

                  <v-btn
                    color="cyan"
                    variant="outlined"
                    @click="testOpenaiConnection"
                    :loading="testing.openai"
                    :disabled="!openaiApiKey"
                    size="large"
                  >
                    <v-icon size="20" class="mr-2">mdi-connection</v-icon>
                    연결 테스트
                  </v-btn>

                  <v-btn
                    color="grey"
                    variant="text"
                    @click="clearOpenaiKey"
                    :disabled="!openaiApiKey"
                    size="large"
                  >
                    <v-icon size="20" class="mr-2">mdi-delete</v-icon>
                    초기화
                  </v-btn>
                </div>

                <!-- Test Result -->
                <div v-if="testResults.openai.message" :class="testResults.openai.success ? 'success-box-modern' : 'error-box-modern'" class="mt-6">
                  <v-icon size="20" :color="testResults.openai.success ? '#10b981' : '#ef4444'" class="mr-2">
                    {{ testResults.openai.success ? 'mdi-check-circle' : 'mdi-alert-circle' }}
                  </v-icon>
                  <span>{{ testResults.openai.message }}</span>
                </div>
              </div>
            </div>

            <!-- Notion API Settings Card -->
            <div class="settings-card-modern mb-8">
              <div class="settings-card-header">
                <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                  <img :src="notionLogo" alt="Notion" class="header-logo" />
                </div>
                <div class="header-text">
                  <h2 class="header-title">Notion API 설정</h2>
                  <p class="header-subtitle">개발 로그 및 프로젝트 데이터 저장</p>
                </div>
              </div>

              <div class="settings-card-body">
                <div class="info-box-modern mb-6">
                  <v-icon size="20" color="#06b6d4" class="mr-2">mdi-information</v-icon>
                  <div class="info-text">
                    <strong>Notion Integration</strong>을 생성하고 두 개의 Database에 연결해야 합니다.
                    <a href="https://www.notion.so/my-integrations" target="_blank" class="link-cyan">
                      Notion Integrations <v-icon size="14">mdi-open-in-new</v-icon>
                    </a>에서 설정하세요.
                  </div>
                </div>

                <v-text-field
                  v-model="notionApiKey"
                  label="Notion API Key"
                  placeholder="secret_xxxxx 또는 ntn_xxxxx"
                  variant="outlined"
                  density="comfortable"
                  :type="showNotionKey ? 'text' : 'password'"
                  :append-inner-icon="showNotionKey ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showNotionKey = !showNotionKey"
                  class="mb-4 input-modern"
                  color="cyan"
                  hide-details
                ></v-text-field>

                <v-text-field
                  v-model="notionDevLogDbId"
                  label="개발 로그 Database ID"
                  placeholder="32자리 영숫자 조합 (개발 로그용)"
                  variant="outlined"
                  density="comfortable"
                  class="mb-4 input-modern"
                  color="cyan"
                  hint="개발자 작업 로그를 저장하는 Database ID (제목은 자유롭게 설정 가능)"
                  persistent-hint
                ></v-text-field>

                <v-text-field
                  v-model="notionPmTaskDbId"
                  label="PM 작업 Database ID"
                  placeholder="32자리 영숫자 조합 (PM 작업 관리용)"
                  variant="outlined"
                  density="comfortable"
                  class="mb-4 input-modern"
                  color="cyan"
                  hint="PM이 생성한 프로젝트 계획 및 작업을 저장하는 Database ID (제목은 자유롭게 설정 가능)"
                  persistent-hint
                ></v-text-field>

                <div class="button-group-modern">
                  <v-btn
                    color="cyan"
                    @click="saveNotionKeys"
                    :disabled="!notionApiKey || !notionDevLogDbId || !notionPmTaskDbId"
                    variant="flat"
                    size="large"
                  >
                    <v-icon size="20" class="mr-2">mdi-content-save</v-icon>
                    저장
                  </v-btn>

                  <v-btn
                    color="cyan"
                    variant="outlined"
                    @click="testNotionConnection"
                    :loading="testing.notion"
                    :disabled="!notionApiKey || !notionDevLogDbId || !notionPmTaskDbId"
                    size="large"
                  >
                    <v-icon size="20" class="mr-2">mdi-connection</v-icon>
                    연결 테스트
                  </v-btn>

                  <v-btn
                    color="grey"
                    variant="text"
                    @click="clearNotionKeys"
                    :disabled="!notionApiKey && !notionDevLogDbId && !notionPmTaskDbId"
                    size="large"
                  >
                    <v-icon size="20" class="mr-2">mdi-delete</v-icon>
                    초기화
                  </v-btn>
                </div>

                <!-- Test Result -->
                <div v-if="testResults.notion.message" :class="testResults.notion.success ? 'success-box-modern' : 'error-box-modern'" class="mt-6">
                  <v-icon size="20" :color="testResults.notion.success ? '#10b981' : '#ef4444'" class="mr-2">
                    {{ testResults.notion.success ? 'mdi-check-circle' : 'mdi-alert-circle' }}
                  </v-icon>
                  <span>{{ testResults.notion.message }}</span>
                </div>
              </div>
            </div>

            <!-- Danger Zone Card -->
            <div class="danger-card-modern">
              <div class="danger-card-header">
                <v-icon size="28" color="#ef4444">mdi-alert-octagon</v-icon>
                <div class="danger-text-wrapper">
                  <h2 class="danger-title">위험 영역</h2>
                  <p class="danger-subtitle">모든 설정을 초기화합니다</p>
                </div>
              </div>

              <div class="danger-card-body">
                <p class="danger-description">
                  저장된 모든 API 키가 삭제되며, 이 작업은 되돌릴 수 없습니다.
                  공용 컴퓨터에서 사용 후 반드시 초기화하세요.
                </p>

                <v-btn
                  color="error"
                  variant="outlined"
                  @click="showResetDialog = true"
                  size="large"
                >
                  <v-icon size="20" class="mr-2">mdi-delete-forever</v-icon>
                  모든 설정 초기화
                </v-btn>
              </div>
            </div>
          </v-col>

          <!-- Sidebar -->
          <v-col cols="12" md="4">
            <!-- Status Card -->
            <div class="sidebar-card-modern mb-6">
              <div class="sidebar-header-modern">
                <v-icon size="24" color="#06b6d4">mdi-check-decagram</v-icon>
                <span class="sidebar-title-modern">저장된 설정</span>
              </div>

              <div class="status-list-modern">
                <div class="status-item-modern">
                  <v-icon :color="savedStatus.openai ? '#10b981' : '#6b7280'" size="20" class="mr-3">
                    {{ savedStatus.openai ? 'mdi-check-circle' : 'mdi-close-circle' }}
                  </v-icon>
                  <div class="status-content-modern">
                    <div class="status-label-modern">OpenAI API Key</div>
                    <div class="status-value-modern">{{ savedStatus.openai ? '저장됨' : '미설정' }}</div>
                  </div>
                </div>

                <div class="status-item-modern">
                  <v-icon :color="savedStatus.notion ? '#10b981' : '#6b7280'" size="20" class="mr-3">
                    {{ savedStatus.notion ? 'mdi-check-circle' : 'mdi-close-circle' }}
                  </v-icon>
                  <div class="status-content-modern">
                    <div class="status-label-modern">Notion API Key</div>
                    <div class="status-value-modern">{{ savedStatus.notion ? '저장됨' : '미설정' }}</div>
                  </div>
                </div>

                <div class="status-item-modern">
                  <v-icon :color="savedStatus.devLogDb ? '#10b981' : '#6b7280'" size="20" class="mr-3">
                    {{ savedStatus.devLogDb ? 'mdi-check-circle' : 'mdi-close-circle' }}
                  </v-icon>
                  <div class="status-content-modern">
                    <div class="status-label-modern">개발 로그 DB ID</div>
                    <div class="status-value-modern">{{ savedStatus.devLogDb ? '저장됨' : '미설정' }}</div>
                  </div>
                </div>

                <div class="status-item-modern">
                  <v-icon :color="savedStatus.pmTaskDb ? '#10b981' : '#6b7280'" size="20" class="mr-3">
                    {{ savedStatus.pmTaskDb ? 'mdi-check-circle' : 'mdi-close-circle' }}
                  </v-icon>
                  <div class="status-content-modern">
                    <div class="status-label-modern">PM 작업 DB ID</div>
                    <div class="status-value-modern">{{ savedStatus.pmTaskDb ? '저장됨' : '미설정' }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Guide Card -->
            <div class="sidebar-card-modern">
              <div class="sidebar-header-modern">
                <v-icon size="24" color="#06b6d4">mdi-book-open-variant</v-icon>
                <span class="sidebar-title-modern">빠른 가이드</span>
              </div>

              <div class="guide-content-modern">
                <div class="guide-step-modern">
                  <div class="guide-step-number">1</div>
                  <div class="guide-step-content">
                    <h3 class="guide-step-title">OpenAI API Key</h3>
                    <p class="guide-step-text">
                      <a href="https://platform.openai.com/api-keys" target="_blank" class="link-cyan">
                        OpenAI Platform
                      </a> → "Create new secret key" → 복사 후 붙여넣기
                    </p>
                  </div>
                </div>

                <div class="guide-step-modern">
                  <div class="guide-step-number">2</div>
                  <div class="guide-step-content">
                    <h3 class="guide-step-title">Notion Integration</h3>
                    <p class="guide-step-text">
                      <a href="https://www.notion.so/my-integrations" target="_blank" class="link-cyan">
                        Notion Integrations
                      </a> → "New integration" → Token 복사
                    </p>
                  </div>
                </div>

                <div class="guide-step-modern">
                  <div class="guide-step-number">3</div>
                  <div class="guide-step-content">
                    <h3 class="guide-step-title">개발 로그 Database 생성</h3>
                    <p class="guide-step-text">
                      개발 로그용 Database 생성 (제목 자유) → "⋯" → "Connections" → Integration 연결 → URL에서 ID 복사
                    </p>
                  </div>
                </div>

                <div class="guide-step-modern">
                  <div class="guide-step-number">4</div>
                  <div class="guide-step-content">
                    <h3 class="guide-step-title">PM 작업 Database 생성</h3>
                    <p class="guide-step-text">
                      PM 작업 관리용 Database 생성 (제목 자유) → Integration 연결 → URL에서 ID 복사
                    </p>
                  </div>
                </div>

                <div class="warning-box-modern mt-6">
                  <v-icon size="18" color="#f59e0b" class="mr-2">mdi-shield-alert</v-icon>
                  <div class="warning-text-modern">
                    <strong>보안 주의:</strong> API Key는 브라우저 LocalStorage에 저장됩니다.
                  </div>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Reset Confirmation Dialog -->
    <v-dialog v-model="showResetDialog" max-width="500">
      <v-card class="dialog-modern">
        <v-card-title class="dialog-header">
          <v-icon color="#ef4444" size="28" class="mr-2">mdi-alert-octagon</v-icon>
          모든 설정 초기화
        </v-card-title>
        <v-card-text class="dialog-body">
          정말로 모든 설정을 초기화하시겠습니까?<br>
          저장된 모든 API Key가 삭제되며, 이 작업은 되돌릴 수 없습니다.
        </v-card-text>
        <v-card-actions class="dialog-actions">
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showResetDialog = false" size="large">
            취소
          </v-btn>
          <v-btn color="error" variant="flat" @click="resetAllSettings" size="large">
            초기화
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="3000" location="top">
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn variant="text" @click="snackbar.show = false">
          닫기
        </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  name: 'SettingsView',

  data() {
    return {
      // 아이콘 이미지
      chatGPTLogo: require('@/assets/ChatGPTLogo.png'),
      notionLogo: require('@/assets/NotionLogo.png'),

      // API Keys
      openaiApiKey: '',
      notionApiKey: '',
      notionDevLogDbId: '',
      notionPmTaskDbId: '',

      // 비밀번호 표시 토글
      showOpenaiKey: false,
      showNotionKey: false,

      // 테스트 로딩 상태
      testing: {
        openai: false,
        notion: false,
      },

      // 테스트 결과
      testResults: {
        openai: {
          success: false,
          message: '',
        },
        notion: {
          success: false,
          message: '',
        },
      },

      // 저장 상태
      savedStatus: {
        openai: false,
        notion: false,
        devLogDb: false,
        pmTaskDb: false,
      },

      // 초기화 다이얼로그
      showResetDialog: false,

      // 스낵바
      snackbar: {
        show: false,
        message: '',
        color: 'success',
      },
    };
  },

  mounted() {
    this.loadKeys();
    this.checkSavedStatus();
  },

  methods: {
    // LocalStorage에서 키 불러오기
    loadKeys() {
      this.openaiApiKey = localStorage.getItem('openai_api_key') || '';
      this.notionApiKey = localStorage.getItem('notion_api_key') || '';
      this.notionDevLogDbId = localStorage.getItem('notion_devlog_db_id') || '';
      this.notionPmTaskDbId = localStorage.getItem('notion_pmtask_db_id') || '';
    },

    // 저장 상태 확인
    checkSavedStatus() {
      this.savedStatus.openai = !!localStorage.getItem('openai_api_key');
      this.savedStatus.notion = !!localStorage.getItem('notion_api_key');
      this.savedStatus.devLogDb = !!localStorage.getItem('notion_devlog_db_id');
      this.savedStatus.pmTaskDb = !!localStorage.getItem('notion_pmtask_db_id');
    },

    // OpenAI Key 저장
    saveOpenaiKey() {
      localStorage.setItem('openai_api_key', this.openaiApiKey);
      this.checkSavedStatus();
      this.showSnackbar('OpenAI API Key가 저장되었습니다.', 'success');
    },

    // Notion Keys 저장
    saveNotionKeys() {
      localStorage.setItem('notion_api_key', this.notionApiKey);
      localStorage.setItem('notion_devlog_db_id', this.notionDevLogDbId);
      localStorage.setItem('notion_pmtask_db_id', this.notionPmTaskDbId);
      this.checkSavedStatus();
      this.showSnackbar('Notion 설정이 저장되었습니다.', 'success');
    },

    // OpenAI Key 초기화
    clearOpenaiKey() {
      this.openaiApiKey = '';
      localStorage.removeItem('openai_api_key');
      this.checkSavedStatus();
      this.testResults.openai = { success: false, message: '' };
      this.showSnackbar('OpenAI API Key가 초기화되었습니다.', 'info');
    },

    // Notion Keys 초기화
    clearNotionKeys() {
      this.notionApiKey = '';
      this.notionDevLogDbId = '';
      this.notionPmTaskDbId = '';
      localStorage.removeItem('notion_api_key');
      localStorage.removeItem('notion_devlog_db_id');
      localStorage.removeItem('notion_pmtask_db_id');
      this.checkSavedStatus();
      this.testResults.notion = { success: false, message: '' };
      this.showSnackbar('Notion 설정이 초기화되었습니다.', 'info');
    },

    // 모든 설정 초기화
    resetAllSettings() {
      this.clearOpenaiKey();
      this.clearNotionKeys();
      this.showResetDialog = false;
      this.showSnackbar('모든 설정이 초기화되었습니다.', 'warning');
    },

    // OpenAI 연결 테스트
    async testOpenaiConnection() {
      this.testing.openai = true;
      this.testResults.openai = { success: false, message: '' };

      try {
        const response = await axios.get('/api/gpt-health', {
          params: { api_key: this.openaiApiKey },
        });

        if (response.data.success) {
          this.testResults.openai = {
            success: true,
            message: 'OpenAI API 연결에 성공했습니다. ✓',
          };
        } else {
          this.testResults.openai = {
            success: false,
            message: response.data.message || 'OpenAI API 연결에 실패했습니다.',
          };
        }
      } catch (error) {
        console.error('OpenAI 테스트 에러:', error);
        this.testResults.openai = {
          success: false,
          message: error.response?.data?.message || 'OpenAI API 연결 테스트 중 오류가 발생했습니다.',
        };
      } finally {
        this.testing.openai = false;
      }
    },

    // Notion 연결 테스트
    async testNotionConnection() {
      this.testing.notion = true;
      this.testResults.notion = { success: false, message: '' };

      try {
        const response = await axios.get('/api/notion-health', {
          params: {
            notion_api_key: this.notionApiKey,
            notion_database_id: this.notionDevLogDbId,
          },
        });

        if (response.data.success) {
          this.testResults.notion = {
            success: true,
            message: 'Notion API 연결에 성공했습니다. Database도 정상적으로 접근 가능합니다. ✓',
          };
        } else {
          this.testResults.notion = {
            success: false,
            message: response.data.message || 'Notion API 연결에 실패했습니다.',
          };
        }
      } catch (error) {
        console.error('Notion 테스트 에러:', error);
        this.testResults.notion = {
          success: false,
          message: error.response?.data?.message || 'Notion API 연결 테스트 중 오류가 발생했습니다.',
        };
      } finally {
        this.testing.notion = false;
      }
    },

    // 스낵바 표시
    showSnackbar(message, color = 'success') {
      this.snackbar = {
        show: true,
        message,
        color,
      };
    },
  },
};
</script>

<style scoped>
/* Container */
.settings-container {
  background: #0a0a0a;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Background gradient effect */
.settings-container::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(6, 182, 212, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 0% 50%,
    rgba(14, 165, 233, 0.1) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 100% 50%,
    rgba(6, 182, 212, 0.1) 0%,
    transparent 50%
  );
  pointer-events: none;
  z-index: 0;
}

.settings-container > * {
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
  background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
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

/* Settings Content Section */
.settings-content-section {
  background: transparent;
  padding: 20px 0 80px 0;
}

/* Settings Card Modern */
.settings-card-modern {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(6, 182, 212, 0.15);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.4s ease;
}

.settings-card-modern:hover {
  background: rgba(26, 26, 26, 0.6);
  border-color: rgba(6, 182, 212, 0.3);
  box-shadow: 0 16px 48px rgba(6, 182, 212, 0.12);
}

.settings-card-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 32px 40px;
  border-bottom: 1px solid rgba(6, 182, 212, 0.1);
}

.header-icon-wrapper {
  min-width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  padding: 12px;
}

.header-logo {
  width: 40px;
  height: 40px;
  object-fit: contain;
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

.settings-card-body {
  padding: 40px;
}

/* Info Box Modern */
.info-box-modern {
  display: flex;
  align-items: flex-start;
  padding: 16px 20px;
  background: rgba(6, 182, 212, 0.08);
  border: 1px solid rgba(6, 182, 212, 0.25);
  border-radius: 12px;
  font-size: 0.95rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85);
}

.info-text {
  flex: 1;
}

.link-cyan {
  color: #06b6d4;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}

.link-cyan:hover {
  color: #22d3ee;
  text-decoration: underline;
}

/* Input Modern */
.input-modern {
  font-size: 1rem;
}

/* Button Group Modern */
.button-group-modern {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* Success/Error Box Modern */
.success-box-modern {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 12px;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}

.error-box-modern {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}

/* Danger Card Modern */
.danger-card-modern {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 2px solid rgba(239, 68, 68, 0.3);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.4s ease;
}

.danger-card-modern:hover {
  background: rgba(26, 26, 26, 0.6);
  border-color: rgba(239, 68, 68, 0.5);
  box-shadow: 0 16px 48px rgba(239, 68, 68, 0.15);
}

.danger-card-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border-bottom: 1px solid rgba(239, 68, 68, 0.2);
}

.danger-text-wrapper {
  flex: 1;
}

.danger-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #ef4444;
  margin-bottom: 4px;
  letter-spacing: -0.5px;
}

.danger-subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.danger-card-body {
  padding: 40px;
}

.danger-description {
  font-size: 1.05rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 24px;
}

/* Sidebar Card Modern */
.sidebar-card-modern {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(6, 182, 212, 0.15);
  border-radius: 20px;
  padding: 32px;
  position: sticky;
  top: 20px;
  transition: all 0.4s ease;
}

.sidebar-card-modern:hover {
  background: rgba(26, 26, 26, 0.6);
  border-color: rgba(6, 182, 212, 0.25);
  box-shadow: 0 12px 32px rgba(6, 182, 212, 0.1);
}

.sidebar-header-modern {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(6, 182, 212, 0.1);
}

.sidebar-title-modern {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
}

/* Status List Modern */
.status-list-modern {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.status-item-modern {
  display: flex;
  align-items: center;
  padding: 16px;
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(6, 182, 212, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.status-item-modern:hover {
  background: rgba(26, 26, 26, 0.7);
  border-color: rgba(6, 182, 212, 0.25);
  transform: translateX(4px);
}

.status-content-modern {
  flex: 1;
}

.status-label-modern {
  font-size: 0.95rem;
  font-weight: 600;
  color: white;
  margin-bottom: 4px;
}

.status-value-modern {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
}

/* Guide Content Modern */
.guide-content-modern {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.guide-step-modern {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.guide-step-number {
  min-width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(6, 182, 212, 0.15);
  border: 2px solid rgba(6, 182, 212, 0.3);
  border-radius: 50%;
  font-size: 0.9rem;
  font-weight: 700;
  color: #06b6d4;
}

.guide-step-content {
  flex: 1;
  padding-top: 2px;
}

.guide-step-title {
  font-size: 1rem;
  font-weight: 600;
  color: white;
  margin-bottom: 6px;
}

.guide-step-text {
  font-size: 0.9rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

/* Warning Box Modern */
.warning-box-modern {
  display: flex;
  align-items: flex-start;
  padding: 14px 18px;
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.25);
  border-radius: 10px;
}

.warning-text-modern {
  font-size: 0.85rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
}

/* Dialog Modern */
.dialog-modern {
  background: rgba(26, 26, 26, 0.95) !important;
  backdrop-filter: blur(30px);
  border: 1px solid rgba(6, 182, 212, 0.2);
}

.dialog-header {
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  padding: 24px 28px;
  border-bottom: 1px solid rgba(6, 182, 212, 0.1);
}

.dialog-body {
  padding: 28px;
  font-size: 1.05rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.85);
}

.dialog-actions {
  padding: 16px 28px 24px;
}
</style>
