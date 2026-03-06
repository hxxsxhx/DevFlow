/**
 * Notion API 서비스
 * 개발 로그를 Notion 데이터베이스에 저장
 */

const { Client } = require('@notionhq/client');

/**
 * AI 요약에서 카테고리 추출
 * @param {string} aiSummary - GPT 요약 내용
 * @returns {string} - 추출된 카테고리
 */
function extractCategory(aiSummary) {
    const categories = [
        '✨ Feature',
        '🐛 Bug Fix',
        '🔧 Refactor',
        '📝 Docs',
        '⚙️ Config'
    ];

    // AI 요약에서 "카테고리:" 또는 "2." 다음에 오는 카테고리 찾기
    for (const category of categories) {
        if (aiSummary.includes(category)) {
            return category;
        }
    }

    // 카테고리를 찾지 못한 경우 기본값
    return '✨ Feature';
}

/**
 * AI 요약 파싱 (주요 변경 내용, 다음 작업 추출)
 * @param {string} aiSummary - GPT 요약 내용
 * @returns {Object} - { mainContent: string, nextSteps: string|null }
 */
function parseSummary(aiSummary) {
    // "1. 주요 변경 내용:" 또는 "1." 다음 내용 추출
    const mainContentMatch = aiSummary.match(/1\.\s*(?:주요 변경 내용:\s*)?(.*?)(?=\n2\.|$)/s);
    const mainContent = mainContentMatch ? mainContentMatch[1].trim() : aiSummary.split('\n')[0];

    // "3. 다음 작업:" 또는 "3." 다음 내용 추출
    const nextStepsMatch = aiSummary.match(/3\.\s*(?:다음 작업:\s*)?(.*?)$/s);
    const nextSteps = nextStepsMatch ? nextStepsMatch[1].trim() : null;

    return {
        mainContent: mainContent || '변경 내용을 확인해주세요.',
        nextSteps: nextSteps && nextSteps.length > 3 ? nextSteps : null
    };
}

/**
 * 코드 리뷰 블록 생성
 * @param {Object} codeReviews - 파일별 코드 리뷰 { 'file.js': { goodPoints, improvements, ... } }
 * @returns {Array} - Notion 블록 배열
 */
function createCodeReviewBlocks(codeReviews) {
    const blocks = [];

    // 코드 리뷰 섹션 헤더
    blocks.push(
        {
            object: 'block',
            type: 'heading_2',
            heading_2: {
                rich_text: [
                    {
                        type: 'text',
                        text: {
                            content: '🤖 AI 코드 리뷰'
                        }
                    }
                ],
                color: 'purple'
            }
        },
        {
            object: 'block',
            type: 'divider',
            divider: {}
        }
    );

    // 각 파일별 리뷰
    for (const [fileName, review] of Object.entries(codeReviews)) {
        // 파일에 에러가 있는 경우
        if (review.error) {
            blocks.push({
                object: 'block',
                type: 'callout',
                callout: {
                    icon: { emoji: '⚠️' },
                    rich_text: [
                        {
                            type: 'text',
                            text: {
                                content: `${fileName}: ${review.error}`
                            }
                        }
                    ],
                    color: 'red_background'
                }
            });
            continue;
        }

        // 파일 이름 (Heading 3)
        blocks.push({
            object: 'block',
            type: 'heading_3',
            heading_3: {
                rich_text: [
                    {
                        type: 'text',
                        text: {
                            content: `🎯 ${fileName}`
                        }
                    }
                ]
            }
        });

        // Toggle: 잘한 점 (✅)
        if (review.goodPoints && review.goodPoints.trim()) {
            blocks.push({
                object: 'block',
                type: 'toggle',
                toggle: {
                    rich_text: [
                        {
                            type: 'text',
                            text: {
                                content: '✅ 잘한 점'
                            },
                            annotations: {
                                bold: true
                            }
                        }
                    ],
                    color: 'green_background',
                    children: [
                        {
                            object: 'block',
                            type: 'paragraph',
                            paragraph: {
                                rich_text: [
                                    {
                                        type: 'text',
                                        text: {
                                            content: review.goodPoints.substring(0, 2000)
                                        }
                                    }
                                ]
                            }
                        }
                    ]
                }
            });
        }

        // Toggle: 개선 제안 (⚠️)
        if (review.improvements && review.improvements.trim()) {
            blocks.push({
                object: 'block',
                type: 'toggle',
                toggle: {
                    rich_text: [
                        {
                            type: 'text',
                            text: {
                                content: '⚠️ 개선 제안'
                            },
                            annotations: {
                                bold: true
                            }
                        }
                    ],
                    color: 'yellow_background',
                    children: [
                        {
                            object: 'block',
                            type: 'paragraph',
                            paragraph: {
                                rich_text: [
                                    {
                                        type: 'text',
                                        text: {
                                            content: review.improvements.substring(0, 2000)
                                        }
                                    }
                                ]
                            }
                        }
                    ]
                }
            });
        }

        // Toggle: 잠재적 버그 (🐛)
        if (review.potentialBugs && review.potentialBugs.trim()) {
            blocks.push({
                object: 'block',
                type: 'toggle',
                toggle: {
                    rich_text: [
                        {
                            type: 'text',
                            text: {
                                content: '🐛 잠재적 버그'
                            },
                            annotations: {
                                bold: true
                            }
                        }
                    ],
                    color: 'orange_background',
                    children: [
                        {
                            object: 'block',
                            type: 'paragraph',
                            paragraph: {
                                rich_text: [
                                    {
                                        type: 'text',
                                        text: {
                                            content: review.potentialBugs.substring(0, 2000)
                                        }
                                    }
                                ]
                            }
                        }
                    ]
                }
            });
        }

        // Toggle: 보안 이슈 (🔒)
        if (review.securityIssues && review.securityIssues.trim()) {
            blocks.push({
                object: 'block',
                type: 'toggle',
                toggle: {
                    rich_text: [
                        {
                            type: 'text',
                            text: {
                                content: '🔒 보안 이슈'
                            },
                            annotations: {
                                bold: true
                            }
                        }
                    ],
                    color: 'red_background',
                    children: [
                        {
                            object: 'block',
                            type: 'paragraph',
                            paragraph: {
                                rich_text: [
                                    {
                                        type: 'text',
                                        text: {
                                            content: review.securityIssues.substring(0, 2000)
                                        }
                                    }
                                ]
                            }
                        }
                    ]
                }
            });
        }

        // Toggle: 학습 자료 (📚)
        if (review.learningResources && review.learningResources.trim()) {
            blocks.push({
                object: 'block',
                type: 'toggle',
                toggle: {
                    rich_text: [
                        {
                            type: 'text',
                            text: {
                                content: '📚 학습 자료'
                            },
                            annotations: {
                                bold: true
                            }
                        }
                    ],
                    color: 'blue_background',
                    children: [
                        {
                            object: 'block',
                            type: 'paragraph',
                            paragraph: {
                                rich_text: [
                                    {
                                        type: 'text',
                                        text: {
                                            content: review.learningResources.substring(0, 2000)
                                        }
                                    }
                                ]
                            }
                        }
                    ]
                }
            });
        }

        // 파일 구분선
        blocks.push({
            object: 'block',
            type: 'divider',
            divider: {}
        });
    }

    return blocks;
}

/**
 * 개발 로그를 Notion에 저장하는 함수
 * @param {string} title - 로그 제목
 * @param {string} gitDiff - Git diff 내용
 * @param {string} aiSummary - GPT 요약 내용
 * @param {Array<string>} changedFiles - 변경된 파일 목록
 * @param {string} apiKey - Notion API Key (선택사항, 없으면 환경변수 사용)
 * @param {string} databaseId - Notion Database ID (선택사항, 없으면 환경변수 사용)
 * @param {Object} codeReviews - 코드 리뷰 결과 (선택사항, 파일별 리뷰)
 * @returns {Promise<Object>} - 생성된 Notion 페이지 정보
 */
async function createDevLog(title, gitDiff, aiSummary, changedFiles, apiKey = null, databaseId = null, codeReviews = null) {
    try {
        // API 키와 데이터베이스 ID 확인
        const key = apiKey || process.env.NOTION_API_KEY;
        const dbId = databaseId || process.env.NOTION_DATABASE_ID;

        if (!key) {
            throw new Error('Notion API Key가 설정되지 않았습니다.');
        }

        if (!dbId) {
            throw new Error('Notion Database ID가 설정되지 않았습니다.');
        }

        // Notion 클라이언트 초기화
        const notion = new Client({ auth: key });

        // 현재 시간 (ISO 8601 형식)
        const now = new Date().toISOString();

        // AI 요약에서 카테고리 추출
        const category = extractCategory(aiSummary);

        // AI 요약 파싱 (주요 변경 내용, 다음 작업 추출)
        const summaryParts = parseSummary(aiSummary);

        // Notion 페이지 생성
        const response = await notion.pages.create({
            parent: { database_id: dbId },
            properties: {
                // 제목 (Title)
                'Name': {
                    title: [
                        {
                            text: {
                                content: title
                            }
                        }
                    ]
                },
                // 작업 날짜 (Date)
                'Date': {
                    date: {
                        start: now
                    }
                },
                // 변경된 파일 수 (Number)
                'Files Changed': {
                    number: changedFiles.length
                },
                // 카테고리 (Select) - AI가 분류한 카테고리
                'Category': {
                    select: {
                        name: category
                    }
                }
            },
            children: [
                // Callout: 주요 변경 내용
                {
                    object: 'block',
                    type: 'callout',
                    callout: {
                        icon: { emoji: '💡' },
                        rich_text: [
                            {
                                type: 'text',
                                text: {
                                    content: summaryParts.mainContent
                                }
                            }
                        ],
                        color: 'blue_background'
                    }
                },
                // Divider
                {
                    object: 'block',
                    type: 'divider',
                    divider: {}
                },
                // 코드 리뷰 (있는 경우에만)
                ...(codeReviews && Object.keys(codeReviews).length > 0 ? createCodeReviewBlocks(codeReviews) : []),
                // 변경된 파일 (Heading 3 + Bulleted List)
                {
                    object: 'block',
                    type: 'heading_3',
                    heading_3: {
                        rich_text: [
                            {
                                type: 'text',
                                text: {
                                    content: `📂 변경된 파일 (${changedFiles.length}개)`
                                }
                            }
                        ]
                    }
                },
                ...changedFiles.map(file => ({
                    object: 'block',
                    type: 'bulleted_list_item',
                    bulleted_list_item: {
                        rich_text: [
                            {
                                type: 'text',
                                text: {
                                    content: file,
                                    link: null
                                },
                                annotations: {
                                    code: true
                                }
                            }
                        ]
                    }
                })),
                // Divider
                {
                    object: 'block',
                    type: 'divider',
                    divider: {}
                },
                // 다음 작업 (있는 경우에만)
                ...(summaryParts.nextSteps ? [
                    {
                        object: 'block',
                        type: 'heading_3',
                        heading_3: {
                            rich_text: [
                                {
                                    type: 'text',
                                    text: {
                                        content: '🎯 다음 작업'
                                    }
                                }
                            ]
                        }
                    },
                    {
                        object: 'block',
                        type: 'quote',
                        quote: {
                            rich_text: [
                                {
                                    type: 'text',
                                    text: {
                                        content: summaryParts.nextSteps
                                    }
                                }
                            ]
                        }
                    },
                    {
                        object: 'block',
                        type: 'divider',
                        divider: {}
                    }
                ] : []),
                // Git Diff (Toggle로 숨기기)
                {
                    object: 'block',
                    type: 'toggle',
                    toggle: {
                        rich_text: [
                            {
                                type: 'text',
                                text: {
                                    content: '🔄 Git Diff 보기'
                                },
                                annotations: {
                                    bold: true
                                }
                            }
                        ],
                        children: [
                            {
                                object: 'block',
                                type: 'code',
                                code: {
                                    rich_text: [
                                        {
                                            type: 'text',
                                            text: {
                                                content: gitDiff.substring(0, 2000)
                                            }
                                        }
                                    ],
                                    language: 'diff'
                                }
                            }
                        ]
                    }
                }
            ]
        });

        return {
            page_id: response.id,
            page_url: response.url,
            created_time: response.created_time
        };

    } catch (error) {
        // Notion API 오류 처리
        if (error.code === 'unauthorized') {
            throw new Error('Notion API Key가 유효하지 않습니다.');
        } else if (error.code === 'object_not_found') {
            throw new Error('Notion Database를 찾을 수 없습니다. Database ID를 확인해주세요.');
        } else if (error.code === 'validation_error') {
            throw new Error('Notion Database 구조가 올바르지 않습니다. 필수 속성(Name, Date, Files Changed, Category)을 확인해주세요.');
        } else if (error.code === 'rate_limited') {
            throw new Error('Notion API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.');
        } else {
            throw new Error('Notion 저장 실패: ' + error.message);
        }
    }
}

/**
 * Notion 데이터베이스에서 최근 개발 로그 조회
 * @param {number} limit - 조회할 로그 개수 (기본값: 10)
 * @param {string} apiKey - Notion API Key (선택사항)
 * @param {string} databaseId - Notion Database ID (선택사항)
 * @returns {Promise<Array>} - 개발 로그 목록
 */
async function getRecentLogs(limit = 10, apiKey = null, databaseId = null) {
    try {
        const key = apiKey || process.env.NOTION_API_KEY;
        let dbId = databaseId || process.env.NOTION_DATABASE_ID;

        if (!key || !dbId) {
            throw new Error('Notion API Key 또는 Database ID가 설정되지 않았습니다.');
        }

        const notion = new Client({ auth: key });

        // 하이픈 제거 (UUID 형식 정규화)
        dbId = dbId.replace(/-/g, '');

        // 하이픈 포함 버전도 준비 (8-4-4-4-12 형식)
        const dbIdWithHyphens = dbId.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, '$1-$2-$3-$4-$5');

        console.log(`데이터베이스 ID로 직접 조회 시도: ${dbIdWithHyphens}`);

        // Notion SDK로 데이터베이스 쿼리
        try {
            const response = await notion.databases.query({
                database_id: dbIdWithHyphens,
                sorts: [
                    {
                        property: 'Date',
                        direction: 'descending'
                    }
                ],
                page_size: limit
            });

            console.log(`${response.results?.length || 0}개 로그 조회 완료`);

            // 결과 가공
            const logs = response.results.map(page => ({
                id: page.id,
                url: page.url,
                title: page.properties['Name']?.title?.[0]?.text?.content || '제목 없음',
                date: page.properties.Date?.date?.start || null,
                files_changed: page.properties['Files Changed']?.number || 0,
                category: page.properties.Category?.select?.name || null,
                created_time: page.created_time,
                last_edited_time: page.last_edited_time
            }));

            return logs;

        } catch (queryError) {
            console.error('Database Query 에러:', queryError.message);

            // 만약 database query가 실패하면 search로 대체
            console.log('Search API로 대체 시도...');

            const searchResponse = await notion.search({
                filter: {
                    value: 'page',
                    property: 'object'
                },
                sort: {
                    direction: 'descending',
                    timestamp: 'last_edited_time'
                },
                page_size: 100
            });

            console.log(`Search로 ${searchResponse.results.length}개 페이지 발견`);

            // 디버깅: 모든 페이지의 parent 정보 출력
            searchResponse.results.forEach((page, idx) => {
                console.log(`페이지 ${idx + 1}:`, {
                    title: page.properties?.['Name']?.title?.[0]?.text?.content || '제목없음',
                    parentType: page.parent?.type,
                    parentDbId: page.parent?.database_id,
                    targetDbId: dbId
                });
            });

            // 해당 데이터베이스의 페이지만 필터링
            const pages = searchResponse.results.filter(page => {
                // Notion API v5에서는 data_source_id 또는 database_id 둘 다 가능
                if (page.parent?.type === 'data_source_id' || page.parent?.type === 'database_id') {
                    const parentDbId = page.parent.database_id.replace(/-/g, '');
                    const match = parentDbId === dbId;
                    if (match) {
                        console.log(`✓ 매칭된 페이지: ${page.properties?.['Name']?.title?.[0]?.text?.content || page.id}`);
                    } else {
                        console.log(`✗ 불일치: parent=${parentDbId}, target=${dbId}`);
                    }
                    return match;
                }
                return false;
            }).slice(0, limit);

            console.log(`${pages.length}개 로그 조회 완료`);

            // 결과 가공
            const logs = pages.map(page => ({
                id: page.id,
                url: page.url,
                title: page.properties['Name']?.title?.[0]?.text?.content || '제목 없음',
                date: page.properties.Date?.date?.start || null,
                files_changed: page.properties['Files Changed']?.number || 0,
                category: page.properties.Category?.select?.name || null,
                created_time: page.created_time,
                last_edited_time: page.last_edited_time
            }));

            return logs;
        }

    } catch (error) {
        console.error('Notion 로그 조회 상세 에러:', error);
        throw new Error('Notion 로그 조회 실패: ' + error.message);
    }
}

/**
 * Notion API 상태 확인 (헬스 체크)
 * @param {string} apiKey - Notion API Key
 * @param {string} databaseId - Notion Database ID
 * @returns {Promise<boolean>}
 */
async function checkNotionApiHealth(apiKey = null, databaseId = null) {
    try {
        const key = apiKey || process.env.NOTION_API_KEY;
        const dbId = databaseId || process.env.NOTION_DATABASE_ID;

        if (!key || !dbId) {
            return false;
        }

        const notion = new Client({ auth: key });

        // 데이터베이스 조회 테스트 (v5.1.0에서는 databases.retrieve 유지)
        await notion.databases.retrieve({ database_id: dbId });

        return true;
    } catch (error) {
        return false;
    }
}

/**
 * Notion 데이터베이스에서 프로젝트 통계 조회
 * @param {string} apiKey - Notion API Key (선택사항)
 * @param {string} databaseId - Notion Database ID (선택사항)
 * @returns {Promise<Object>} - { in_progress, completed, total, completion_rate }
 */
async function getProjectStats(apiKey = null, databaseId = null) {
    try {
        const key = apiKey || process.env.NOTION_API_KEY;
        let dbId = databaseId || process.env.NOTION_DATABASE_ID;

        if (!key || !dbId) {
            throw new Error('Notion API Key 또는 Database ID가 설정되지 않았습니다.');
        }

        // Notion Client 초기화
        const notion = new Client({ auth: key });

        // 하이픈 제거 후 다시 추가 (UUID 정규화)
        dbId = dbId.replace(/-/g, '');
        const dbIdWithHyphens = dbId.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, '$1-$2-$3-$4-$5');

        console.log(`프로젝트 통계 조회 시도: ${dbIdWithHyphens}`);

        // Search API로 데이터베이스의 페이지들 조회
        const response = await notion.search({
            filter: {
                value: 'page',
                property: 'object'
            },
            page_size: 100
        });

        // 해당 데이터베이스의 페이지만 필터링
        const pages = response.results.filter(page => {
            if (page.parent?.type === 'database_id') {
                const parentDbId = page.parent.database_id.replace(/-/g, '');
                return parentDbId === dbId;
            }
            return false;
        });

        // Status 속성으로 완료/진행중 카운트
        const total = pages.length;
        let completed = 0;
        let in_progress = 0;

        pages.forEach(page => {
            const status = page.properties?.Status?.select?.name || '';
            if (status.includes('Done') || status.includes('완료') || status.includes('✅')) {
                completed++;
            } else if (status.includes('In Progress') || status.includes('진행') || status.includes('🔄')) {
                in_progress++;
            }
        });

        const completion_rate = total > 0 ? Math.round((completed / total) * 100) : 0;

        return {
            in_progress,
            completed,
            total,
            completion_rate
        };

    } catch (error) {
        console.error('Notion 통계 조회 에러:', error);
        throw new Error('Notion 통계 조회 실패: ' + error.message);
    }
}

module.exports = {
    createDevLog,
    getRecentLogs,
    checkNotionApiHealth,
    getProjectStats
};
