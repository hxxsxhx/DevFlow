/**
 * OpenAI GPT API 서비스
 * Git diff를 분석하여 자연어로 요약
 */

const OpenAI = require('openai');

/**
 * Git diff를 GPT로 요약하는 함수
 * @param {string} gitDiff - Git diff 텍스트
 * @param {Array<string>} changedFiles - 변경된 파일 목록
 * @param {string} apiKey - OpenAI API Key (선택사항, 없으면 환경변수 사용)
 * @returns {Promise<string>} - GPT가 생성한 요약 텍스트
 */
async function summarizeCodeChange(gitDiff, changedFiles, apiKey = null) {
    try {
        // API 키 확인 (파라미터 > 환경변수)
        const key = apiKey || process.env.OPENAI_API_KEY;

        if (!key) {
            throw new Error('OpenAI API Key가 설정되지 않았습니다.');
        }

        // OpenAI 클라이언트 초기화
        const openai = new OpenAI({ apiKey: key });

        // 프롬프트 생성
        const prompt = createPrompt(gitDiff, changedFiles);

        // GPT API 호출
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',  // 비용 절감을 위해 mini 모델 사용
            messages: [
                {
                    role: 'system',
                    content: '당신은 개발자의 코드 변경 내용을 분석하고 간결하게 요약하는 AI 어시스턴트입니다.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: 500,
            temperature: 0.7
        });

        // 응답 추출
        const summary = response.choices[0].message.content;
        return summary.trim();

    } catch (error) {
        // OpenAI API 오류 처리
        if (error.status === 401) {
            throw new Error('OpenAI API Key가 유효하지 않습니다.');
        } else if (error.status === 429) {
            throw new Error('OpenAI API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.');
        } else if (error.code === 'ENOTFOUND') {
            throw new Error('OpenAI API 서버에 연결할 수 없습니다. 인터넷 연결을 확인해주세요.');
        } else {
            throw new Error('GPT 요약 생성 실패: ' + error.message);
        }
    }
}

/**
 * GPT 프롬프트 생성 함수
 * @param {string} gitDiff - Git diff 텍스트
 * @param {Array<string>} changedFiles - 변경된 파일 목록
 * @returns {string} - 생성된 프롬프트
 */
function createPrompt(gitDiff, changedFiles) {
    return `
아래 Git diff를 보고, 개발자가 어떤 작업을 했는지 요약해주세요.

**변경된 파일:**
${changedFiles.join('\n')}

**요약 형식:**
1. 주요 변경 내용 (2-3줄로 간단히)
2. 카테고리: 다음 중 하나를 정확히 선택
   - ✨ Feature (기능 추가)
   - 🐛 Bug Fix (버그 수정)
   - 🔧 Refactor (코드 개선)
   - 📝 Docs (문서화)
   - ⚙️ Config (설정/환경)
3. 다음 작업 (선택 사항)

**Git Diff:**
\`\`\`
${gitDiff}
\`\`\`

**응답 예시:**
1. 주요 변경 내용: Notion API 연동을 위한 서비스 레이어 추가
2. 카테고리: ✨ Feature
3. 다음 작업: 프론트엔드에서 API 호출 테스트

한국어로 답변해주세요. 카테고리는 반드시 위 5가지 중 하나를 정확히 사용하세요.
    `.trim();
}

/**
 * GPT API 상태 확인 (헬스 체크)
 * @param {string} apiKey - OpenAI API Key
 * @returns {Promise<boolean>}
 */
async function checkGptApiHealth(apiKey = null) {
    try {
        const key = apiKey || process.env.OPENAI_API_KEY;

        if (!key) {
            return false;
        }

        const openai = new OpenAI({ apiKey: key });

        // 간단한 테스트 요청
        await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: 'Hello' }],
            max_tokens: 5
        });

        return true;
    } catch (error) {
        return false;
    }
}

/**
 * 코드 리뷰 생성 함수 (전체 파일 코드 기반) - 병렬 처리
 * @param {string} gitDiff - Git diff 텍스트
 * @param {Array<string>} changedFiles - 변경된 파일 목록
 * @param {Object} fileContents - 파일별 전체 코드 { 'file.js': 'code...' }
 * @param {string} apiKey - OpenAI API Key
 * @returns {Promise<Object>} - 파일별 리뷰 결과
 */
async function generateCodeReview(gitDiff, changedFiles, fileContents, apiKey = null) {
    try {
        const key = apiKey || process.env.OPENAI_API_KEY;
        if (!key) {
            throw new Error('OpenAI API Key가 설정되지 않았습니다.');
        }

        const openai = new OpenAI({ apiKey: key });

        // 각 파일별 리뷰 Promise 생성 (병렬 처리)
        const reviewPromises = changedFiles.map(async (file) => {
            const fullCode = fileContents[file];

            if (!fullCode) {
                return {
                    file: file,
                    review: {
                        error: '파일 내용을 읽을 수 없습니다.'
                    }
                };
            }

            try {
                // 파일별 리뷰 프롬프트
                const prompt = createCodeReviewPrompt(file, fullCode, gitDiff);

                // GPT API 호출
                const response = await openai.chat.completions.create({
                    model: 'gpt-4o-mini',
                    messages: [
                        {
                            role: 'system',
                            content: '당신은 시니어 개발자이자 코드 리뷰어입니다. 코드의 품질, 보안, 성능, 가독성을 분석하고 구체적인 개선 방안을 제시합니다.'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    max_tokens: 1500,
                    temperature: 0.7
                });

                const review = response.choices[0].message.content;
                return {
                    file: file,
                    review: parseCodeReview(review)
                };
            } catch (fileError) {
                console.error(`파일 ${file} 리뷰 실패:`, fileError.message);
                return {
                    file: file,
                    review: {
                        error: `리뷰 생성 실패: ${fileError.message}`
                    }
                };
            }
        });

        // 모든 리뷰를 병렬로 실행
        console.log(`${changedFiles.length}개 파일 리뷰를 병렬로 처리 중...`);
        const results = await Promise.all(reviewPromises);

        // 결과를 객체로 변환
        const reviews = {};
        results.forEach(result => {
            reviews[result.file] = result.review;
        });

        console.log(`${changedFiles.length}개 파일 리뷰 완료`);
        return reviews;

    } catch (error) {
        if (error.status === 401) {
            throw new Error('OpenAI API Key가 유효하지 않습니다.');
        } else if (error.status === 429) {
            throw new Error('OpenAI API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.');
        } else {
            throw new Error('코드 리뷰 생성 실패: ' + error.message);
        }
    }
}

/**
 * 코드 리뷰 프롬프트 생성
 */
function createCodeReviewPrompt(fileName, fullCode, gitDiff) {
    return `
다음 파일의 코드를 리뷰해주세요:

**파일명:** ${fileName}

**전체 코드:**
\`\`\`
${fullCode}
\`\`\`

**최근 변경 사항 (Git Diff):**
\`\`\`
${gitDiff}
\`\`\`

**리뷰 형식:**

## ✅ 잘한 점
- 코드 품질이 좋은 부분을 구체적으로 설명

## ⚠️ 개선 제안
- 성능, 가독성, 유지보수성 측면에서 개선할 점
- 각 항목마다 구체적인 코드 예시 제공

## 🐛 잠재적 버그
- 발생 가능한 버그나 예외 처리 누락
- 엣지 케이스 고려

## 🔒 보안 이슈
- SQL Injection, XSS, CSRF 등 보안 취약점
- 민감 정보 노출 위험

## 📚 학습 자료
- 개선을 위해 참고할만한 문서나 베스트 프랙티스

각 섹션은 구체적이고 실행 가능한 조언으로 작성해주세요.
한국어로 답변해주세요.
    `.trim();
}

/**
 * GPT 응답을 파싱하여 구조화
 */
function parseCodeReview(reviewText) {
    const sections = {
        goodPoints: '',
        improvements: '',
        potentialBugs: '',
        securityIssues: '',
        learningResources: ''
    };

    try {
        // ✅ 잘한 점
        const goodMatch = reviewText.match(/##\s*✅\s*잘한 점\s*([\s\S]*?)(?=##|$)/i);
        if (goodMatch) sections.goodPoints = goodMatch[1].trim();

        // ⚠️ 개선 제안
        const improvementsMatch = reviewText.match(/##\s*⚠️\s*개선 제안\s*([\s\S]*?)(?=##|$)/i);
        if (improvementsMatch) sections.improvements = improvementsMatch[1].trim();

        // 🐛 잠재적 버그
        const bugsMatch = reviewText.match(/##\s*🐛\s*잠재적 버그\s*([\s\S]*?)(?=##|$)/i);
        if (bugsMatch) sections.potentialBugs = bugsMatch[1].trim();

        // 🔒 보안 이슈
        const securityMatch = reviewText.match(/##\s*🔒\s*보안 이슈\s*([\s\S]*?)(?=##|$)/i);
        if (securityMatch) sections.securityIssues = securityMatch[1].trim();

        // 📚 학습 자료
        const learningMatch = reviewText.match(/##\s*📚\s*학습 자료\s*([\s\S]*?)(?=##|$)/i);
        if (learningMatch) sections.learningResources = learningMatch[1].trim();

        // 원본 텍스트도 함께 반환
        sections.rawText = reviewText;

    } catch (error) {
        console.error('코드 리뷰 파싱 오류:', error);
        sections.rawText = reviewText;
    }

    return sections;
}

module.exports = {
    summarizeCodeChange,
    checkGptApiHealth,
    generateCodeReview
};
