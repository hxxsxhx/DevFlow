<template>
  <v-container fluid class="pm-container pa-0">
    <!-- Hero Section -->
    <section class="hero-section">
      <v-container style="max-width: 1200px;">
        <v-row justify="center" align="center" class="py-8">
          <v-col cols="12" class="text-center">
            <div class="hero-badge mb-4">
              <v-chip color="primary" variant="flat" size="small" class="px-4">
                <v-icon start size="16">mdi-robot</v-icon>
                AI 기반 프로젝트 계획 자동 생성
              </v-chip>
            </div>
            <h1 class="hero-title mb-6">
              프로젝트 계획,<br>
              <span class="gradient-text">AI가 자동으로</span>
            </h1>
            <p class="hero-subtitle mb-8">
              프로젝트 정보만 입력하면 AI가 요구사항 분석부터 주차별 작업 계획까지<br>
              자동으로 생성하여 Notion에 정리해드립니다.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Main Content Section -->
    <section class="content-section py-12">
      <v-container style="max-width: 1200px;">
        <!-- Progress Steps -->
        <v-card class="mb-8 progress-card" elevation="0">
          <v-card-text class="pa-6">
            <div class="steps-progress-container">
              <div
                v-for="(step, index) in steps"
                :key="step.value"
                class="step-item-wrapper"
              >
                <div class="step-item" :class="{ 'active': currentStep >= step.value, 'completed': currentStep > step.value }">
                  <div class="step-circle">
                    <v-icon v-if="currentStep > step.value" color="white" size="20">mdi-check</v-icon>
                    <span v-else>{{ step.value }}</span>
                  </div>
                  <div class="step-label">{{ step.title }}</div>
                </div>
                <!-- Connection Line -->
                <div v-if="index < steps.length - 1" class="step-connector" :class="{ 'active': currentStep > step.value }"></div>
              </div>
            </div>
          </v-card-text>
        </v-card>

        <!-- Form Steps -->
        <v-window v-model="currentStep" class="mb-8">
          <!-- Step 1: 프로젝트 개요 -->
          <v-window-item :value="1">
            <v-card class="form-card" elevation="0">
              <v-card-title class="form-card-title">
                <v-icon color="primary" class="mr-2">mdi-lightbulb-on</v-icon>
                프로젝트 개요
                <v-chip size="small" color="primary" variant="tonal" class="ml-3">Step 1/5</v-chip>
              </v-card-title>
              <v-card-subtitle class="px-6 pt-4 pb-2 text-medium-emphasis">
                프로젝트의 핵심 아이디어와 목표를 명확하게 정의해주세요.
              </v-card-subtitle>
              <v-card-text class="pa-6">
                <v-row>
                  <!-- 프로젝트 기본 정보 -->
                  <v-col cols="12">
                    <div class="input-section-header mb-4">
                      <v-icon color="primary" size="20" class="mr-2">mdi-tag</v-icon>
                      <span class="input-section-title">기본 정보</span>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">프로젝트명</label>
                        <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                      </div>
                      <v-text-field
                        v-model="projectPlan.title"
                        placeholder="예) 온라인 학습 관리 시스템"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        required
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-file-document-edit</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">카테고리</label>
                        <v-chip size="x-small" color="grey" variant="flat" class="optional-chip">선택</v-chip>
                      </div>
                      <v-select
                        v-model="projectPlan.category"
                        placeholder="예) 교육/학습 플랫폼"
                        :items="['웹 서비스', '모바일 앱', '전자상거래', 'SNS', '교육/학습', '헬스케어', '금융/핀테크', '엔터테인먼트', '생산성 도구', 'IoT/스마트홈', '게임', '블록체인/NFT', 'AI/ML 서비스', '기업 솔루션', '기타']"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-folder</v-icon>
                        </template>
                      </v-select>
                    </div>
                  </v-col>

                  <v-col cols="12">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">타겟 사용자</label>
                        <v-chip size="x-small" color="grey" variant="flat" class="optional-chip">선택</v-chip>
                      </div>
                      <v-text-field
                        v-model="projectPlan.target_users"
                        placeholder="예) 20-30대 직장인 및 대학생으로, 자기계발을 위한 온라인 학습을 원하는 사용자"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-account-group</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <!-- 문제 정의 -->
                  <v-col cols="12" class="mt-4">
                    <div class="input-section-header mb-4">
                      <v-icon color="warning" size="20" class="mr-2">mdi-alert-circle</v-icon>
                      <span class="input-section-title">문제 정의</span>
                    </div>
                  </v-col>

                  <v-col cols="12">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">해결하려는 문제</label>
                        <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                      </div>
                      <v-textarea
                        v-model="projectPlan.problem"
                        placeholder="예) 기존 학습 플랫폼은 개인화된 학습 경로를 제공하지 못해 학습 완료율이 30% 미만으로 낮고, 사용자들의 학습 동기가 저하되는 문제가 발생하고 있습니다."
                        variant="outlined"
                        rows="4"
                        color="primary"
                        class="modern-input"
                        auto-grow
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="warning" size="20">mdi-bug</v-icon>
                        </template>
                      </v-textarea>
                    </div>
                  </v-col>

                  <!-- 솔루션 -->
                  <v-col cols="12" class="mt-4">
                    <div class="input-section-header mb-4">
                      <v-icon color="success" size="20" class="mr-2">mdi-check-circle</v-icon>
                      <span class="input-section-title">솔루션</span>
                    </div>
                  </v-col>

                  <v-col cols="12">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">해결 방안</label>
                        <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                      </div>
                      <v-textarea
                        v-model="projectPlan.solution"
                        placeholder="예) AI 기반 학습 분석을 통해 개인화된 학습 경로를 자동 추천하고, 실시간 진도 추적과 적응형 난이도 조절로 학습 효율을 극대화합니다."
                        variant="outlined"
                        rows="4"
                        color="primary"
                        class="modern-input"
                        auto-grow
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="success" size="20">mdi-lightbulb-on</v-icon>
                        </template>
                      </v-textarea>
                    </div>
                  </v-col>

                  <v-col cols="12">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">기대 효과</label>
                        <v-chip size="x-small" color="grey" variant="flat" class="optional-chip">선택</v-chip>
                      </div>
                      <v-textarea
                        v-model="projectPlan.expected_outcome"
                        placeholder="예) 학습 완료율 30%에서 65%로 향상, 사용자 만족도 4.5/5.0 달성, 평균 학습 시간 40% 단축"
                        variant="outlined"
                        rows="3"
                        color="primary"
                        class="modern-input"
                        auto-grow
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="success" size="20">mdi-chart-line</v-icon>
                        </template>
                      </v-textarea>
                    </div>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-window-item>

          <!-- Step 2: 기술 스택 -->
          <v-window-item :value="2">
            <v-card class="form-card" elevation="0">
              <v-card-title class="form-card-title">
                <v-icon color="primary" class="mr-2">mdi-code-tags</v-icon>
                기술 스택
                <v-chip size="small" color="primary" variant="tonal" class="ml-3">Step 2/5</v-chip>
              </v-card-title>
              <v-card-subtitle class="px-6 pt-4 pb-2 text-medium-emphasis">
                프로젝트에 사용할 기술과 도구를 선택해주세요. (입력 또는 선택 가능)
              </v-card-subtitle>
              <v-card-text class="pa-6">
                <v-row>
                  <!-- 프론트엔드 -->
                  <v-col cols="12" md="6">
                    <div class="tech-stack-card">
                      <div class="tech-header">
                        <v-icon color="blue" class="mr-2">mdi-monitor</v-icon>
                        <span class="tech-title">프론트엔드</span>
                        <v-chip size="x-small" color="blue" variant="tonal" class="ml-2">필수</v-chip>
                      </div>
                      <v-combobox
                        v-model="projectPlan.frontend"
                        placeholder="선택하거나 직접 입력"
                        :items="['React', 'Vue 3', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js', 'TypeScript', 'Tailwind CSS', 'Vuetify']"
                        variant="outlined"
                        multiple
                        chips
                        closable-chips
                        color="blue"
                        class="mt-3"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="blue" size="20">mdi-application-brackets</v-icon>
                        </template>
                      </v-combobox>
                      <div class="tech-examples">
                        <span class="tech-example-label">추천:</span>
                        <v-chip size="small" variant="text" @click="addTech('frontend', 'React')">React</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('frontend', 'Vue 3')">Vue 3</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('frontend', 'TypeScript')">TypeScript</v-chip>
                      </div>
                    </div>
                  </v-col>

                  <!-- 백엔드 -->
                  <v-col cols="12" md="6">
                    <div class="tech-stack-card">
                      <div class="tech-header">
                        <v-icon color="green" class="mr-2">mdi-server</v-icon>
                        <span class="tech-title">백엔드</span>
                        <v-chip size="x-small" color="green" variant="tonal" class="ml-2">필수</v-chip>
                      </div>
                      <v-combobox
                        v-model="projectPlan.backend"
                        placeholder="선택하거나 직접 입력"
                        :items="['Node.js', 'Express', 'Django', 'Flask', 'Spring Boot', 'FastAPI', 'NestJS', 'Go', 'Rust']"
                        variant="outlined"
                        multiple
                        chips
                        closable-chips
                        color="green"
                        class="mt-3"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="green" size="20">mdi-api</v-icon>
                        </template>
                      </v-combobox>
                      <div class="tech-examples">
                        <span class="tech-example-label">추천:</span>
                        <v-chip size="small" variant="text" @click="addTech('backend', 'Node.js')">Node.js</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('backend', 'Express')">Express</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('backend', 'FastAPI')">FastAPI</v-chip>
                      </div>
                    </div>
                  </v-col>

                  <!-- 데이터베이스 -->
                  <v-col cols="12" md="6">
                    <div class="tech-stack-card">
                      <div class="tech-header">
                        <v-icon color="orange" class="mr-2">mdi-database</v-icon>
                        <span class="tech-title">데이터베이스</span>
                        <v-chip size="x-small" color="grey" variant="tonal" class="ml-2">선택</v-chip>
                      </div>
                      <v-combobox
                        v-model="projectPlan.database"
                        placeholder="선택하거나 직접 입력"
                        :items="['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'Supabase', 'DynamoDB', 'SQLite']"
                        variant="outlined"
                        multiple
                        chips
                        closable-chips
                        color="orange"
                        class="mt-3"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="orange" size="20">mdi-database-settings</v-icon>
                        </template>
                      </v-combobox>
                      <div class="tech-examples">
                        <span class="tech-example-label">추천:</span>
                        <v-chip size="small" variant="text" @click="addTech('database', 'PostgreSQL')">PostgreSQL</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('database', 'MongoDB')">MongoDB</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('database', 'Redis')">Redis</v-chip>
                      </div>
                    </div>
                  </v-col>

                  <!-- 외부 API -->
                  <v-col cols="12" md="6">
                    <div class="tech-stack-card">
                      <div class="tech-header">
                        <v-icon color="purple" class="mr-2">mdi-cloud-upload</v-icon>
                        <span class="tech-title">외부 API & 서비스</span>
                        <v-chip size="x-small" color="grey" variant="tonal" class="ml-2">선택</v-chip>
                      </div>
                      <v-combobox
                        v-model="projectPlan.external_api"
                        placeholder="선택하거나 직접 입력"
                        :items="['OpenAI GPT-4', 'Stripe', 'YouTube API', 'Google Maps', 'AWS S3', 'Twilio', 'SendGrid', 'Notion API']"
                        variant="outlined"
                        multiple
                        chips
                        closable-chips
                        color="purple"
                        class="mt-3"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="purple" size="20">mdi-puzzle</v-icon>
                        </template>
                      </v-combobox>
                      <div class="tech-examples">
                        <span class="tech-example-label">인기:</span>
                        <v-chip size="small" variant="text" @click="addTech('external_api', 'OpenAI GPT-4')">OpenAI</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('external_api', 'Stripe')">Stripe</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('external_api', 'AWS S3')">AWS S3</v-chip>
                      </div>
                    </div>
                  </v-col>

                  <!-- DevOps -->
                  <v-col cols="12">
                    <div class="tech-stack-card">
                      <div class="tech-header">
                        <v-icon color="indigo" class="mr-2">mdi-rocket-launch</v-icon>
                        <span class="tech-title">DevOps & 인프라</span>
                        <v-chip size="x-small" color="grey" variant="tonal" class="ml-2">선택</v-chip>
                      </div>
                      <v-combobox
                        v-model="projectPlan.devops"
                        placeholder="선택하거나 직접 입력"
                        :items="['Docker', 'AWS', 'GCP', 'Azure', 'GitHub Actions', 'Jenkins', 'Vercel', 'Netlify', 'Kubernetes']"
                        variant="outlined"
                        multiple
                        chips
                        closable-chips
                        color="indigo"
                        class="mt-3"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="indigo" size="20">mdi-cloud-cog</v-icon>
                        </template>
                      </v-combobox>
                      <div class="tech-examples">
                        <span class="tech-example-label">추천:</span>
                        <v-chip size="small" variant="text" @click="addTech('devops', 'Docker')">Docker</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('devops', 'AWS')">AWS</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('devops', 'GitHub Actions')">GitHub Actions</v-chip>
                        <v-chip size="small" variant="text" @click="addTech('devops', 'Vercel')">Vercel</v-chip>
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-window-item>

          <!-- Step 3: 일정 & 팀 -->
          <v-window-item :value="3">
            <v-card class="form-card" elevation="0">
              <v-card-title class="form-card-title">
                <v-icon color="primary" class="mr-2">mdi-calendar-account</v-icon>
                일정 & 팀
                <v-chip size="small" color="primary" variant="tonal" class="ml-3">Step 3/5</v-chip>
              </v-card-title>
              <v-card-subtitle class="px-6 pt-4 pb-2 text-medium-emphasis">
                프로젝트 일정과 팀 구성을 계획해주세요.
              </v-card-subtitle>
              <v-card-text class="pa-6">
                <v-row>
                  <!-- 프로젝트 기간 -->
                  <v-col cols="12">
                    <div class="input-section-header mb-4">
                      <v-icon color="primary" size="20" class="mr-2">mdi-calendar-range</v-icon>
                      <span class="input-section-title">프로젝트 기간</span>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">시작일</label>
                        <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                      </div>
                      <v-text-field
                        v-model="projectPlan.start_date"
                        type="date"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-calendar-start</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">종료일</label>
                        <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                      </div>
                      <v-text-field
                        v-model="projectPlan.end_date"
                        type="date"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-calendar-end</v-icon>
                        </template>
                      </v-text-field>
                      <div class="input-helper" v-if="projectDuration">
                        <v-icon size="14" color="success">mdi-clock-outline</v-icon>
                        <span><strong>총 기간: {{ projectDuration }}</strong></span>
                      </div>
                    </div>
                  </v-col>

                  <!-- 팀 구성 -->
                  <v-col cols="12" class="mt-4">
                    <div class="input-section-header mb-4">
                      <v-icon color="primary" size="20" class="mr-2">mdi-account-group</v-icon>
                      <span class="input-section-title">팀 구성</span>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">팀 인원</label>
                        <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                      </div>
                      <v-text-field
                        v-model.number="projectPlan.team_size"
                        type="number"
                        placeholder="예) 4"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        min="1"
                        hide-details
                        @update:modelValue="updateTeamMembers"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-account-multiple</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <!-- 여백 -->
                  </v-col>

                  <!-- 팀원 정보 입력 -->
                  <v-col cols="12" v-if="projectPlan.team_size > 0">
                    <div class="team-members-container">
                      <div class="team-member-header mb-4">
                        <v-icon color="primary" size="20" class="mr-2">mdi-account-details</v-icon>
                        <span class="input-section-title">팀원 상세 정보</span>
                      </div>
                      <v-row>
                        <v-col cols="12" md="6" v-for="(member, index) in projectPlan.team_members" :key="index">
                          <div class="team-member-card">
                            <div class="team-member-number">팀원 {{ index + 1 }}</div>
                            <v-text-field
                              v-model="member.name"
                              placeholder=""
                              variant="outlined"
                              density="compact"
                              color="primary"
                              class="mb-2"
                              hide-details
                            >
                              <template v-slot:prepend-inner>
                                <v-icon color="primary" size="18">mdi-account</v-icon>
                              </template>
                              <template v-slot:label>
                                <span class="team-member-label">이름</span>
                              </template>
                            </v-text-field>
                            <v-combobox
                              v-model="member.role"
                              placeholder="예) 프론트엔드 개발자"
                              :items="['프론트엔드 개발자', '백엔드 개발자', '풀스택 개발자', 'PM', 'UI/UX 디자이너', 'QA 엔지니어', 'DevOps 엔지니어', '데이터 엔지니어', '마케터', '기획자']"
                              variant="outlined"
                              density="compact"
                              color="primary"
                              hide-details
                            >
                              <template v-slot:prepend-inner>
                                <v-icon color="primary" size="18">mdi-account-hard-hat</v-icon>
                              </template>
                              <template v-slot:label>
                                <span class="team-member-label">역할</span>
                              </template>
                            </v-combobox>
                          </div>
                        </v-col>
                      </v-row>
                    </div>
                  </v-col>

                  <!-- 프로젝트 관리 -->
                  <v-col cols="12" class="mt-4">
                    <div class="input-section-header mb-4">
                      <v-icon color="primary" size="20" class="mr-2">mdi-cog</v-icon>
                      <span class="input-section-title">프로젝트 관리 (선택)</span>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">마일스톤</label>
                        <v-chip size="x-small" color="grey" variant="flat" class="optional-chip">선택</v-chip>
                      </div>
                      <v-text-field
                        v-model="projectPlan.milestones"
                        placeholder="예) 2주마다 스프린트 리뷰 및 데모 진행"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-flag-variant</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">팀 운영 방식</label>
                        <v-chip size="x-small" color="grey" variant="flat" class="optional-chip">선택</v-chip>
                      </div>
                      <v-select
                        v-model="projectPlan.team_structure"
                        placeholder="예) 애자일 스크럼"
                        :items="['애자일 스크럼', '칸반', '워터폴', '하이브리드']"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="primary" size="20">mdi-sitemap</v-icon>
                        </template>
                      </v-select>
                    </div>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-window-item>

          <!-- Step 4: 주요 기능 -->
          <v-window-item :value="4">
            <v-card class="form-card" elevation="0">
              <v-card-title class="form-card-title">
                <v-icon color="primary" class="mr-2">mdi-feature-search</v-icon>
                주요 기능
                <v-chip size="small" color="primary" variant="tonal" class="ml-3">Step 4/5</v-chip>
              </v-card-title>
              <v-card-subtitle class="px-6 pt-4 pb-2 text-medium-emphasis">
                .
              </v-card-subtitle>
              <v-card-text class="pa-6">
                <v-alert color="info" variant="tonal" class="mb-6">
                  <template v-slot:prepend>
                    <v-icon>mdi-lightbulb-on-outline</v-icon>
                  </template>
                  <div class="text-body-2">
                    <strong>작성 가이드:</strong><br>
                    • 카테고리별로 기능을 그룹화하여 작성하세요.<br>
                    • 각 기능의 세부 항목을 들여쓰기로 구분하면 더 명확합니다.<br>
                    • 사용자 관점에서 어떤 가치를 제공하는지 포함하면 좋습니다.
                  </div>
                </v-alert>

                <div class="feature-input-wrapper">
                  <div class="input-label-wrapper mb-2">
                    <label class="input-label">기능 목록</label>
                    <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                  </div>
                  <v-textarea
                    v-model="projectPlan.features"
                    placeholder="예) 1. 사용자 관리
   - 이메일/소셜 로그인 및 회원가입
   - 프로필 관리 및 설정

2. 학습 콘텐츠 관리
   - 강의 등록, 수정, 삭제
   - 동영상 업로드 및 스트리밍
   - 진도율 자동 추적

3. AI 추천 시스템
   - 학습 패턴 분석
   - 맞춤형 학습 경로 추천
   - 난이도 자동 조절"
                    variant="outlined"
                    rows="16"
                    color="primary"
                    class="modern-textarea"
                    auto-grow
                    hide-details
                  >
                    <template v-slot:prepend-inner>
                      <v-icon color="primary" size="20">mdi-format-list-numbered</v-icon>
                    </template>
                  </v-textarea>
                </div>

                <div class="feature-templates mt-4">
                  <div class="template-header mb-3">
                    <v-icon size="16" color="primary" class="mr-2">mdi-lightbulb</v-icon>
                    <span class="text-caption text-medium-emphasis">빠른 입력 템플릿:</span>
                  </div>
                  <div class="d-flex flex-wrap gap-2">
                    <v-chip
                      size="small"
                      variant="outlined"
                      color="primary"
                      prepend-icon="mdi-account"
                      @click="addFeatureTemplate('auth')"
                    >
                      인증 시스템
                    </v-chip>
                    <v-chip
                      size="small"
                      variant="outlined"
                      color="primary"
                      prepend-icon="mdi-database"
                      @click="addFeatureTemplate('crud')"
                    >
                      CRUD 기능
                    </v-chip>
                    <v-chip
                      size="small"
                      variant="outlined"
                      color="primary"
                      prepend-icon="mdi-magnify"
                      @click="addFeatureTemplate('search')"
                    >
                      검색/필터
                    </v-chip>
                    <v-chip
                      size="small"
                      variant="outlined"
                      color="primary"
                      prepend-icon="mdi-bell"
                      @click="addFeatureTemplate('notification')"
                    >
                      알림 시스템
                    </v-chip>
                    <v-chip
                      size="small"
                      variant="outlined"
                      color="primary"
                      prepend-icon="mdi-credit-card"
                      @click="addFeatureTemplate('payment')"
                    >
                      결제 시스템
                    </v-chip>
                  </div>
                </div>
              </v-card-text>
            </v-card>
          </v-window-item>

          <!-- Step 5: 우선순위 & 제약사항 -->
          <v-window-item :value="5">
            <v-card class="form-card" elevation="0">
              <v-card-title class="form-card-title">
                <v-icon color="primary" class="mr-2">mdi-flag-checkered</v-icon>
                우선순위 & 제약사항
                <v-chip size="small" color="primary" variant="tonal" class="ml-3">Step 5/5</v-chip>
              </v-card-title>
              <v-card-subtitle class="px-6 pt-4 pb-2 text-medium-emphasis">
                프로젝트의 우선순위와 제약사항을 정의하여 효율적인 계획을 수립하세요.
              </v-card-subtitle>
              <v-card-text class="pa-6">
                <v-row>
                  <!-- 최우선 고려사항 -->
                  <v-col cols="12">
                    <div class="input-section-header mb-4">
                      <v-icon color="error" size="20" class="mr-2">mdi-star</v-icon>
                      <span class="input-section-title">최우선 고려사항</span>
                    </div>
                  </v-col>

                  <v-col cols="12">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">핵심 가치</label>
                        <v-chip size="x-small" color="error" variant="flat" class="required-chip">필수</v-chip>
                      </div>
                      <v-text-field
                        v-model="projectPlan.priority_focus"
                        placeholder="예) 사용자 경험과 접근성 최우선, 빠른 응답 속도 (1초 이내)"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        class="modern-input"
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="error" size="20">mdi-target</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <!-- 기능 우선순위 -->
                  <v-col cols="12" class="mt-4">
                    <div class="input-section-header mb-4">
                      <v-icon color="success" size="20" class="mr-2">mdi-check-circle</v-icon>
                      <span class="input-section-title">기능 우선순위</span>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="priority-card must-have">
                      <div class="priority-header">
                        <v-icon color="success" class="mr-2">mdi-checkbox-marked-circle</v-icon>
                        <span class="priority-title">Must Have</span>
                        <v-chip size="x-small" color="success" variant="flat" class="ml-2">필수</v-chip>
                      </div>
                      <v-textarea
                        v-model="projectPlan.must_have"
                        placeholder="예) • 사용자 로그인 및 권한 관리
• 학습 콘텐츠 CRUD 기능
• 학습 진도 추적 기능
• 기본 보안 (HTTPS, 암호화)"
                        variant="outlined"
                        rows="6"
                        color="success"
                        class="mt-3"
                        auto-grow
                        hide-details
                      ></v-textarea>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="priority-card nice-to-have">
                      <div class="priority-header">
                        <v-icon color="info" class="mr-2">mdi-star-circle</v-icon>
                        <span class="priority-title">Nice to Have</span>
                        <v-chip size="x-small" color="info" variant="flat" class="ml-2">선택</v-chip>
                      </div>
                      <v-textarea
                        v-model="projectPlan.nice_to_have"
                        placeholder="예) • 실시간 채팅 기능
• 다국어 지원 (영어, 중국어)
• 고급 학습 통계 및 분석
• 모바일 앱 버전 (iOS, Android)"
                        variant="outlined"
                        rows="6"
                        color="info"
                        class="mt-3"
                        auto-grow
                        hide-details
                      ></v-textarea>
                    </div>
                  </v-col>

                  <!-- 제약사항 -->
                  <v-col cols="12" class="mt-4">
                    <div class="input-section-header mb-4">
                      <v-icon color="warning" size="20" class="mr-2">mdi-alert-circle</v-icon>
                      <span class="input-section-title">제약사항 & 성공 기준 (선택)</span>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">제약사항</label>
                        <v-chip size="x-small" color="grey" variant="flat" class="optional-chip">선택</v-chip>
                      </div>
                      <v-textarea
                        v-model="projectPlan.constraints"
                        placeholder="예) • 예산: 최대 5,000만원 이내
• 기간: 8주 내 MVP 완성 필수
• 인력: 개발자 4명 투입 가능
• 기술: Vue 3 및 Node.js 스택 사용 필수"
                        variant="outlined"
                        rows="5"
                        color="warning"
                        class="modern-textarea"
                        auto-grow
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="warning" size="20">mdi-alert-octagon</v-icon>
                        </template>
                      </v-textarea>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6">
                    <div class="input-wrapper">
                      <div class="input-label-wrapper">
                        <label class="input-label">성공 기준</label>
                        <v-chip size="x-small" color="grey" variant="flat" class="optional-chip">선택</v-chip>
                      </div>
                      <v-textarea
                        v-model="projectPlan.success_criteria"
                        placeholder="예) • 일일 활성 사용자(DAU) 1,000명 이상
• 평균 응답 시간 1초 이내
• 사용자 만족도 4.5/5.0 이상
• 월 재방문율 70% 이상"
                        variant="outlined"
                        rows="5"
                        color="success"
                        class="modern-textarea"
                        auto-grow
                        hide-details
                      >
                        <template v-slot:prepend-inner>
                          <v-icon color="success" size="20">mdi-trophy</v-icon>
                        </template>
                      </v-textarea>
                    </div>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-window-item>
        </v-window>

        <!-- Navigation Buttons -->
        <v-card class="navigation-card mb-8" elevation="0">
          <v-card-text class="pa-6">
            <div class="d-flex justify-space-between align-center">
              <v-btn
                v-if="currentStep > 1"
                variant="outlined"
                color="primary"
                size="large"
                @click="previousStep"
              >
                <v-icon class="mr-2">mdi-arrow-left</v-icon>
                이전
              </v-btn>
              <v-spacer></v-spacer>
              <v-btn
                v-if="currentStep < 5"
                variant="flat"
                color="primary"
                size="large"
                @click="nextStep"
                :disabled="!canProceed"
              >
                다음
                <v-icon class="ml-2">mdi-arrow-right</v-icon>
              </v-btn>
              <v-btn
                v-else
                variant="flat"
                color="success"
                size="x-large"
                @click="generateProjectPlan"
                :loading="isGenerating"
                :disabled="!canGenerate"
                class="generate-btn"
              >
                <v-icon class="mr-2">mdi-robot</v-icon>
                AI로 프로젝트 계획서 생성하기
                <v-icon class="ml-2">mdi-sparkles</v-icon>
              </v-btn>
            </div>
            <div v-if="currentStep === 5" class="text-center mt-4">
              <p class="text-caption text-medium-emphasis">
                <v-icon size="16">mdi-clock-outline</v-icon>
                예상 소요 시간: 30초 ~ 1분
              </p>
            </div>
          </v-card-text>
        </v-card>
      </v-container>
    </section>

    <!-- Success Dialog -->
    <v-dialog v-model="showSuccessDialog" max-width="700" persistent>
      <v-card class="success-dialog-modern">
        <!-- Celebration Animation Header -->
        <div class="success-dialog-header-modern">
          <div class="success-icon-wrapper">
            <div class="success-icon-circle">
              <v-icon color="white" size="64">mdi-check-bold</v-icon>
            </div>
            <div class="success-particles">
              <div class="particle" v-for="i in 12" :key="i" :style="{ '--i': i }"></div>
            </div>
          </div>
          <h2 class="success-title">프로젝트 계획서 생성 완료!</h2>
          <p class="success-subtitle">AI가 당신의 프로젝트를 분석하고 Notion에 저장했습니다.</p>
        </div>

        <v-card-text class="pa-8">
          <!-- Stats Cards -->
          <div class="success-stats-grid mb-6">
            <div class="stat-card">
              <div class="stat-icon-wrapper">
                <v-icon color="primary" size="32">mdi-file-document-multiple</v-icon>
              </div>
              <div class="stat-content">
                <div class="stat-value">{{ generatedRequirementsCount }}</div>
                <div class="stat-label">총 생성 페이지</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon-wrapper">
                <v-icon color="success" size="32">mdi-file-document-check</v-icon>
              </div>
              <div class="stat-content">
                <div class="stat-value">1</div>
                <div class="stat-label">프로젝트 계획서</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon-wrapper">
                <v-icon color="orange" size="32">mdi-calendar-clock</v-icon>
              </div>
              <div class="stat-content">
                <div class="stat-value">{{ generatedTasksCount }}</div>
                <div class="stat-label">주차별 작업</div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <v-btn
            v-if="notionProjectUrl"
            :href="notionProjectUrl"
            target="_blank"
            block
            size="x-large"
            color="primary"
            variant="flat"
            class="success-primary-btn mb-3"
          >
            <v-icon class="mr-2" size="24">mdi-rocket-launch</v-icon>
            Notion에서 계획서 확인하기
            <v-icon class="ml-2" size="20">mdi-open-in-new</v-icon>
          </v-btn>

          <div class="d-flex gap-3">
            <v-btn
              color="grey-darken-2"
              variant="outlined"
              @click="resetForm"
              size="large"
              block
              class="success-secondary-btn"
            >
              <v-icon class="mr-2">mdi-plus-circle</v-icon>
              새 프로젝트 만들기
            </v-btn>
            <v-btn
              color="success"
              variant="flat"
              @click="showSuccessDialog = false"
              size="large"
              block
              class="success-secondary-btn"
            >
              <v-icon class="mr-2">mdi-check</v-icon>
              확인
            </v-btn>
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: 'PMView',

  data() {
    return {
      currentStep: 1,
      isGenerating: false,
      showSuccessDialog: false,
      notionProjectUrl: null,
      generatedRequirementsCount: 0,
      generatedTasksCount: 0,

      steps: [
        { value: 1, title: '프로젝트 개요' },
        { value: 2, title: '기술 스택' },
        { value: 3, title: '일정 & 팀' },
        { value: 4, title: '주요 기능' },
        { value: 5, title: '우선순위' },
      ],

      projectPlan: {
        title: '',
        category: '',
        target_users: '',
        problem: '',
        solution: '',
        expected_outcome: '',
        frontend: [],
        backend: [],
        database: [],
        external_api: [],
        devops: [],
        start_date: '',
        end_date: '',
        team_size: 1,
        team_members: [{ name: '', role: '' }],
        milestones: '',
        team_structure: '',
        features: '',
        priority_focus: '',
        must_have: '',
        nice_to_have: '',
        constraints: '',
        success_criteria: '',
      },
    };
  },

  computed: {
    canProceed() {
      switch (this.currentStep) {
        case 1:
          return this.projectPlan.title && this.projectPlan.problem && this.projectPlan.solution;
        case 2:
          return this.projectPlan.frontend.length > 0 || this.projectPlan.backend.length > 0;
        case 3:
          return this.projectPlan.start_date && this.projectPlan.end_date && this.projectPlan.team_size > 0;
        case 4:
          return this.projectPlan.features.trim().length > 0;
        case 5:
          return this.projectPlan.priority_focus && this.projectPlan.must_have;
        default:
          return false;
      }
    },

    canGenerate() {
      return this.projectPlan.title &&
             this.projectPlan.problem &&
             this.projectPlan.solution &&
             this.projectPlan.start_date &&
             this.projectPlan.end_date &&
             this.projectPlan.features;
    },

    projectDuration() {
      if (this.projectPlan.start_date && this.projectPlan.end_date) {
        const start = new Date(this.projectPlan.start_date);
        const end = new Date(this.projectPlan.end_date);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const weeks = Math.floor(diffDays / 7);
        const days = diffDays % 7;

        if (weeks > 0 && days > 0) {
          return `${weeks}주 ${days}일`;
        } else if (weeks > 0) {
          return `${weeks}주`;
        } else {
          return `${days}일`;
        }
      }
      return null;
    },
  },

  methods: {
    nextStep() {
      if (this.currentStep < 5 && this.canProceed) {
        this.currentStep++;
      }
    },

    previousStep() {
      if (this.currentStep > 1) {
        this.currentStep--;
      }
    },

    updateTeamMembers(newSize) {
      const currentSize = this.projectPlan.team_members.length;

      if (newSize > currentSize) {
        // Add new members
        for (let i = currentSize; i < newSize; i++) {
          this.projectPlan.team_members.push({ name: '', role: '' });
        }
      } else if (newSize < currentSize) {
        // Remove members
        this.projectPlan.team_members = this.projectPlan.team_members.slice(0, newSize);
      }
    },

    addTech(category, tech) {
      if (!this.projectPlan[category].includes(tech)) {
        this.projectPlan[category].push(tech);
      }
    },

    addFeatureTemplate(type) {
      const templates = {
        auth: `\n사용자 인증
   - 이메일/소셜 로그인
   - 비밀번호 재설정
   - 2단계 인증 (선택)`,
        crud: `\n데이터 관리
   - 생성, 조회, 수정, 삭제 기능
   - 검색 및 필터링
   - 정렬 및 페이지네이션`,
        search: `\n검색 & 필터링
   - 통합 검색
   - 고급 필터 옵션
   - 자동완성 기능`,
        notification: `\n알림 시스템
   - 실시간 푸시 알림
   - 이메일 알림
   - 알림 설정 관리`,
        payment: `\n결제 시스템
   - 신용카드 결제
   - 구독 모델
   - 결제 이력 조회`,
      };

      if (this.projectPlan.features) {
        this.projectPlan.features += templates[type];
      } else {
        this.projectPlan.features = templates[type].trim();
      }
    },

    async generateProjectPlan() {
      this.isGenerating = true;

      try {
        // LocalStorage에서 API Key 가져오기 (없으면 백엔드 .env 사용)
        const openaiApiKey = localStorage.getItem('openai_api_key') || undefined;
        const notionApiKey = localStorage.getItem('notion_api_key') || undefined;
        const notionPmTaskDbId = localStorage.getItem('notion_pmtask_db_id') || undefined;

        const response = await this.$axios.post('/api/pm/generate-plan', {
          project_plan: this.projectPlan,
          openai_api_key: openaiApiKey,
          notion_api_key: notionApiKey,
          notion_database_id: notionPmTaskDbId
        });

        if (response.data.success) {
          this.notionProjectUrl = response.data.notion_url;
          this.generatedRequirementsCount = response.data.total_pages || 0;
          this.generatedTasksCount = response.data.weeks_count || 0;
          this.showSuccessDialog = true;
        } else {
          alert('프로젝트 계획서 생성에 실패했습니다: ' + response.data.message);
        }
      } catch (error) {
        console.error('Error generating project plan:', error);
        const errorMessage = error.response?.data?.message || error.message;

        // API Key 관련 에러면 Settings 페이지 안내
        if (errorMessage.includes('API Key') || errorMessage.includes('Database ID') || errorMessage.includes('누락')) {
          if (confirm(errorMessage + '\n\nSettings 페이지로 이동하시겠습니까?')) {
            this.$router.push('/settings');
          }
        } else {
          alert('오류가 발생했습니다: ' + errorMessage);
        }
      } finally {
        this.isGenerating = false;
      }
    },

    resetForm() {
      this.currentStep = 1;
      this.showSuccessDialog = false;
      this.notionProjectUrl = null;
      this.generatedRequirementsCount = 0;
      this.generatedTasksCount = 0;

      this.projectPlan = {
        title: '',
        category: '',
        target_users: '',
        problem: '',
        solution: '',
        expected_outcome: '',
        frontend: [],
        backend: [],
        database: [],
        external_api: [],
        devops: [],
        start_date: '',
        end_date: '',
        team_size: 1,
        team_members: [{ name: '', role: '' }],
        milestones: '',
        team_structure: '',
        features: '',
        priority_focus: '',
        must_have: '',
        nice_to_have: '',
        constraints: '',
        success_criteria: '',
      };
    },
  },
};
</script>

<style scoped>
/* Container */
.pm-container {
  background: #0a0a0a;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Background gradient */
.pm-container::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(33, 150, 243, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 0% 50%,
    rgba(76, 175, 80, 0.1) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 100% 50%,
    rgba(33, 150, 243, 0.1) 0%,
    transparent 50%
  );
  pointer-events: none;
  z-index: 0;
}

.pm-container > * {
  position: relative;
  z-index: 1;
}

/* Hero Section */
.hero-section {
  min-height: 40vh;
  display: flex;
  align-items: center;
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
  background: linear-gradient(135deg, #2196f3 0%, #4caf50 100%);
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

/* Content Section */
.content-section {
  background: transparent;
}

/* Progress Card */
.progress-card {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(33, 150, 243, 0.15);
  border-radius: 20px;
}

.steps-progress-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.step-item-wrapper {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 100px;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.step-circle {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  border: 3px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.5);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  z-index: 2;
}

.step-item.active .step-circle {
  background: linear-gradient(135deg, #2196f3 0%, #4caf50 100%);
  border-color: transparent;
  color: white;
  transform: scale(1.15);
  box-shadow: 0 6px 20px rgba(33, 150, 243, 0.4);
}

.step-item.completed .step-circle {
  background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%);
  border-color: transparent;
  color: white;
  box-shadow: 0 4px 16px rgba(76, 175, 80, 0.3);
}

.step-connector {
  flex: 1;
  height: 3px;
  background: rgba(255, 255, 255, 0.1);
  margin: 0 8px;
  position: relative;
  transition: all 0.5s ease;
}

.step-connector.active {
  background: linear-gradient(90deg, #4caf50 0%, #2196f3 100%);
  box-shadow: 0 0 12px rgba(33, 150, 243, 0.5);
}

.step-label {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.6);
  text-align: center;
  font-weight: 500;
  transition: all 0.3s ease;
}

.step-item.active .step-label {
  color: white;
  font-weight: 700;
}

/* Form Card */
.form-card {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(33, 150, 243, 0.15);
  border-radius: 20px;
  transition: all 0.3s ease;
}

.form-card:hover {
  border-color: rgba(33, 150, 243, 0.3);
  box-shadow: 0 8px 32px rgba(33, 150, 243, 0.1);
}

.form-card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  padding: 24px 24px 16px;
  border-bottom: 1px solid rgba(33, 150, 243, 0.1);
}

/* Navigation Card */
.navigation-card {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(33, 150, 243, 0.15);
  border-radius: 20px;
}

.generate-btn {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  padding: 12px 32px !important;
}

/* Team Members Container */
.team-members-container {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(33, 150, 243, 0.15);
  border-radius: 16px;
  padding: 20px;
}

.team-member-header {
  display: flex;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 2px solid rgba(33, 150, 243, 0.2);
  margin-bottom: 16px;
}

.team-member-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(33, 150, 243, 0.2);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.3s ease;
}

.team-member-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(33, 150, 243, 0.4);
  transform: translateY(-2px);
}

.team-member-number {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(33, 150, 243, 0.9);
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.team-member-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
}

/* Success Dialog Modern */
.success-dialog-modern {
  background: rgba(26, 26, 26, 0.98) !important;
  backdrop-filter: blur(40px);
  border: 2px solid rgba(76, 175, 80, 0.3);
  border-radius: 24px;
  overflow: hidden;
}

.success-dialog-header-modern {
  background: linear-gradient(135deg, rgba(76, 175, 80, 0.2) 0%, rgba(33, 150, 243, 0.1) 100%);
  padding: 48px 32px 32px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.success-icon-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 24px;
}

.success-icon-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 40px rgba(76, 175, 80, 0.5);
  animation: successPulse 2s ease-in-out infinite;
}

@keyframes successPulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 12px 40px rgba(76, 175, 80, 0.5);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 16px 50px rgba(76, 175, 80, 0.7);
  }
}

.success-particles {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  transform: translate(-50%, -50%);
}

.particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  animation: particleFloat 2s ease-out infinite;
  animation-delay: calc(var(--i) * 0.1s);
  opacity: 0;
}

@keyframes particleFloat {
  0% {
    transform: translate(-50%, -50%) rotate(calc(var(--i) * 30deg)) translateY(0);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) rotate(calc(var(--i) * 30deg)) translateY(-100px);
    opacity: 0;
  }
}

.success-title {
  font-size: 2rem;
  font-weight: 800;
  color: white;
  margin-bottom: 8px;
  animation: fadeInUp 0.6s ease-out;
}

.success-subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  animation: fadeInUp 0.6s ease-out 0.1s backwards;
}

.success-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(33, 150, 243, 0.3);
  transform: translateY(-4px);
}

.stat-icon-wrapper {
  margin-bottom: 12px;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  color: white;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
}

.success-primary-btn {
  font-size: 1.1rem !important;
  font-weight: 700 !important;
  padding: 16px 24px !important;
  border-radius: 12px !important;
  text-transform: none !important;
  letter-spacing: 0.3px;
}

.success-secondary-btn {
  font-weight: 600 !important;
  border-radius: 12px !important;
  text-transform: none !important;
}

/* Input Sections */
.input-section-header {
  display: flex;
  align-items: center;
  padding-bottom: 8px;
  border-bottom: 2px solid rgba(33, 150, 243, 0.2);
}

.input-section-title {
  font-size: 1rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

/* Input Wrapper */
.input-wrapper {
  position: relative;
}

.input-label-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  padding: 0 4px;
}

.input-label {
  font-size: 0.95rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.required-chip {
  font-size: 0.7rem !important;
  height: 18px !important;
  font-weight: 700;
}

.optional-chip {
  font-size: 0.7rem !important;
  height: 18px !important;
  font-weight: 600;
}

.modern-input,
.modern-textarea {
  margin-bottom: 4px;
}

.input-helper {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  padding-left: 4px;
  margin-top: 4px;
}

.input-helper strong {
  color: rgba(33, 150, 243, 0.9);
}

/* Tech Stack Cards */
.tech-stack-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.3s ease;
}

.tech-stack-card:hover {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(33, 150, 243, 0.3);
}

.tech-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.tech-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.tech-examples {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.tech-example-label {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
}

/* Priority Cards */
.priority-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 16px;
  height: 100%;
}

.priority-card.must-have {
  border-color: rgba(76, 175, 80, 0.3);
}

.priority-card.nice-to-have {
  border-color: rgba(33, 150, 243, 0.3);
}

.priority-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.priority-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.priority-helper {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 8px;
  padding-left: 4px;
}

/* Feature Input */
.feature-input-wrapper {
  position: relative;
}

.feature-templates {
  padding: 16px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(33, 150, 243, 0.1);
  border-radius: 12px;
}

.template-header {
  display: flex;
  align-items: center;
}

/* Gap utility */
.gap-2 {
  gap: 8px;
}

.gap-4 {
  gap: 16px;
}

/* Responsive */
@media (max-width: 960px) {
  .step-item-wrapper {
    min-width: 80px;
  }

  .step-circle {
    width: 44px;
    height: 44px;
    font-size: 0.95rem;
  }

  .step-label {
    font-size: 0.75rem;
  }

  .step-connector {
    margin: 0 4px;
  }

  .tech-stack-card,
  .priority-card {
    margin-bottom: 16px;
  }

  .success-stats-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .success-icon-circle {
    width: 100px;
    height: 100px;
  }

  .success-title {
    font-size: 1.5rem;
  }

  .stat-value {
    font-size: 1.5rem;
  }
}

/* Gap utility */
.gap-3 {
  gap: 12px;
}
</style>
