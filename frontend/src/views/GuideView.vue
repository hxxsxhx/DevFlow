<template>
  <v-container fluid class="guide-container pa-0">
    <!-- Hero Section -->
    <section class="hero-section">
      <v-container style="max-width: 1200px;">
        <v-row justify="center" align="center" class="py-8">
          <v-col cols="12" class="text-center">
            <div class="hero-badge mb-4">
              <v-chip color="indigo" variant="flat" size="small" class="px-4">
                <v-icon start size="16">mdi-book-open-variant</v-icon>
                DevFlow 사용 가이드
              </v-chip>
            </div>
            <h1 class="hero-title mb-6">
              시작부터 완성까지,<br>
              <span class="gradient-text">단계별 가이드</span>
            </h1>
            <p class="hero-subtitle mb-8">
              DevFlow를 처음 사용하시나요?<br>
              초기 설정부터 실제 사용까지 자세히 안내해드립니다.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Guide Content Section -->
    <section class="guide-content-section py-16">
      <v-container style="max-width: 1200px;">
        <!-- Introduction Card -->
        <div class="guide-card-modern mb-8">
          <div class="guide-card-header">
            <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);">
              <v-icon size="32" color="white">mdi-transition</v-icon>
            </div>
            <div class="header-text">
              <h2 class="header-title">DevFlow란?</h2>
              <p class="header-subtitle">개발과 프로젝트 관리를 하나로 연결하는 올인원 도구</p>
            </div>
          </div>
          <div class="guide-card-body">
            <p class="guide-description">
              DevFlow는 개발자와 PM 모두를 위한 통합 워크플로우 도구입니다.
              개발자는 Git 변경 사항을 AI가 자동으로 분석하여 Notion에 저장하고,
              PM은 프로젝트 기획부터 일정 관리까지 한 곳에서 관리할 수 있습니다.
            </p>
            <div class="features-grid">
              <div class="feature-item-modern">
                <div class="feature-icon">
                  <v-icon size="24" color="#10b981">mdi-git</v-icon>
                </div>
                <div class="feature-text">
                  <h4>개발자 모드</h4>
                  <p>Git 변경 사항을 AI가 자동 분석 및 문서화</p>
                </div>
              </div>
              <div class="feature-item-modern">
                <div class="feature-icon">
                  <v-icon size="24" color="#8b5cf6">mdi-brain</v-icon>
                </div>
                <div class="feature-text">
                  <h4>AI 요약 & 코드 리뷰</h4>
                  <p>GPT-4o-mini가 코드를 분석하고 개선점 제안</p>
                </div>
              </div>
              <div class="feature-item-modern">
                <div class="feature-icon">
                  <v-icon size="24" color="#f59e0b">mdi-clipboard-text</v-icon>
                </div>
                <div class="feature-text">
                  <h4>PM 모드</h4>
                  <p>프로젝트 기획서 작성과 일정 관리</p>
                </div>
              </div>
              <div class="feature-item-modern">
                <div class="feature-icon">
                  <v-icon size="24" color="#3b82f6">mdi-database</v-icon>
                </div>
                <div class="feature-text">
                  <h4>Notion 통합</h4>
                  <p>모든 작업을 Notion 데이터베이스에 자동 저장</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 1: Initial Setup -->
        <div class="guide-card-modern mb-8">
          <div class="guide-card-header">
            <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
              <v-icon size="32" color="white">mdi-cog-outline</v-icon>
            </div>
            <div class="header-text">
              <h2 class="header-title">1단계: 초기 설정</h2>
              <p class="header-subtitle">API 키를 발급받고 설정하세요.</p>
            </div>
          </div>
          <div class="guide-card-body">
            <!-- OpenAI API Key Setup -->
            <div class="setup-section-modern">
              <div class="setup-header">
                <div class="setup-logo-wrapper">
                  <img :src="chatGPTLogo" alt="ChatGPT" class="setup-logo" />
                </div>
                <div class="setup-title-wrapper">
                  <h3 class="setup-title">OpenAI API Key 발급</h3>
                  <p class="setup-subtitle">AI 요약 및 코드 리뷰에 필요합니다.</p>
                </div>
              </div>
              <div class="steps-list">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-content">
                    <a href="https://platform.openai.com/api-keys" target="_blank" class="step-link">
                      OpenAI 플랫폼 <v-icon size="14">mdi-open-in-new</v-icon>
                    </a>
                    에 접속하여 로그인합니다.
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-content">
                    "Create new secret key" 버튼을 클릭합니다.
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-content">
                    생성된 API 키를 복사합니다.
                    <div class="code-example">
                      <code>sk-proj-xxxxxxxx</code> 또는 <code>sk-xxxxxxxx</code> 형식
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">4</div>
                  <div class="step-content">
                    <router-link to="/settings" class="step-link">
                      Settings 페이지 <v-icon size="14">mdi-cog</v-icon>
                    </router-link>
                    에서 "OpenAI API Key" 입력란에 붙여넣습니다.
                  </div>
                </div>
              </div>
              <div class="info-box-modern">
                <v-icon size="20" color="#3b82f6" class="mr-2">mdi-information</v-icon>
                <span>GPT-4o-mini 모델을 사용하여 비용을 최소화합니다 (약 $0.15/1M 토큰)</span>
              </div>
            </div>

            <!-- Notion API Key Setup -->
            <div class="setup-section-modern">
              <div class="setup-header">
                <div class="setup-logo-wrapper">
                  <img :src="notionLogo" alt="Notion" class="setup-logo" />
                </div>
                <div class="setup-title-wrapper">
                  <h3 class="setup-title">Notion Integration 생성</h3>
                  <p class="setup-subtitle">개발 로그를 저장할 데이터베이스를 연결합니다.</p>
                </div>
              </div>
              <div class="steps-list">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-content">
                    <a href="https://www.notion.so/my-integrations" target="_blank" class="step-link">
                      Notion Integrations <v-icon size="14">mdi-open-in-new</v-icon>
                    </a>
                    페이지에 접속합니다.
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-content">
                    "New integration" 버튼을 클릭하고 이름을 입력합니다. (예: DevFlow)
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-content">
                    생성된 "Internal Integration Token"을 복사합니다.
                    <div class="code-example">
                      <code>secret_xxxxxxxx</code> 또는 <code>ntn_xxxxxxxx</code> 형식
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">4</div>
                  <div class="step-content">
                    <router-link to="/settings" class="step-link">
                      Settings 페이지 <v-icon size="14">mdi-cog</v-icon>
                    </router-link>
                    에서 "Notion API Key" 입력란에 붙여넣습니다.
                  </div>
                </div>
              </div>

              <div class="divider-modern"></div>

              <h4 class="subsection-title">Database 생성 및 설정</h4>
              <div class="database-warning-box">
                <v-icon size="24" color="#f59e0b" class="mr-3">mdi-alert-circle</v-icon>
                <div>
                  <div class="warning-title">중요: 총 2개의 Database가 필요합니다</div>
                  <div class="warning-text">개발 로그용 1개 + PM 작업용 1개를 각각 생성해야 합니다.</div>
                </div>
              </div>

              <!-- 개발 로그 Database -->
              <div class="database-section-card">
                <div class="database-card-header dev-log">
                  <div class="database-number">1</div>
                  <div class="database-header-content">
                    <h3 class="database-card-title">개발 로그 Database</h3>
                    <p class="database-card-subtitle">Developer 모드에서 사용하는 개발 작업 로그 저장용</p>
                  </div>
                </div>
                <div class="database-card-body">
              <div class="steps-list mb-6">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-content">
                    Notion에서 새 페이지를 생성하고 "Full page database"를 추가합니다.
                    <div class="info-box-modern mt-2">
                      <v-icon size="16" color="#3b82f6" class="mr-2">mdi-information</v-icon>
                      <span>페이지 제목은 자유롭게 설정 가능합니다 (예: "개발 로그", "Dev Log" 등)</span>
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-content">
                    데이터베이스에 다음 속성을 추가합니다:
                    <div class="properties-box">
                      <div class="property-item">
                        <v-icon size="16" color="#10b981" class="mr-2">mdi-format-title</v-icon>
                        <span><strong>Name</strong> - Title 타입 (기본 제목)</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#3b82f6" class="mr-2">mdi-calendar</v-icon>
                        <span><strong>Date</strong> - Date 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#f59e0b" class="mr-2">mdi-file-multiple</v-icon>
                        <span><strong>Files Changed</strong> - Multi-select 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#8b5cf6" class="mr-2">mdi-tag</v-icon>
                        <span><strong>Category</strong> - Select 타입</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-content">
                    데이터베이스 페이지 우측 상단 "..." 메뉴에서 "Connections" 클릭합니다.
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">4</div>
                  <div class="step-content">
                    방금 생성한 Integration (DevFlow)을 검색하여 연결합니다.
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">5</div>
                  <div class="step-content">
                    데이터베이스 페이지 URL에서 Database ID를 복사합니다:
                    <div class="code-highlight-box">
                      https://notion.so/<span class="highlight-text">abc123def456</span>?v=...
                    </div>
                    <div class="info-box-modern mt-3">
                      <v-icon size="18" color="#f59e0b" class="mr-2">mdi-lightbulb</v-icon>
                      <span>32자리 영숫자 조합이 Database ID입니다</span>
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">6</div>
                  <div class="step-content">
                    <router-link to="/settings" class="step-link">
                      Settings 페이지 <v-icon size="14">mdi-cog</v-icon>
                    </router-link>
                    에서 <strong>"개발 로그 Database ID"</strong> 입력란에 붙여넣습니다.
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>

              <!-- PM 작업 Database -->
              <div class="database-section-card">
                <div class="database-card-header pm-task">
                  <div class="database-number">2</div>
                  <div class="database-header-content">
                    <h3 class="database-card-title">PM 작업 Database</h3>
                    <p class="database-card-subtitle">PM 모드에서 사용하는 프로젝트 관리 및 작업 추적용</p>
                  </div>
                </div>
                <div class="database-card-body">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-content">
                    Notion에서 또 다른 새 페이지를 생성하고 "Full page database"를 추가합니다.
                    <div class="info-box-modern mt-2">
                      <v-icon size="16" color="#3b82f6" class="mr-2">mdi-information</v-icon>
                      <span>페이지 제목은 자유롭게 설정 가능합니다 (예: "PM 작업", "Project Management" 등)</span>
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-content">
                    데이터베이스에 다음 속성을 추가합니다 (총 10개):
                    <div class="properties-box">
                      <div class="property-item">
                        <v-icon size="16" color="#10b981" class="mr-2">mdi-format-title</v-icon>
                        <span><strong>Name</strong> - Title 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#ec4899" class="mr-2">mdi-checkbox-marked</v-icon>
                        <span><strong>Status</strong> - Select 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#8b5cf6" class="mr-2">mdi-tag</v-icon>
                        <span><strong>Category</strong> - Select 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#f59e0b" class="mr-2">mdi-alert-circle</v-icon>
                        <span><strong>Priority</strong> - Select 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#06b6d4" class="mr-2">mdi-account</v-icon>
                        <span><strong>Role</strong> - Select 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#3b82f6" class="mr-2">mdi-clock-outline</v-icon>
                        <span><strong>Estimated Hours</strong> - Number 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#10b981" class="mr-2">mdi-calendar-start</v-icon>
                        <span><strong>Start Date</strong> - Date 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#ef4444" class="mr-2">mdi-calendar-end</v-icon>
                        <span><strong>Due Date</strong> - Date 타입</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#8b5cf6" class="mr-2">mdi-link-variant</v-icon>
                        <span><strong>Dev Logs</strong> - Relation 타입 (개발 로그 Database와 연결)</span>
                      </div>
                      <div class="property-item">
                        <v-icon size="16" color="#6b7280" class="mr-2">mdi-text</v-icon>
                        <span><strong>Description</strong> - Text 타입</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-content">
                    데이터베이스 페이지 우측 상단 "..." 메뉴에서 "Connections" 클릭합니다.
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">4</div>
                  <div class="step-content">
                    방금 생성한 Integration (DevFlow)을 검색하여 연결합니다.
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">5</div>
                  <div class="step-content">
                    데이터베이스 페이지 URL에서 Database ID를 복사합니다:
                    <div class="code-highlight-box">
                      https://notion.so/<span class="highlight-text">xyz789ghi012</span>?v=...
                    </div>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-number">6</div>
                  <div class="step-content">
                    <router-link to="/settings" class="step-link">
                      Settings 페이지 <v-icon size="14">mdi-cog</v-icon>
                    </router-link>
                    에서 <strong>"PM 작업 Database ID"</strong> 입력란에 붙여넣습니다.
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>

        <!-- Step 2: How to Use -->
        <div class="guide-card-modern mb-8">
          <div class="guide-card-header">
            <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);">
              <v-icon size="32" color="white">mdi-play-circle-outline</v-icon>
            </div>
            <div class="header-text">
              <h2 class="header-title">2단계: DevFlow 사용하기</h2>
              <p class="header-subtitle">역할에 맞는 모드를 선택하세요.</p>
            </div>
          </div>
          <div class="guide-card-body">
            <p class="guide-description mb-6">
              DevFlow는 두 가지 모드를 제공합니다. 역할에 맞는 모드를 선택하여 사용하세요.
            </p>

            <!-- Mode Selection -->
            <div class="mode-selection-grid mb-8">
              <div class="mode-card pm">
                <div class="mode-header">
                  <v-icon size="48" color="#f59e0b">mdi-clipboard-text</v-icon>
                  <h3>PM 모드</h3>
                  <p>프로젝트 기획과 일정 관리</p>
                </div>
                <div class="mode-body">
                  <router-link to="/pm" class="mode-link">
                    <v-btn color="orange" size="large" variant="flat" block>
                      <v-icon class="mr-2">mdi-arrow-right</v-icon>
                      PM 페이지로 이동
                    </v-btn>
                  </router-link>
                </div>
              </div>
              <div class="mode-card developer">
                <div class="mode-header">
                  <v-icon size="48" color="#10b981">mdi-code-braces</v-icon>
                  <h3>개발자 모드</h3>
                  <p>Git 변경 사항을 자동으로 문서화</p>
                </div>
                <div class="mode-body">
                  <router-link to="/developer" class="mode-link">
                    <v-btn color="success" size="large" variant="flat" block>
                      <v-icon class="mr-2">mdi-arrow-right</v-icon>
                      개발자 페이지로 이동
                    </v-btn>
                  </router-link>
                </div>
              </div>
            </div>

            <h3 class="section-title mb-4">개발자 모드: 3단계 워크플로우</h3>
            <p class="guide-description mb-6">
              <router-link to="/developer" class="step-link">
                개발자 페이지 <v-icon size="14">mdi-open-in-new</v-icon>
              </router-link>
              에서 3단계 워크플로우를 따라 진행하면 자동으로 개발 로그가 생성됩니다.
            </p>

            <!-- Workflow Steps -->
            <div class="workflow-steps-modern">
              <!-- Step 1 -->
              <div class="workflow-step-modern">
                <div class="workflow-step-header">
                  <div class="workflow-step-icon" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                    <img :src="gitLogo" alt="Git" class="workflow-logo" />
                  </div>
                  <div class="workflow-step-info">
                    <div class="workflow-step-badge">STEP 01</div>
                    <h3 class="workflow-step-title">Git 변경 사항 확인</h3>
                  </div>
                </div>
                <div class="workflow-step-body">
                  <p class="workflow-description">
                    "변경 사항 가져오기" 버튼을 클릭하면 현재 프로젝트의 Git diff가 자동으로 추출됩니다.
                  </p>
                  <div class="workflow-features">
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>변경된 파일 목록 및 변경 라인 수 표시</span>
                    </div>
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>파일별 크기 및 메타데이터 확인</span>
                    </div>
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>Git 저장소가 없으면 에러 안내</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Step 2 -->
              <div class="workflow-step-modern">
                <div class="workflow-step-header">
                  <div class="workflow-step-icon" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                    <img :src="chatGPTLogo" alt="ChatGPT" class="workflow-logo" />
                  </div>
                  <div class="workflow-step-info">
                    <div class="workflow-step-badge">STEP 02</div>
                    <h3 class="workflow-step-title">AI 요약 & 코드 리뷰</h3>
                  </div>
                </div>
                <div class="workflow-step-body">
                  <p class="workflow-description">
                    "AI 요약 생성하기" 버튼을 클릭하면 GPT-4o-mini가 변경 사항을 분석하고 요약합니다.
                  </p>
                  <div class="workflow-features">
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#8b5cf6" class="mr-2">mdi-check</v-icon>
                      <span>주요 변경 내용을 3줄로 자동 요약</span>
                    </div>
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#8b5cf6" class="mr-2">mdi-check</v-icon>
                      <span>작업 카테고리 자동 분류 (Feature, Bug Fix, Refactor 등)</span>
                    </div>
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#8b5cf6" class="mr-2">mdi-check</v-icon>
                      <span>다음 작업 제안까지 포함</span>
                    </div>
                  </div>
                  <div class="info-box-modern mt-4">
                    <v-icon size="20" color="#8b5cf6" class="mr-2">mdi-star</v-icon>
                    <span><strong>선택 기능:</strong> "AI 코드 리뷰 추가" 체크박스를 활성화하면 파일별 코드 리뷰도 받을 수 있습니다.</span>
                  </div>
                </div>
              </div>

              <!-- Step 3 -->
              <div class="workflow-step-modern">
                <div class="workflow-step-header">
                  <div class="workflow-step-icon" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);">
                    <img :src="notionLogo" alt="Notion" class="workflow-logo" />
                  </div>
                  <div class="workflow-step-info">
                    <div class="workflow-step-badge">STEP 03</div>
                    <h3 class="workflow-step-title">Notion에 저장</h3>
                  </div>
                </div>
                <div class="workflow-step-body">
                  <p class="workflow-description">
                    로그 제목을 확인하고 "Notion에 저장하기" 버튼을 클릭하면 모든 과정이 완료됩니다.
                  </p>
                  <div class="workflow-features">
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>Notion 데이터베이스에 새 페이지 자동 생성</span>
                    </div>
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>Git 커밋 자동 실행 (커밋 메시지: [DevFlow] 제목)</span>
                    </div>
                    <div class="workflow-feature-item">
                      <v-icon size="18" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>최근 작업 로그 자동 새로고침</span>
                    </div>
                  </div>
                  <div class="success-box-modern mt-4">
                    <v-icon size="24" color="#10b981" class="mr-3">mdi-check-circle</v-icon>
                    <div>
                      <div class="success-title">저장 완료!</div>
                      <div class="success-description">Notion 페이지 링크를 클릭하여 결과를 확인하세요</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h3 class="section-title mt-8 mb-4">PM 모드: 프로젝트 관리 워크플로우</h3>
            <p class="guide-description mb-6">
              <router-link to="/pm" class="step-link">
                PM 페이지 <v-icon size="14">mdi-open-in-new</v-icon>
              </router-link>
              에서 프로젝트 기획서를 작성하고 일정을 관리할 수 있습니다.
            </p>

            <!-- PM Workflow Steps -->
            <div class="pm-workflow-modern">
              <div class="pm-feature-item">
                <div class="pm-feature-icon">
                  <v-icon size="32" color="#f59e0b">mdi-file-document-edit</v-icon>
                </div>
                <div class="pm-feature-content">
                  <h4>프로젝트 기획서 작성</h4>
                  <p>AI가 프로젝트 기획서 작성을 도와줍니다. 프로젝트 아이디어만 입력하면 AI가 체계적인 기획서 구조를 제안합니다.</p>
                  <div class="pm-features-list">
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#f59e0b" class="mr-2">mdi-check</v-icon>
                      <span>프로젝트 개요, 목표, 범위 자동 생성</span>
                    </div>
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#f59e0b" class="mr-2">mdi-check</v-icon>
                      <span>기능 요구사항 상세 명세</span>
                    </div>
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#f59e0b" class="mr-2">mdi-check</v-icon>
                      <span>Notion에 자동 저장 및 관리</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="pm-feature-item">
                <div class="pm-feature-icon">
                  <v-icon size="32" color="#10b981">mdi-calendar-clock</v-icon>
                </div>
                <div class="pm-feature-content">
                  <h4>일정 관리 및 작업 분배</h4>
                  <p>작업을 단계별로 나누고, 각 작업의 예상 소요 시간과 우선순위를 설정할 수 있습니다.</p>
                  <div class="pm-features-list">
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>WBS (Work Breakdown Structure) 자동 생성</span>
                    </div>
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>작업별 우선순위 및 소요 시간 설정</span>
                    </div>
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#10b981" class="mr-2">mdi-check</v-icon>
                      <span>전체 프로젝트 타임라인 시각화</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="pm-feature-item">
                <div class="pm-feature-icon">
                  <v-icon size="32" color="#8b5cf6">mdi-chart-timeline-variant</v-icon>
                </div>
                <div class="pm-feature-content">
                  <h4>프로젝트 진행 현황 추적</h4>
                  <p>Notion 데이터베이스와 연동하여 실시간으로 프로젝트 진행 상황을 확인할 수 있습니다.</p>
                  <div class="pm-features-list">
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#8b5cf6" class="mr-2">mdi-check</v-icon>
                      <span>진행 중/완료 작업 통계</span>
                    </div>
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#8b5cf6" class="mr-2">mdi-check</v-icon>
                      <span>프로젝트 완료율 자동 계산</span>
                    </div>
                    <div class="pm-feature-bullet">
                      <v-icon size="16" color="#8b5cf6" class="mr-2">mdi-check</v-icon>
                      <span>개발자 로그와 자동 연동</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tips Section -->
        <div class="guide-card-modern">
          <div class="guide-card-header">
            <div class="header-icon-wrapper" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
              <v-icon size="32" color="white">mdi-lightbulb-on</v-icon>
            </div>
            <div class="header-text">
              <h2 class="header-title">유용한 팁</h2>
              <p class="header-subtitle">DevFlow를 더 효과적으로 사용하는 방법</p>
            </div>
          </div>
          <div class="guide-card-body">
            <div class="tips-grid">
              <div class="tip-item">
                <div class="tip-icon">
                  <v-icon size="24" color="#3b82f6">mdi-account-switch</v-icon>
                </div>
                <div class="tip-content">
                  <h4>역할에 맞는 모드 선택</h4>
                  <p>개발자는 Developer 모드, 기획자는 PM 모드를 사용하여 효율적으로 작업하세요.</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-icon">
                  <v-icon size="24" color="#10b981">mdi-clock-fast</v-icon>
                </div>
                <div class="tip-content">
                  <h4>작은 단위로 자주 기록</h4>
                  <p>개발자는 자주 커밋하고, PM은 작업을 세분화하면 관리가 더 쉬워집니다.</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-icon">
                  <v-icon size="24" color="#8b5cf6">mdi-robot</v-icon>
                </div>
                <div class="tip-content">
                  <h4>AI 기능을 적극 활용</h4>
                  <p>코드 리뷰, 기획서 생성 등 AI 기능을 활용하여 시간을 절약하세요.</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-icon">
                  <v-icon size="24" color="#f59e0b">mdi-link-variant</v-icon>
                </div>
                <div class="tip-content">
                  <h4>Notion과 연동 활용</h4>
                  <p>개발 로그와 프로젝트 기획이 하나의 Notion 워크스페이스에서 관리됩니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </v-container>
    </section>
  </v-container>
</template>

<script>
export default {
  name: 'GuideView',

  data() {
    return {
      gitLogo: require('@/assets/GitLogo.png'),
      chatGPTLogo: require('@/assets/ChatGPTLogo.png'),
      notionLogo: require('@/assets/NotionLogo.png'),
    };
  },
};
</script>

<style scoped>
/* Container */
.guide-container {
  background: #0a0a0a;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Background gradient effect */
.guide-container::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(99, 102, 241, 0.15) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 0% 50%,
    rgba(124, 58, 237, 0.1) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 100% 50%,
    rgba(79, 70, 229, 0.1) 0%,
    transparent 50%
  );
  pointer-events: none;
  z-index: 0;
}

.guide-container > * {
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
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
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

/* Guide Content Section */
.guide-content-section {
  background: transparent;
  padding: 20px 0 80px 0;
}

/* Guide Card Modern */
.guide-card-modern {
  background: rgba(26, 26, 26, 0.4);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(99, 102, 241, 0.15);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.4s ease;
}

.guide-card-modern:hover {
  background: rgba(26, 26, 26, 0.6);
  border-color: rgba(99, 102, 241, 0.3);
  box-shadow: 0 16px 48px rgba(99, 102, 241, 0.12);
}

.guide-card-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 32px 40px;
  border-bottom: 1px solid rgba(99, 102, 241, 0.1);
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

.guide-card-body {
  padding: 40px;
}

.guide-description {
  font-size: 1.05rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 24px;
}

/* Features Grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.feature-item-modern {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.feature-item-modern:hover {
  background: rgba(26, 26, 26, 0.7);
  border-color: rgba(99, 102, 241, 0.3);
  transform: translateY(-4px);
}

.feature-icon {
  min-width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(26, 26, 26, 0.6);
  border-radius: 10px;
}

.feature-text h4 {
  font-size: 1rem;
  font-weight: 600;
  color: white;
  margin-bottom: 6px;
}

.feature-text p {
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.65);
  margin: 0;
}

/* Setup Section Modern */
.setup-section-modern {
  margin-bottom: 40px;
  padding: 32px;
  background: rgba(26, 26, 26, 0.3);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 16px;
}

.setup-section-modern:last-child {
  margin-bottom: 0;
}

.setup-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(99, 102, 241, 0.1);
}

.setup-logo-wrapper {
  min-width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.setup-logo {
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.setup-title-wrapper {
  flex: 1;
}

.setup-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
}

.setup-subtitle {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

/* Steps List */
.steps-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 20px;
}

.step-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.step-number {
  min-width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(99, 102, 241, 0.15);
  border: 2px solid rgba(99, 102, 241, 0.3);
  border-radius: 50%;
  font-size: 0.9rem;
  font-weight: 700;
  color: #6366f1;
}

.step-content {
  flex: 1;
  padding-top: 4px;
  font-size: 1rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85);
}

.step-link {
  color: #6366f1;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}

.step-link:hover {
  color: #818cf8;
  text-decoration: underline;
}

.code-example {
  margin-top: 12px;
  padding: 12px 16px;
  background: rgba(26, 26, 26, 0.6);
  border: 1px solid rgba(99, 102, 241, 0.15);
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

code {
  background: rgba(99, 102, 241, 0.15);
  color: #818cf8;
  padding: 3px 8px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  font-weight: 600;
}

.code-highlight-box {
  margin-top: 12px;
  padding: 16px;
  background: rgba(26, 26, 26, 0.6);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.7);
  word-break: break-all;
}

.highlight-text {
  color: #818cf8;
  font-weight: 700;
  background: rgba(99, 102, 241, 0.2);
  padding: 2px 6px;
  border-radius: 4px;
}

.divider-modern {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.3), transparent);
  margin: 32px 0;
}

.subsection-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: white;
  margin-bottom: 20px;
}

.database-section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #818cf8;
  margin-bottom: 16px;
  margin-top: 24px;
}

/* Database Warning Box */
.database-warning-box {
  display: flex;
  align-items: flex-start;
  padding: 20px 24px;
  background: rgba(245, 158, 11, 0.12);
  border: 2px solid rgba(245, 158, 11, 0.4);
  border-radius: 14px;
  margin-bottom: 32px;
}

.warning-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #fbbf24;
  margin-bottom: 6px;
}

.warning-text {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.6;
}

/* Database Section Card */
.database-section-card {
  background: rgba(26, 26, 26, 0.4);
  border: 2px solid rgba(99, 102, 241, 0.2);
  border-radius: 16px;
  margin-bottom: 28px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.database-section-card:hover {
  border-color: rgba(99, 102, 241, 0.4);
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.15);
}

.database-card-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 32px;
  border-bottom: 1px solid rgba(99, 102, 241, 0.2);
}

.database-card-header.dev-log {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%);
  border-bottom-color: rgba(16, 185, 129, 0.3);
}

.database-card-header.pm-task {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.05) 100%);
  border-bottom-color: rgba(245, 158, 11, 0.3);
}

.database-number {
  min-width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(99, 102, 241, 0.15);
  border: 2px solid rgba(99, 102, 241, 0.4);
  border-radius: 50%;
  font-size: 1.5rem;
  font-weight: 800;
  color: #818cf8;
}

.database-header-content {
  flex: 1;
}

.database-card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
}

.database-card-subtitle {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.database-card-body {
  padding: 32px;
}

.properties-box {
  margin-top: 12px;
  padding: 16px;
  background: rgba(26, 26, 26, 0.5);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.property-item {
  display: flex;
  align-items: center;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}

.info-box-modern {
  display: flex;
  align-items: center;
  padding: 14px 18px;
  background: rgba(99, 102, 241, 0.08);
  border: 1px solid rgba(99, 102, 241, 0.25);
  border-radius: 10px;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
}

/* Workflow Steps Modern */
.workflow-steps-modern {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.workflow-step-modern {
  background: rgba(26, 26, 26, 0.3);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 16px;
  padding: 32px;
  transition: all 0.3s ease;
}

.workflow-step-modern:hover {
  background: rgba(26, 26, 26, 0.5);
  border-color: rgba(99, 102, 241, 0.25);
  transform: translateX(8px);
}

.workflow-step-header {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(99, 102, 241, 0.1);
}

.workflow-step-icon {
  min-width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.workflow-logo {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.workflow-step-info {
  flex: 1;
}

.workflow-step-badge {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(99, 102, 241, 0.15);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #818cf8;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.workflow-step-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin: 0;
}

.workflow-step-body {
  padding-left: 96px;
}

.workflow-description {
  font-size: 1.05rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 20px;
}

.workflow-features {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.workflow-feature-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: rgba(26, 26, 26, 0.5);
  border-radius: 8px;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}

.success-box-modern {
  display: flex;
  align-items: center;
  padding: 20px 24px;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 12px;
}

.success-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #10b981;
  margin-bottom: 4px;
}

.success-description {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.75);
}

/* Tips Grid */
.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.tip-item {
  display: flex;
  gap: 16px;
  padding: 24px;
  background: rgba(26, 26, 26, 0.3);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.tip-item:hover {
  background: rgba(26, 26, 26, 0.5);
  border-color: rgba(99, 102, 241, 0.25);
  transform: translateY(-4px);
}

.tip-icon {
  min-width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(26, 26, 26, 0.6);
  border-radius: 10px;
}

.tip-content h4 {
  font-size: 1.05rem;
  font-weight: 600;
  color: white;
  margin-bottom: 8px;
}

.tip-content p {
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.65);
  margin: 0;
}

/* Section Title */
.section-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: white;
  letter-spacing: -0.5px;
}

/* Mode Selection Grid */
.mode-selection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.mode-card {
  background: rgba(26, 26, 26, 0.3);
  border: 2px solid rgba(99, 102, 241, 0.2);
  border-radius: 16px;
  padding: 32px;
  transition: all 0.3s ease;
}

.mode-card:hover {
  background: rgba(26, 26, 26, 0.5);
  border-color: rgba(99, 102, 241, 0.4);
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
}

.mode-card.developer {
  border-color: rgba(16, 185, 129, 0.3);
}

.mode-card.developer:hover {
  border-color: rgba(16, 185, 129, 0.5);
}

.mode-card.pm {
  border-color: rgba(245, 158, 11, 0.3);
}

.mode-card.pm:hover {
  border-color: rgba(245, 158, 11, 0.5);
}

.mode-header {
  text-align: center;
  margin-bottom: 24px;
}

.mode-header h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin: 16px 0 8px 0;
}

.mode-header p {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.mode-body {
  display: flex;
  justify-content: center;
}

.mode-link {
  text-decoration: none;
  width: 100%;
}

/* PM Workflow Modern */
.pm-workflow-modern {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.pm-feature-item {
  display: flex;
  gap: 24px;
  padding: 28px;
  background: rgba(26, 26, 26, 0.3);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.pm-feature-item:hover {
  background: rgba(26, 26, 26, 0.5);
  border-color: rgba(99, 102, 241, 0.25);
  transform: translateX(8px);
}

.pm-feature-icon {
  min-width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(26, 26, 26, 0.6);
  border-radius: 12px;
}

.pm-feature-content {
  flex: 1;
}

.pm-feature-content h4 {
  font-size: 1.3rem;
  font-weight: 700;
  color: white;
  margin-bottom: 12px;
}

.pm-feature-content p {
  font-size: 1rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 16px;
}

.pm-features-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pm-feature-bullet {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  background: rgba(26, 26, 26, 0.5);
  border-radius: 8px;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}
</style>
