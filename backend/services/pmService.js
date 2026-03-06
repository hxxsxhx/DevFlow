const OpenAI = require('openai');
const { Client } = require('@notionhq/client');

/**
 * AI를 사용하여 프로젝트 계획서를 생성하고 Notion에 저장
 */
async function generateProjectPlan(projectPlan, openaiApiKey, notionApiKey, notionDatabaseId) {
    // Step 1: GPT-4o를 사용하여 프로젝트 분석 및 작업 생성
    const aiAnalysis = await analyzeProjectWithAI(projectPlan, openaiApiKey);

    // Step 2: Notion에 프로젝트, 요구사항, 작업 생성
    const notionResult = await createNotionStructure(
        aiAnalysis,
        projectPlan,
        notionApiKey,
        notionDatabaseId
    );

    return notionResult;
}

/**
 * GPT-4o를 사용하여 프로젝트 분석
 */
async function analyzeProjectWithAI(projectPlan, openaiApiKey) {
    const openai = new OpenAI({ apiKey: openaiApiKey });

    const prompt = `당신은 숙련된 프로젝트 매니저입니다. 다음 프로젝트 정보를 분석하여 구조화된 프로젝트 계획을 생성해주세요.

## 프로젝트 정보

### 개요
- 프로젝트명: ${projectPlan.title}
- 분류: ${projectPlan.category}
- 타겟 사용자: ${projectPlan.target_users}
- 해결 문제: ${projectPlan.problem}
- 솔루션: ${projectPlan.solution}
- 기대 효과: ${projectPlan.expected_outcome || 'N/A'}

### 기술 스택
- 프론트엔드: ${projectPlan.frontend.join(', ')}
- 백엔드: ${projectPlan.backend.join(', ')}
- 데이터베이스: ${projectPlan.database.join(', ') || '없음'}
- 외부 API: ${projectPlan.external_api.join(', ') || '없음'}
- DevOps: ${projectPlan.devops.join(', ') || '없음'}

### 일정 & 팀
- 시작일: ${projectPlan.start_date}
- 종료일: ${projectPlan.end_date}
- 팀 인원: ${projectPlan.team_size}명
- 팀원 정보: ${projectPlan.team_members ? projectPlan.team_members.map(m => `${m.name} (${m.role})`).join(', ') : 'N/A'}
- 마일스톤: ${projectPlan.milestones || 'N/A'}
- 팀 구조: ${projectPlan.team_structure || 'N/A'}

### 주요 기능
${projectPlan.features}

### 우선순위 & 제약사항
- 최우선 고려사항: ${projectPlan.priority_focus}
- 필수 기능: ${projectPlan.must_have}
- 선택 기능: ${projectPlan.nice_to_have || 'N/A'}
- 제약사항: ${projectPlan.constraints || 'N/A'}
- 성공 기준: ${projectPlan.success_criteria || 'N/A'}

## 요구사항

다음 형식으로 JSON을 생성해주세요:

{
  "project_summary": "프로젝트 전체 요약 (2-3문장)",
  "requirements": [
    {
      "title": "요구사항 제목",
      "description": "상세 설명",
      "category": "기능 요구사항|비기능 요구사항|기술 요구사항",
      "priority": "높음|보통|낮음",
      "related_features": ["관련 기능1", "관련 기능2"]
    }
  ],
  "tasks": [
    {
      "title": "작업명",
      "description": "작업 상세 설명",
      "phase": "개발 환경 설정|백엔드 개발|프론트엔드 개발|통합 & 테스트|배포 & 운영",
      "role": "프론트엔드 개발자|백엔드 개발자|풀스택 개발자|PM|디자이너",
      "estimated_hours": 숫자,
      "checklist": ["체크리스트 항목1", "체크리스트 항목2"],
      "dependencies": ["선행 작업명"],
      "related_requirement": "요구사항 제목"
    }
  ],
  "weekly_plan": [
    {
      "week": 1,
      "goal": "주차 목표",
      "tasks": ["이번 주 수행할 작업명"],
      "deliverables": ["주차 산출물"]
    }
  ]
}

**중요:**
1. 모든 주요 기능을 커버하는 요구사항을 생성하세요 (최소 5개)
2. 각 요구사항에 대해 구체적인 작업을 생성하세요 (최소 15개)
3. 작업은 1-2일 내에 완료 가능한 크기로 분해하세요
4. 체크리스트는 각 작업당 3-5개 항목으로 구성하세요
5. weekly_plan은 프로젝트 기간(${calculateWeeks(projectPlan.start_date, projectPlan.end_date)}주)에 맞춰 생성하세요
6. 작업은 논리적인 순서로 배치하세요 (예: 환경 설정 → 백엔드 → 프론트엔드 → 테스트)
7. JSON 형식만 반환하세요 (마크다운 코드 블록 없이)`;

    const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
            {
                role: 'system',
                content: '당신은 숙련된 프로젝트 매니저로, 프로젝트를 체계적으로 분석하고 구조화하는 전문가입니다. 항상 JSON 형식으로만 응답하세요.'
            },
            {
                role: 'user',
                content: prompt
            }
        ],
        temperature: 0.7,
        max_tokens: 4000
    });

    const aiResponse = response.choices[0].message.content.trim();

    // JSON 파싱 (마크다운 코드 블록 제거)
    let jsonStr = aiResponse;
    if (jsonStr.startsWith('```json')) {
        jsonStr = jsonStr.replace(/```json\n/, '').replace(/\n```$/, '');
    } else if (jsonStr.startsWith('```')) {
        jsonStr = jsonStr.replace(/```\n/, '').replace(/\n```$/, '');
    }

    return JSON.parse(jsonStr);
}

/**
 * Notion에 프로젝트 구조 생성
 */
async function createNotionStructure(aiAnalysis, projectPlan, notionApiKey, notionDatabaseId) {
    const notion = new Client({ auth: notionApiKey });

    // Database ID 정규화 (하이픈 추가)
    let dbId = notionDatabaseId.replace(/-/g, '');
    const dbIdWithHyphens = dbId.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, '$1-$2-$3-$4-$5');

    // Step 1: 프로젝트 메인 페이지 생성 (전체 계획서)
    const projectPage = await createProjectPage(
        notion,
        dbIdWithHyphens,
        projectPlan,
        aiAnalysis
    );

    // Step 2: 주차별 작업 페이지 생성 (각 주차의 세부 작업 포함)
    const weeklyPages = await createWeeklyPagesWithTasks(
        notion,
        dbIdWithHyphens,
        aiAnalysis.weekly_plan,
        aiAnalysis.tasks,
        aiAnalysis.requirements,
        projectPage.id,
        projectPlan
    );

    return {
        notion_url: projectPage.url,
        total_pages: 1 + weeklyPages.length, // 프로젝트 1개 + 주차별 N개
        weeks_count: weeklyPages.length
    };
}

/**
 * 프로젝트 메인 페이지 생성
 */
async function createProjectPage(notion, databaseId, projectPlan, aiAnalysis) {
    const page = await notion.pages.create({
        parent: { database_id: databaseId },
        properties: {
            'Name': {
                title: [{ text: { content: `[Project] ${projectPlan.title}` } }]
            },
            'Start Date': {
                date: {
                    start: projectPlan.start_date
                }
            },
            'Due Date': {
                date: {
                    start: projectPlan.end_date
                }
            },
            'Category': {
                select: { name: '📋 Project' }
            },
            'Status': {
                select: { name: '🔄 In Progress' }
            }
        },
        children: [
            {
                object: 'block',
                type: 'heading_1',
                heading_1: {
                    rich_text: [{ text: { content: projectPlan.title } }]
                }
            },
            {
                object: 'block',
                type: 'callout',
                callout: {
                    icon: { emoji: '🎯' },
                    rich_text: [{ text: { content: aiAnalysis.project_summary } }]
                }
            },
            {
                object: 'block',
                type: 'heading_2',
                heading_2: {
                    rich_text: [{ text: { content: '프로젝트 정보' } }]
                }
            },
            {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                    rich_text: [{ text: { content: `분류: ${projectPlan.category}` } }]
                }
            },
            {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                    rich_text: [{ text: { content: `기간: ${projectPlan.start_date} ~ ${projectPlan.end_date}` } }]
                }
            },
            {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                    rich_text: [{ text: { content: `팀 인원: ${projectPlan.team_size}명` } }]
                }
            },
            {
                object: 'block',
                type: 'heading_2',
                heading_2: {
                    rich_text: [{ text: { content: '기술 스택' } }]
                }
            },
            {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                    rich_text: [{ text: { content: `프론트엔드: ${projectPlan.frontend.join(', ')}` } }]
                }
            },
            {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                    rich_text: [{ text: { content: `백엔드: ${projectPlan.backend.join(', ')}` } }]
                }
            },
            {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                    rich_text: [{ text: { content: `데이터베이스: ${projectPlan.database.join(', ') || '없음'}` } }]
                }
            },
            {
                object: 'block',
                type: 'heading_2',
                heading_2: {
                    rich_text: [{ text: { content: '해결하려는 문제' } }]
                }
            },
            {
                object: 'block',
                type: 'quote',
                quote: {
                    rich_text: [{ text: { content: projectPlan.problem } }]
                }
            },
            {
                object: 'block',
                type: 'heading_2',
                heading_2: {
                    rich_text: [{ text: { content: '솔루션' } }]
                }
            },
            {
                object: 'block',
                type: 'paragraph',
                paragraph: {
                    rich_text: [{ text: { content: projectPlan.solution } }]
                }
            }
        ]
    });

    return page;
}


/**
 * 주차별 작업 페이지 생성 (세부 작업 포함)
 */
async function createWeeklyPagesWithTasks(notion, databaseId, weeklyPlan, allTasks, requirements, projectPageId, projectPlan) {
    const pages = [];

    for (const week of weeklyPlan) {
        // 이번 주에 해당하는 작업들 찾기
        const weekTasks = allTasks.filter(task => week.tasks.includes(task.title));

        // 주차별 페이지 속성
        const weekCategory = week.week === 1 ? '🔧 Setup' :
                           week.goal.includes('백엔드') || week.goal.includes('API') ? '🖥️ Backend' :
                           week.goal.includes('프론트') || week.goal.includes('UI') ? '🎨 Frontend' :
                           week.goal.includes('테스트') ? '🧪 Testing' :
                           week.goal.includes('배포') ? '🚀 Deployment' : '📅 Weekly Plan';

        // 페이지 내용 블록 생성
        const pageBlocks = [
            {
                object: 'block',
                type: 'heading_1',
                heading_1: {
                    rich_text: [{ text: { content: `${week.week}주차: ${week.goal}` } }]
                }
            },
            {
                object: 'block',
                type: 'callout',
                callout: {
                    icon: { emoji: '🎯' },
                    rich_text: [{ text: { content: `목표: ${week.goal}` } }]
                }
            },
            {
                object: 'block',
                type: 'divider',
                divider: {}
            }
        ];

        // 이번 주 작업들 추가
        if (weekTasks.length > 0) {
            pageBlocks.push({
                object: 'block',
                type: 'heading_2',
                heading_2: {
                    rich_text: [{ text: { content: '📋 이번 주 작업 목록' } }]
                }
            });

            // 각 작업을 상세하게 추가
            for (const task of weekTasks) {
                // 작업 제목
                pageBlocks.push({
                    object: 'block',
                    type: 'heading_3',
                    heading_3: {
                        rich_text: [{
                            text: { content: `✅ ${task.title}` },
                            annotations: { bold: true }
                        }]
                    }
                });

                // 작업 설명
                pageBlocks.push({
                    object: 'block',
                    type: 'quote',
                    quote: {
                        rich_text: [{ text: { content: task.description } }]
                    }
                });

                // 작업 상세 정보
                pageBlocks.push({
                    object: 'block',
                    type: 'bulleted_list_item',
                    bulleted_list_item: {
                        rich_text: [{ text: { content: `담당: ${task.role}` } }]
                    }
                });

                pageBlocks.push({
                    object: 'block',
                    type: 'bulleted_list_item',
                    bulleted_list_item: {
                        rich_text: [{ text: { content: `예상 시간: ${task.estimated_hours}시간` } }]
                    }
                });

                // 체크리스트
                if (task.checklist && task.checklist.length > 0) {
                    pageBlocks.push({
                        object: 'block',
                        type: 'paragraph',
                        paragraph: {
                            rich_text: [{
                                text: { content: '체크리스트:' },
                                annotations: { bold: true }
                            }]
                        }
                    });

                    task.checklist.forEach(item => {
                        pageBlocks.push({
                            object: 'block',
                            type: 'to_do',
                            to_do: {
                                rich_text: [{ text: { content: item } }],
                                checked: false
                            }
                        });
                    });
                }

                // 구분선
                pageBlocks.push({
                    object: 'block',
                    type: 'divider',
                    divider: {}
                });
            }
        }

        // 산출물 섹션
        if (week.deliverables && week.deliverables.length > 0) {
            pageBlocks.push({
                object: 'block',
                type: 'heading_2',
                heading_2: {
                    rich_text: [{ text: { content: '📦 주요 산출물' } }]
                }
            });

            week.deliverables.forEach(deliverable => {
                pageBlocks.push({
                    object: 'block',
                    type: 'bulleted_list_item',
                    bulleted_list_item: {
                        rich_text: [{ text: { content: deliverable } }]
                    }
                });
            });
        }

        // 팀원 중 랜덤하게 선택하여 Role에 할당
        let roleValue = '팀원';
        if (projectPlan.team_members && projectPlan.team_members.length > 0) {
            // 이름이 입력된 팀원만 필터링
            const validMembers = projectPlan.team_members.filter(m => m.name && m.name.trim() !== '');
            if (validMembers.length > 0) {
                const randomMember = validMembers[Math.floor(Math.random() * validMembers.length)];
                roleValue = randomMember.name;
                if (randomMember.role && randomMember.role.trim() !== '') {
                    roleValue = `${randomMember.name} (${randomMember.role})`;
                }
            }
        }

        // Notion 페이지 생성
        const page = await notion.pages.create({
            parent: { database_id: databaseId },
            properties: {
                'Name': {
                    title: [{ text: { content: `${week.week}주차: ${week.goal}` } }]
                },
                'Category': {
                    select: { name: weekCategory }
                },
                'Status': {
                    select: { name: '📋 To Do' }
                },
                'Priority': {
                    select: { name: '🟡 Medium' }
                },
                'Role': {
                    select: { name: roleValue }
                },
                'Start Date': {
                    date: { start: calculateWeekStartDate(projectPlan.start_date, week.week) }
                },
                'Due Date': {
                    date: { start: calculateWeekEndDate(projectPlan.start_date, week.week) }
                }
            },
            children: pageBlocks
        });

        pages.push({
            id: page.id,
            week: week.week,
            page: page
        });
    }

    return pages;
}

/**
 * 주차별 시작일 계산
 */
function calculateWeekStartDate(projectStartDate, weekNumber) {
    const start = new Date(projectStartDate);
    start.setDate(start.getDate() + (weekNumber - 1) * 7);
    return start.toISOString().split('T')[0];
}

/**
 * 주차별 종료일 계산
 */
function calculateWeekEndDate(projectStartDate, weekNumber) {
    const start = new Date(projectStartDate);
    start.setDate(start.getDate() + weekNumber * 7 - 1);
    return start.toISOString().split('T')[0];
}

/**
 * 프로젝트 기간 계산 (주 단위)
 */
function calculateWeeks(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.ceil(diffDays / 7);
}

module.exports = {
    generateProjectPlan
};
