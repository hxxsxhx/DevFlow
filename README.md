# DevFlow - AI 기반 개발 자동화 플랫폼

Git 변경 사항 자동 분석, AI 코드 리뷰, Notion 자동 문서화 플랫폼

## 프로젝트 소개

DevFlow는 개발자와 PM을 위한 AI 기반 워크플로우 자동화 플랫폼으로, 다음과 같은 기능을 제공합니다:

- **개발자 3단계 자동화**: Git 변경 감지 → AI 요약/코드 리뷰 → Notion 자동 저장 → Git 커밋
- **AI 코드 리뷰**: GPT-4o-mini 기반 파일별 병렬 코드 리뷰 (잘한 점, 개선점, 버그, 보안, 학습 자료)
- **PM 프로젝트 계획 자동 생성**: 5단계 폼 입력만으로 요구사항 분석, 작업 분해, 주차별 계획 자동 생성
- **Notion 자동 문서화**: 개발 로그와 프로젝트 계획이 구조화된 형태로 Notion에 자동 저장

## 기술 스택

### Frontend
- Vue.js 3 (Composition API)
- Vue Router 4
- Vuex 4
- Vuetify 3 (Material Design)
- Axios 1.12.2
- Moment.js 2.30.1

### Backend
- Node.js
- Express 4.16.1
- Sequelize 6.37.6 (MySQL2)
- OpenAI API (openai 6.3.0)
  - GPT-4o-mini (코드 요약/리뷰)
  - GPT-4o (PM 계획 생성)
- Notion API (@notionhq/client 5.1.0)
- Git (child_process)

## 환경 설정 및 실행 방법

### 1. 사전 준비

다음 프로그램들이 설치되어 있어야 합니다:
- Node.js (v14 이상)
- npm 또는 yarn
- Git

### 2. 저장소 클론

```bash
git clone https://github.com/hxxsxhx/DevFlow.git
cd DevFlow
```

### 3. Backend 설정

#### 3.1 의존성 설치

```bash
cd backend
npm install
```

#### 3.2 환경 변수 설정

`backend/.env.example` 파일을 복사하여 `.env` 파일을 생성합니다:

```bash
cp .env.example .env
```

`.env` 파일을 열어 다음 API 키들을 설정합니다:

```env
# OpenAI API 키
# https://platform.openai.com/api-keys 에서 발급
OPENAI_API_KEY=your_openai_api_key_here

# Notion API 키
# https://www.notion.so/my-integrations 에서 Integration 생성 후 발급
NOTION_API_KEY=your_notion_api_key_here

# Notion Database ID (개발 로그용)
# Notion에서 Database 생성 → Integration 연결 → URL에서 ID 추출 (하이픈 제거)
NOTION_DATABASE_ID=your_devlog_database_id_here

# Notion PM Database ID (PM 작업 관리용)
# PM 작업용 Database 생성 → Integration 연결 → URL에서 ID 추출
NOTION_PM_DATABASE_ID=your_pm_database_id_here
```

**Notion Database 생성 방법:**

1. **Notion Integration 생성**
   - https://www.notion.so/my-integrations 접속
   - "New integration" 클릭
   - Integration 이름 입력 (예: DevFlow Integration)
   - API Key 복사 → `.env`의 `NOTION_API_KEY`에 입력

2. **개발 로그 Database 생성**
   - Notion에서 새 Database 생성 (제목 자유)
   - 필수 속성 추가:
     - `Name` (Title)
     - `Date` (Date)
     - `Files Changed` (Number)
     - `Category` (Select): ✨Feature, 🐛Bug Fix, 🔧Refactor, 📝Docs, ⚙️Config
   - Database 우측 상단 `⋯` → `Connections` → Integration 연결
   - Database URL에서 32자리 ID 복사 (하이픈 제거)
   - `.env`의 `NOTION_DATABASE_ID`에 입력

3. **PM 작업 Database 생성**
   - Notion에서 새 Database 생성 (제목 자유)
   - 필수 속성 추가:
     - `Name` (Title)
     - `Category` (Select): 📋Project, 🔧Setup, 🖥️Backend, 🎨Frontend, 🧪Testing, 🚀Deployment, 📅Weekly Plan
     - `Status` (Select): 📋To Do, 🔄In Progress, ✅Done
     - `Priority` (Select): 🔴High, 🟡Medium, 🟢Low
     - `Role` (Select)
     - `Start Date` (Date)
     - `Due Date` (Date)
   - Integration 연결 및 Database ID 복사
   - `.env`의 `NOTION_PM_DATABASE_ID`에 입력

#### 3.3 백엔드 서버 실행

```bash
npm start
```

서버가 `http://localhost:3000`에서 실행됩니다.

### 4. Frontend 설정

#### 4.1 의존성 설치

```bash
cd ../frontend
npm install
```

#### 4.2 프론트엔드 실행

```bash
npm run serve
```

브라우저에서 `http://localhost:8080`으로 접속합니다.

### 5. Settings 페이지에서 API 키 입력 (선택사항)

`.env` 파일에 API 키를 입력했다면 이 단계는 건너뛰어도 됩니다.

다른 사용자가 사용할 경우:
1. 브라우저에서 `/settings` 페이지 접속
2. OpenAI API Key, Notion API Key, Database ID 2개 입력
3. "저장" 클릭

## 주요 기능 사용 방법

### 개발자 워크플로우 (3단계 자동화)

1. **코드 수정 후 `/developer` 페이지 접속**
2. **Step 1**: "변경 사항 가져오기" → Git diff 자동 추출
3. **Step 2**: "AI 요약 생성하기" → GPT가 변경 내용 분석
   - (선택) "AI 코드 리뷰 추가" 체크 → 파일별 상세 리뷰
4. **Step 3**: 로그 제목 입력 후 "Notion에 저장하기"
   - Notion에 개발 로그 페이지 자동 생성
   - Git 자동 커밋 (`[DevFlow] 로그 제목`)
5. Notion 링크로 바로 이동하여 문서 확인

### PM 프로젝트 계획 생성

1. **`/pm` 페이지 접속**
2. **5단계 폼 작성**:
   - Step 1: 프로젝트 개요 (이름, 카테고리, 타겟 사용자, 문제, 솔루션, 기대 효과)
   - Step 2: 기술 스택 (Frontend, Backend, Database, External API, DevOps)
   - Step 3: 일정 & 팀 (시작일, 종료일, 팀 인원, 팀원 정보, 마일스톤)
   - Step 4: 주요 기능 (기능 목록, 템플릿 제공)
   - Step 5: 우선순위 & 제약사항 (핵심 가치, Must Have, Nice to Have, 제약사항, 성공 기준)
3. **"AI로 프로젝트 계획서 생성하기"** 클릭
4. Notion에 자동 생성:
   - 프로젝트 메인 페이지 (전체 계획서)
   - 주차별 작업 페이지 (세부 작업 포함)
5. 팀원에게 Notion 링크 공유

## API 엔드포인트

### Git 관련
- `POST /api/git-diff` - Git diff 추출
- `POST /api/git-commit` - Git 자동 커밋
- `GET /api/git-status` - Git 상태 조회

### GPT 관련
- `POST /api/gpt-summary` - Git diff AI 요약
- `POST /api/code-review` - 파일별 코드 리뷰 (병렬 처리)
- `GET /api/gpt-health` - OpenAI API 연결 테스트

### Notion 관련
- `POST /api/notion-sync` - 개발 로그 Notion 저장
- `GET /api/notion-logs` - 최근 개발 로그 조회
- `GET /api/notion-stats` - 프로젝트 통계
- `GET /api/notion-health` - Notion API 연결 테스트

### PM 관련
- `POST /api/pm/generate-plan` - AI 프로젝트 계획 생성 및 Notion 저장

## 프로젝트 구조

```
DevFlow/
├── backend/
│   ├── routes/           # API 라우터
│   │   ├── git.js       # Git diff, 커밋
│   │   ├── gpt.js       # GPT 요약, 코드 리뷰
│   │   ├── notion.js    # Notion 저장, 조회
│   │   └── pm.js        # PM 프로젝트 계획 생성
│   ├── services/         # 비즈니스 로직
│   │   ├── gitService.js
│   │   ├── gptService.js
│   │   ├── notionService.js
│   │   └── pmService.js
│   ├── app.js           # Express 앱 설정
│   ├── .env.example     # 환경 변수 예시
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── views/       # 페이지 컴포넌트
    │   │   ├── LandingView.vue      # 랜딩 페이지
    │   │   ├── HomeView.vue         # 개발자 대시보드
    │   │   ├── PMView.vue           # PM 프로젝트 계획
    │   │   ├── GuideView.vue        # 사용 가이드
    │   │   └── SettingsView.vue     # API 키 설정
    │   ├── router/
    │   └── App.vue
    └── package.json
```

## 주요 특징

### 차별화 요소
- **완전 자동화 워크플로우**: Git → AI → Notion → Git 커밋까지 버튼 3번만으로 완료
- **AI 병렬 코드 리뷰**: 여러 파일을 동시에 분석하여 속도 최적화
- **PM + 개발자 통합 플랫폼**: 한 도구로 프로젝트 계획 수립과 개발 문서화 모두 지원
- **Notion 자동 문서화**: 별도 문서 작성 없이 모든 내용이 자동으로 정리
- **실용성 중심 설계**: 복잡한 설정 없이 API Key만으로 즉시 사용 가능
- **한글 Git 커밋 지원**: 임시 파일 방식으로 인코딩 문제 해결

### 지원 기능
- **Git 명령**: diff, add, commit, status, log
- **AI 모델**: GPT-4o-mini (코드 요약/리뷰), GPT-4o (PM 계획 생성)
- **Notion 블록 타입**: Heading, Paragraph, Quote, Callout, List, Code, Toggle 등 10가지
- **코드 리뷰 관점**: 5가지 (잘한 점, 개선점, 버그, 보안, 학습 자료)
- **프로젝트 카테고리**: 5가지 (Feature, Bug Fix, Refactor, Docs, Config)

## 문제 해결

### 자주 발생하는 오류

**1. "Notion Database를 찾을 수 없습니다"**
- Notion Database에 Integration이 연결되었는지 확인
- Database ID가 올바른지 확인 (하이픈 제거한 32자리)

**2. "OpenAI API 연결에 실패했습니다"**
- API Key가 유효한지 확인 (https://platform.openai.com/api-keys)
- 계정에 크레딧이 있는지 확인

**3. "Git 저장소가 아닙니다"**
- 프로젝트 폴더에서 `git init` 실행

**4. "한글 커밋 메시지가 깨집니다"**
- DevFlow는 자동으로 UTF-8 인코딩 처리 (해결됨)

## 라이선스

이 프로젝트는 개인 학습 목적으로 제작되었습니다.

## 문의

프로젝트에 대한 문의사항이나 버그 리포트는 Issues 탭을 이용해주세요.
