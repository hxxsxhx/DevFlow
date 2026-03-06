<template>
  <v-container fluid class="developer-container pa-0">
    <!-- Hero Section -->
    <section class="hero-section">
      <v-container style="max-width: 1200px;">
        <v-row justify="center" align="center" class="py-8">
          <v-col cols="12" class="text-center">
            <div class="hero-badge mb-4">
              <v-chip color="success" variant="flat" size="small" class="px-4">
                <v-icon start size="16">mdi-code-tags</v-icon>
                개발자를 위한 자동화 도구
              </v-chip>
            </div>
            <h1 class="hero-title mb-6">
              코드 변경부터<br>
              자동 문서화까지,<br>
              <span class="gradient-text">3단계로 완성</span>
            </h1>
            <p class="hero-subtitle mb-8">
              Git diff를 AI가 분석하고, 코드 리뷰까지 제공합니다.<br>
              모든 작업 내역이 자동으로 Notion에 기록됩니다.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Workflow Steps Section -->
    <section class="workflow-steps-section py-16">
      <v-container style="max-width: 1000px;">
        <div class="steps-vertical-container">
          <!-- Step 1: Git Diff -->
          <div class="step-card-vertical">
            <div class="step-header-vertical">
              <div class="step-number-large">01</div>
              <v-avatar size="80" class="step-avatar-large" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                <img :src="gitLogo" alt="Git" class="avatar-icon-large" />
              </v-avatar>
              <div class="step-info-vertical">
                <h3 class="step-title-large">Git 변경 사항 확인</h3>
                <p class="step-desc-large">현재 프로젝트의 변경된 파일을 확인합니다.</p>
              </div>
            </div>

            <div class="step-body-vertical">
              <v-btn
                color="success"
                size="x-large"
                :loading="loading.gitDiff"
                :disabled="loading.gitDiff || loading.gptSummary || loading.notionSync"
                @click="fetchGitDiff"
                class="step-action-btn-large"
                variant="flat"
                block
              >
                <v-icon class="mr-2" size="24">mdi-download</v-icon>
                변경 사항 가져오기
              </v-btn>

              <!-- Git Diff Result -->
              <div v-if="gitData.changed_files.length > 0" class="step-result-large mt-6">
                <div class="result-header-large">
                  <v-icon color="success" size="24" class="mr-2">mdi-check-circle</v-icon>
                  <span>{{ gitData.file_count }}개 파일 변경됨</span>
                </div>
                <div class="file-list-large">
                  <div
                    v-for="(metadata, index) in gitData.files_metadata"
                    :key="index"
                    class="file-item-large"
                  >
                    <v-icon size="20" color="primary" class="mr-3">mdi-file-code-outline</v-icon>
                    <span class="file-name-large">{{ metadata.file }}</span>
                    <span class="file-size-large">{{ metadata.lines }}L · {{ metadata.sizeKB }}KB</span>
                  </div>
                </div>
              </div>

              <div v-if="errors.gitDiff" class="step-error-large mt-6">
                <v-icon color="error" size="22" class="mr-2">mdi-alert-circle</v-icon>
                <span>{{ errors.gitDiff }}</span>
              </div>
            </div>
          </div>

          <!-- Step 2: GPT Summary -->
          <div class="step-card-vertical" :class="{ 'step-disabled': !gitData.git_diff }">
            <div class="step-header-vertical">
              <div class="step-number-large">02</div>
              <v-avatar size="80" class="step-avatar-large" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                <img :src="chatGPTLogo" alt="ChatGPT" class="avatar-icon-large" />
              </v-avatar>
              <div class="step-info-vertical">
                <h3 class="step-title-large">AI 요약 생성</h3>
                <p class="step-desc-large">변경 사항을 AI가 분석하고 요약합니다.</p>
              </div>
            </div>

            <div class="step-body-vertical">
              <v-btn
                color="primary"
                size="x-large"
                :loading="loading.gptSummary"
                :disabled="!gitData.git_diff || loading.gptSummary || loading.notionSync"
                @click="generateGptSummary"
                class="step-action-btn-large"
                variant="flat"
                block
              >
                <v-icon class="mr-2" size="24">mdi-brain</v-icon>
                AI 요약 생성하기
              </v-btn>

              <!-- Code Review Option -->
              <div v-if="aiSummary" class="step-result-large mt-6">
                <v-checkbox
                  v-model="enableCodeReview"
                  label="AI 코드 리뷰 추가"
                  color="secondary"
                  density="comfortable"
                  hide-details
                  :disabled="loading.codeReview"
                  class="mb-4 code-review-checkbox"
                ></v-checkbox>

                <div v-if="enableCodeReview" class="file-selection-large">
                  <div class="selection-header-large">
                    <span class="selection-title-large">리뷰할 파일</span>
                    <v-chip size="small" color="secondary" variant="tonal">
                      {{ selectedFilesForReview.length }}/{{ gitData.files_metadata.length }}
                    </v-chip>
                  </div>

                  <div class="selection-list-large">
                    <v-checkbox
                      v-for="(metadata, index) in gitData.files_metadata"
                      :key="index"
                      v-model="selectedFilesForReview"
                      :value="metadata.file"
                      :disabled="!metadata.reviewable || loading.codeReview"
                      density="comfortable"
                      hide-details
                      class="file-checkbox-large mb-2"
                    >
                      <template v-slot:label>
                        <div class="checkbox-label-large">
                          <span :class="{ 'text-disabled': !metadata.reviewable }">{{ metadata.file }}</span>
                        </div>
                      </template>
                    </v-checkbox>
                  </div>
                </div>

                <v-btn
                  v-if="enableCodeReview && selectedFilesForReview.length > 0"
                  color="purple"
                  size="large"
                  :loading="loading.codeReview"
                  :disabled="loading.codeReview || loading.notionSync"
                  @click="generateCodeReview"
                  class="mt-4"
                  variant="flat"
                  block
                >
                  <v-icon size="20" class="mr-2">mdi-code-tags-check</v-icon>
                  {{ selectedFilesForReview.length }}개 파일 리뷰
                </v-btn>

                <div v-if="reviewProgress.show" class="step-progress-large mt-4">
                  <v-progress-linear indeterminate color="purple" height="6"></v-progress-linear>
                  <div class="progress-text-large mt-3">
                    <v-icon size="20" color="purple" class="mr-2 rotating">mdi-refresh</v-icon>
                    <span>리뷰 생성 중...</span>
                  </div>
                </div>
              </div>

              <!-- AI Summary Display -->
              <div v-if="aiSummary" class="ai-summary-display mt-6">
                <div class="summary-header-inline">
                  <v-icon color="secondary" size="24" class="mr-2">mdi-lightbulb-on</v-icon>
                  <span>AI 요약 결과</span>
                </div>
                <pre class="summary-content-inline">{{ aiSummary }}</pre>
              </div>

              <!-- Code Review Results (inline) -->
              <div v-if="codeReviews && Object.keys(codeReviews).length > 0" class="code-review-display mt-6">
                <div class="review-header-inline">
                  <v-icon color="purple" size="24" class="mr-2">mdi-code-tags-check</v-icon>
                  <span>AI 코드 리뷰 결과</span>
                </div>

                <div v-for="(review, fileName) in codeReviews" :key="fileName" class="review-file-section-inline">
                  <div class="review-file-header-inline">
                    <v-icon size="18" class="mr-2">mdi-file-code</v-icon>
                    <span>{{ fileName }}</span>
                  </div>

                  <div v-if="review.error" class="review-error-modern">
                    <v-icon size="16" color="error" class="mr-2">mdi-alert</v-icon>
                    <span>{{ review.error }}</span>
                  </div>

                  <div v-else class="review-items">
                    <div v-if="review.goodPoints" class="review-item-modern good">
                      <div class="review-item-header">
                        <span class="review-emoji">✅</span>
                        <span class="review-item-title">잘한 점</span>
                      </div>
                      <p class="review-item-content">{{ review.goodPoints }}</p>
                    </div>

                    <div v-if="review.improvements" class="review-item-modern improve">
                      <div class="review-item-header">
                        <span class="review-emoji">⚠️</span>
                        <span class="review-item-title">개선 제안</span>
                      </div>
                      <p class="review-item-content">{{ review.improvements }}</p>
                    </div>

                    <div v-if="review.potentialBugs" class="review-item-modern bug">
                      <div class="review-item-header">
                        <span class="review-emoji">🐛</span>
                        <span class="review-item-title">잠재적 버그</span>
                      </div>
                      <p class="review-item-content">{{ review.potentialBugs }}</p>
                    </div>

                    <div v-if="review.securityIssues" class="review-item-modern security">
                      <div class="review-item-header">
                        <span class="review-emoji">🔒</span>
                        <span class="review-item-title">보안 이슈</span>
                      </div>
                      <p class="review-item-content">{{ review.securityIssues }}</p>
                    </div>

                    <div v-if="review.learningResources" class="review-item-modern learning">
                      <div class="review-item-header">
                        <span class="review-emoji">📚</span>
                        <span class="review-item-title">학습 자료</span>
                      </div>
                      <p class="review-item-content">{{ review.learningResources }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="errors.gptSummary" class="step-error-large mt-6">
                <v-icon color="error" size="22" class="mr-2">mdi-alert-circle</v-icon>
                <span>{{ errors.gptSummary }}</span>
              </div>
            </div>
          </div>

          <!-- Step 3: Notion Save -->
          <div class="step-card-vertical" :class="{ 'step-disabled': !aiSummary }">
            <div class="step-header-vertical">
              <div class="step-number-large">03</div>
              <v-avatar size="80" class="step-avatar-large" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                <img :src="notionLogo" alt="Notion" class="avatar-icon-large" />
              </v-avatar>
              <div class="step-info-vertical">
                <h3 class="step-title-large">Notion에 저장</h3>
                <p class="step-desc-large">작업 내용을 Notion에 저장합니다.</p>
              </div>
            </div>

            <div class="step-body-vertical">
              <v-text-field
                v-model="logTitle"
                label="로그 제목"
                placeholder="예: API 구현"
                variant="outlined"
                density="comfortable"
                :disabled="!aiSummary || loading.notionSync"
                class="mb-4 log-title-input"
                hide-details
                color="success"
              ></v-text-field>

              <v-btn
                color="secondary"
                size="x-large"
                :loading="loading.notionSync"
                :disabled="!aiSummary || !logTitle || loading.notionSync"
                @click="saveToNotion"
                class="step-action-btn-large"
                variant="flat"
                block
              >
                <v-icon class="mr-2" size="24">mdi-check-circle</v-icon>
                Notion에 저장하기
              </v-btn>

              <!-- Success Result -->
              <div v-if="notionResult.success" class="step-success-large mt-6">
                <div class="d-flex align-center">
                  <v-icon color="success" size="28" class="mr-2">mdi-check-circle</v-icon>
                  <span>저장 완료!</span>
                </div>
                <v-btn
                  :href="notionResult.url"
                  target="_blank"
                  color="success"
                  variant="text"
                  size="large"
                  class="mt-3"
                  block
                >
                  <v-icon size="20" class="mr-2">mdi-open-in-new</v-icon>
                  Notion에서 보기
                </v-btn>
              </div>

              <div v-if="errors.notionSync" class="step-error-large mt-6">
                <v-icon color="error" size="22" class="mr-2">mdi-alert-circle</v-icon>
                <span>{{ errors.notionSync }}</span>
              </div>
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
  name: 'HomeView',

  data() {
    return {
      // 아이콘 이미지
      gitLogo: require('@/assets/GitLogo.png'),
      chatGPTLogo: require('@/assets/ChatGPTLogo.png'),
      notionLogo: require('@/assets/NotionLogo.png'),
      // 로딩 상태
      loading: {
        gitDiff: false,
        gptSummary: false,
        codeReview: false,
        notionSync: false,
        logs: false,
      },

      // Git 데이터
      gitData: {
        git_diff: '',
        changed_files: [],
        files_metadata: [],
        file_count: 0,
      },

      // AI 요약
      aiSummary: '',

      // 코드 리뷰 옵션
      enableCodeReview: false,
      selectedFilesForReview: [],
      codeReviews: null,
      reviewProgress: {
        show: false,
        message: '',
      },

      // Notion 저장
      logTitle: '',
      notionResult: {
        success: false,
        url: '',
        commitHash: '',
        commitError: '',
      },


      // 최근 로그
      recentLogs: [],

      // 에러 메시지
      errors: {
        gitDiff: '',
        gptSummary: '',
        notionSync: '',
        logs: '',
      },
    };
  },

  computed: {
    // 총 예상 시간 계산 (병렬 처리이므로 가장 긴 파일 하나의 시간)
    totalEstimatedTime() {
      let maxTime = 0;
      for (const fileName of this.selectedFilesForReview) {
        const metadata = this.gitData.files_metadata.find(m => m.file === fileName);
        if (metadata) {
          const time = this.estimateReviewTime(metadata.lines);
          if (time > maxTime) {
            maxTime = time;
          }
        }
      }
      return maxTime;
    }
  },

  mounted() {
    // 페이지 로드 시 최근 로그 자동 불러오기
    this.fetchRecentLogs();
  },

  methods: {
    // 파일 라인 수로 예상 시간 계산 (초 단위)
    estimateReviewTime(lines) {
      // GPT API 호출 시간 고려: 기본 15초 + 라인 수에 따라 추가
      // 100줄 이하: 15초
      // 100~300줄: 20초
      // 300줄 이상: 25초
      if (lines <= 100) {
        return 15;
      } else if (lines <= 300) {
        return 20;
      } else {
        return 25;
      }
    },
    // Step 1: Git Diff 추출
    async fetchGitDiff() {
      this.loading.gitDiff = true;
      this.errors.gitDiff = '';
      this.gitData = { git_diff: '', changed_files: [], files_metadata: [], file_count: 0 };
      this.selectedFilesForReview = [];

      try {
        const response = await axios.post('/api/git-diff', {});

        if (response.data.success) {
          this.gitData = {
            git_diff: response.data.git_diff,
            changed_files: response.data.changed_files,
            files_metadata: response.data.files_metadata || [],
            file_count: response.data.file_count,
          };

          if (response.data.is_empty) {
            this.errors.gitDiff = '변경 사항이 없습니다. 코드를 수정한 후 다시 시도해주세요.';
          }
        } else {
          this.errors.gitDiff = response.data.message || 'Git diff 추출에 실패했습니다.';
        }
      } catch (error) {
        console.error('Git diff 에러:', error);
        this.errors.gitDiff = error.response?.data?.message || 'Git diff 추출 중 오류가 발생했습니다.';
      } finally {
        this.loading.gitDiff = false;
      }
    },

    // Step 2: GPT 요약 생성
    async generateGptSummary() {
      this.loading.gptSummary = true;
      this.errors.gptSummary = '';
      this.aiSummary = '';

      try {
        // LocalStorage에서 API Key 가져오기 (선택사항)
        const openaiApiKey = localStorage.getItem('openai_api_key') || undefined;

        const response = await axios.post('/api/gpt-summary', {
          git_diff: this.gitData.git_diff,
          changed_files: this.gitData.changed_files,
          openai_api_key: openaiApiKey,
        });

        if (response.data.success) {
          this.aiSummary = response.data.ai_summary;

          // 요약 내용에서 적절한 제목 자동 추출 (첫 줄)
          const firstLine = this.aiSummary.split('\n')[0];
          if (!this.logTitle && firstLine) {
            this.logTitle = firstLine.replace(/^1\.\s*주요 변경 내용:\s*/i, '').substring(0, 50);
          }
        } else {
          this.errors.gptSummary = response.data.message || 'GPT 요약 생성에 실패했습니다.';
        }
      } catch (error) {
        console.error('GPT 요약 에러:', error);
        this.errors.gptSummary = error.response?.data?.message || 'GPT 요약 생성 중 오류가 발생했습니다.';

        // API Key 설정 안내
        if (error.response?.status === 400 || error.response?.status === 401) {
          this.errors.gptSummary += ' 설정 페이지에서 OpenAI API Key를 등록해주세요.';
        }
      } finally {
        this.loading.gptSummary = false;
      }
    },

    // Step 2-1: 코드 리뷰 생성 (선택 사항)
    async generateCodeReview() {
      if (this.selectedFilesForReview.length === 0) {
        this.errors.gptSummary = '리뷰할 파일을 선택해주세요.';
        return;
      }

      this.loading.codeReview = true;
      this.errors.gptSummary = '';
      this.codeReviews = null;

      // 진행 상황 표시
      this.reviewProgress.show = true;
      this.reviewProgress.message = `${this.selectedFilesForReview.length}개 파일 리뷰 중... (병렬 처리, 최대 ${this.totalEstimatedTime}초 소요)`;

      try {
        const openaiApiKey = localStorage.getItem('openai_api_key') || undefined;

        // 선택된 파일만 전송
        const response = await axios.post('/api/code-review', {
          git_diff: this.gitData.git_diff,
          changed_files: this.selectedFilesForReview,  // 선택된 파일만
          openai_api_key: openaiApiKey,
        });

        if (response.data.success) {
          this.codeReviews = response.data.reviews;
          console.log(`${this.selectedFilesForReview.length}개 파일 코드 리뷰 생성 완료:`, this.codeReviews);
        } else {
          this.errors.gptSummary = response.data.message || '코드 리뷰 생성에 실패했습니다.';
        }
      } catch (error) {
        console.error('코드 리뷰 에러:', error);
        this.errors.gptSummary = error.response?.data?.message || '코드 리뷰 생성 중 오류가 발생했습니다.';

        // API Key 설정 안내
        if (error.response?.status === 400 || error.response?.status === 401) {
          this.errors.gptSummary += ' 설정 페이지에서 OpenAI API Key를 등록해주세요.';
        }
      } finally {
        this.loading.codeReview = false;
        this.reviewProgress.show = false;
      }
    },

    // Step 3: Notion에 저장 + Git 자동 커밋
    async saveToNotion() {
      this.loading.notionSync = true;
      this.errors.notionSync = '';
      this.notionResult = { success: false, url: '', commitHash: '' };

      try {
        // LocalStorage에서 API Key 가져오기 (선택사항)
        const notionApiKey = localStorage.getItem('notion_api_key') || undefined;
        const notionDatabaseId = localStorage.getItem('notion_devlog_db_id') || undefined;

        // 1. Notion에 저장
        const response = await axios.post('/api/notion-sync', {
          title: this.logTitle,
          git_diff: this.gitData.git_diff,
          ai_summary: this.aiSummary,
          changed_files: this.gitData.changed_files,
          code_reviews: this.codeReviews,  // 코드 리뷰 추가 (있으면)
          notion_api_key: notionApiKey,
          notion_database_id: notionDatabaseId,
        });

        if (response.data.success) {
          this.notionResult = {
            success: true,
            url: response.data.notion_page_url,
            commitHash: '',
          };

          // 2. Git에 자동 커밋
          try {
            const commitResponse = await axios.post('/api/git-commit', {
              message: `[DevFlow] ${this.logTitle}`,
            });

            if (commitResponse.data.success) {
              this.notionResult.commitHash = commitResponse.data.commit_hash;
              console.log('Git 자동 커밋 완료:', commitResponse.data.commit_hash);
            }
          } catch (commitError) {
            console.warn('Git 자동 커밋 실패:', commitError.response?.data?.message);
            // Git 커밋 실패 시 경고 메시지만 표시 (Notion 저장은 성공했으므로)
            this.notionResult.commitError = commitError.response?.data?.message || 'Git 커밋에 실패했습니다.';
          }

          // 3. 최근 로그 즉시 새로고침
          this.fetchRecentLogs();
        } else {
          this.errors.notionSync = response.data.message || 'Notion 저장에 실패했습니다.';
        }
      } catch (error) {
        console.error('Notion 저장 에러:', error);
        this.errors.notionSync = error.response?.data?.message || 'Notion 저장 중 오류가 발생했습니다.';

        // API Key 설정 안내
        if (error.response?.status === 400 || error.response?.status === 401) {
          this.errors.notionSync += ' 설정 페이지에서 Notion API Key를 등록해주세요.';
        }
      } finally {
        this.loading.notionSync = false;
      }
    },

    // 최근 로그 불러오기
    async fetchRecentLogs() {
      this.loading.logs = true;
      this.errors.logs = '';

      try {
        const notionApiKey = localStorage.getItem('notion_api_key') || undefined;
        const notionDatabaseId = localStorage.getItem('notion_devlog_db_id') || undefined;

        const params = { limit: 5 };
        if (notionApiKey) params.notion_api_key = notionApiKey;
        if (notionDatabaseId) params.notion_database_id = notionDatabaseId;

        const response = await axios.get('/api/notion-logs', { params });

        if (response.data.success) {
          this.recentLogs = response.data.logs;
        } else {
          this.errors.logs = response.data.message || '로그 조회에 실패했습니다.';
        }
      } catch (error) {
        console.error('로그 조회 에러:', error);
        this.errors.logs = error.response?.data?.message || '로그 조회 중 오류가 발생했습니다.';
      } finally {
        this.loading.logs = false;
      }
    },

    // 폼 초기화
    resetForm() {
      this.gitData = { git_diff: '', changed_files: [], files_metadata: [], file_count: 0 };
      this.aiSummary = '';
      this.enableCodeReview = false;
      this.selectedFilesForReview = [];
      this.codeReviews = null;
      this.logTitle = '';
      this.notionResult = { success: false, url: '', commitHash: '', commitError: '' };
      this.errors = { gitDiff: '', gptSummary: '', notionSync: '', logs: '' };

      // 새로운 로그 작성 시에도 최근 로그 갱신
      this.fetchRecentLogs();
    },

    // 날짜 포맷
    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    },
  },
};
</script>

<style scoped>
/* Container */
.developer-container {
  background: #0a0a0a;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Background gradient effect */
.developer-container::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(16, 185, 129, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 0% 50%,
    rgba(59, 130, 246, 0.1) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 100% 50%,
    rgba(139, 92, 246, 0.1) 0%,
    transparent 50%
  );
  pointer-events: none;
  z-index: 0;
}

.developer-container > * {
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
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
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

/* Workflow Steps Section */
.workflow-steps-section {
  background: transparent;
  padding: 20px 0 80px 0; /* 위쪽 여백 더 축소 */
}

/* Vertical Step Cards Container */
.steps-vertical-container {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* Step Card Vertical Design */
.step-card-vertical {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(59, 130, 246, 0.15);
  border-radius: 20px;
  padding: 40px 48px;
  transition: all 0.4s ease;
}

.step-card-vertical:hover {
  background: rgba(26, 26, 26, 0.6);
  border-color: rgba(59, 130, 246, 0.3);
  box-shadow: 0 16px 48px rgba(59, 130, 246, 0.12);
  transform: translateX(8px);
}

.step-card-vertical.step-disabled {
  opacity: 0.4;
  pointer-events: none;
}

/* Step Header */
.step-header-vertical {
  display: flex;
  align-items: center;
  gap: 32px;
  margin-bottom: 32px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(59, 130, 246, 0.1);
}

.step-number-large {
  font-size: 3.5rem;
  font-weight: 900;
  color: rgba(59, 130, 246, 0.2);
  line-height: 1;
  min-width: 100px;
}

.step-avatar-large {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.avatar-icon-large {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.step-info-vertical {
  flex: 1;
}

.step-title-large {
  font-size: 2rem;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
  letter-spacing: -0.5px;
}

.step-desc-large {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.6;
  margin: 0;
}

/* Step Body */
.step-body-vertical {
  padding-left: 132px;
}

.step-action-btn-large {
  text-transform: none;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0;
  border-radius: 14px;
  padding: 28px !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}

/* Large Result Boxes */
.step-result-large {
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.25);
  border-radius: 14px;
  padding: 24px;
  width: 100%;
  text-align: left;
}

.step-success-large {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.35);
  border-radius: 14px;
  padding: 24px;
  font-size: 1.1rem;
  color: #10b981;
  font-weight: 700;
}

.step-error-large {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: 14px;
  padding: 24px;
  font-size: 1rem;
  color: #fca5a5;
}

.result-header-large {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  font-size: 1.05rem;
  font-weight: 700;
  color: white;
}

/* Large File List */
.file-list-large {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 300px;
  overflow-y: auto;
}

.file-item-large {
  display: flex;
  align-items: center;
  padding: 14px 18px;
  background: rgba(26, 26, 26, 0.6);
  border-radius: 10px;
  border: 1px solid rgba(59, 130, 246, 0.15);
  font-size: 0.95rem;
  transition: all 0.2s ease;
}

.file-item-large:hover {
  background: rgba(26, 26, 26, 0.8);
  border-color: rgba(59, 130, 246, 0.3);
}

.file-name-large {
  flex: 1;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  color: white;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-size-large {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.5);
  margin-left: 16px;
  font-weight: 500;
}

/* Large File Selection */
.file-selection-large {
  background: rgba(26, 26, 26, 0.6);
  border: 1px solid rgba(139, 92, 246, 0.25);
  border-radius: 14px;
  padding: 24px;
  margin-top: 16px;
}

.selection-header-large {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(139, 92, 246, 0.15);
}

.selection-title-large {
  font-size: 1rem;
  font-weight: 700;
  color: white;
}

.selection-list-large {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 220px;
  overflow-y: auto;
}

.file-checkbox-large {
  padding: 12px 16px;
  background: rgba(26, 26, 26, 0.4);
  border-radius: 10px;
  border: 1px solid rgba(139, 92, 246, 0.15);
  transition: all 0.2s ease;
}

.file-checkbox-large:hover {
  background: rgba(26, 26, 26, 0.6);
  border-color: rgba(139, 92, 246, 0.3);
}

.checkbox-label-large {
  font-size: 0.95rem;
  color: white;
}

.code-review-checkbox {
  font-size: 1.05rem !important;
}

.log-title-input {
  font-size: 1.05rem;
}

.step-progress-large {
  background: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.25);
  border-radius: 12px;
  padding: 20px;
}

.progress-text-large {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
}

/* AI Summary Display (Inline) */
.ai-summary-display {
  background: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.25);
  border-radius: 14px;
  padding: 24px;
  width: 100%;
}

.summary-header-inline {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
}

.summary-content-inline {
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.9);
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(139, 92, 246, 0.1);
  border-radius: 12px;
  padding: 20px;
  margin: 0;
  max-height: 400px;
  overflow-y: auto;
}

/* Code Review Display (Inline) */
.code-review-display {
  background: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.25);
  border-radius: 14px;
  padding: 24px;
  width: 100%;
}

.review-header-inline {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
}

.review-file-section-inline {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(139, 92, 246, 0.15);
}

.review-file-section-inline:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.review-file-header-inline {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(26, 26, 26, 0.5);
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  font-weight: 600;
  color: white;
}

/* Details Section */
.details-section {
  background: transparent;
  padding: 80px 0;
}

.details-card {
  background: rgba(26, 26, 26, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.1);
  border-radius: 16px;
  padding: 40px;
}

.detail-section {
  margin-bottom: 32px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
}

.detail-content {
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.9);
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  padding: 20px;
  margin: 0;
}

/* Rotating animation */
.rotating {
  animation: rotate 1s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.review-file-section {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(59, 130, 246, 0.1);
}

.review-file-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.review-file-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(26, 26, 26, 0.5);
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  font-weight: 600;
  color: white;
}

.review-error-modern {
  display: flex;
  align-items: center;
  padding: 12px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 8px;
  font-size: 0.85rem;
  color: #fca5a5;
}

.review-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.review-item-modern {
  background: rgba(26, 26, 26, 0.5);
  border-radius: 8px;
  padding: 16px;
  border-left: 4px solid;
}

.review-item-modern.good {
  border-left-color: #22c55e;
  background: rgba(34, 197, 94, 0.05);
}

.review-item-modern.improve {
  border-left-color: #eab308;
  background: rgba(234, 179, 8, 0.05);
}

.review-item-modern.bug {
  border-left-color: #f97316;
  background: rgba(249, 115, 22, 0.05);
}

.review-item-modern.security {
  border-left-color: #ef4444;
  background: rgba(239, 68, 68, 0.05);
}

.review-item-modern.learning {
  border-left-color: #3b82f6;
  background: rgba(59, 130, 246, 0.05);
}

.review-item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.review-emoji {
  font-size: 1.2rem;
}

.review-item-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: white;
}

.review-item-content {
  font-size: 0.85rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  white-space: pre-wrap;
  word-wrap: break-word;
  margin: 0;
}

/* Utility Boxes */
.modern-error-box {
  display: flex;
  align-items: center;
  background: rgba(239, 68, 68, 0.05);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  padding: 16px;
  font-size: 0.9rem;
  color: #fca5a5;
}

.modern-info-box {
  display: flex;
  align-items: center;
  background: rgba(59, 130, 246, 0.05);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 12px;
  padding: 16px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
}

/* Sidebar */
.sidebar-modern {
  background: rgba(26, 26, 26, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.1);
  border-radius: 16px;
  padding: 32px;
  position: sticky;
  top: 20px;
}

.sidebar-header-modern {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
}

/* Logs */
.logs-modern {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.log-card-modern {
  display: block;
  padding: 16px;
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.log-card-modern:hover {
  background: rgba(26, 26, 26, 0.8);
  border-color: rgba(59, 130, 246, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.15);
}

.log-title-modern {
  font-size: 0.95rem;
  font-weight: 600;
  color: white;
  margin-bottom: 10px;
  line-height: 1.4;
}

.log-meta-modern {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.log-meta-item-modern {
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
}

</style>
