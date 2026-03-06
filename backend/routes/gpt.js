/**
 * GPT 관련 API 라우터
 * Git diff를 GPT로 요약하는 API
 */

var express = require('express');
var router = express.Router();
const gptService = require('../services/gptService');
const gitService = require('../services/gitService');

/**
 * POST /api/gpt-summary
 * Git diff를 GPT로 요약하는 API
 *
 * Request Body:
 * {
 *   "git_diff": "diff --git a/file.js...",
 *   "changed_files": ["file1.js", "file2.vue"],
 *   "openai_api_key": "sk-xxxxx" (선택사항, 없으면 환경변수 사용)
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "ai_summary": "사용자 로그인 API 추가\n\n주요 변경: ..."
 * }
 */
router.post('/gpt-summary', async function(req, res, next) {
    try {
        const { git_diff, changed_files, openai_api_key } = req.body;

        // 필수 파라미터 검증
        if (!git_diff || !changed_files) {
            return res.status(400).json({
                success: false,
                message: 'git_diff와 changed_files는 필수 파라미터입니다.'
            });
        }

        if (!Array.isArray(changed_files)) {
            return res.status(400).json({
                success: false,
                message: 'changed_files는 배열이어야 합니다.'
            });
        }

        // Git diff가 비어있는 경우
        if (!git_diff.trim()) {
            return res.json({
                success: true,
                ai_summary: '변경 사항이 없습니다.',
                is_empty: true
            });
        }

        // GPT로 요약 생성
        console.log('GPT 요약 생성 시작...');
        const summary = await gptService.summarizeCodeChange(
            git_diff,
            changed_files,
            openai_api_key
        );
        console.log('GPT 요약 생성 완료');

        // 성공 응답
        res.json({
            success: true,
            ai_summary: summary,
            changed_files: changed_files,
            file_count: changed_files.length
        });

    } catch (error) {
        console.error('GPT 요약 생성 에러:', error);

        // 사용자 친화적인 에러 메시지 반환
        let errorMessage = 'GPT 요약 생성 중 오류가 발생했습니다.';
        let statusCode = 500;

        if (error.message.includes('API Key가 설정되지 않았습니다')) {
            errorMessage = 'OpenAI API Key가 설정되지 않았습니다. 설정 페이지에서 API Key를 등록해주세요.';
            statusCode = 400;
        } else if (error.message.includes('API Key가 유효하지 않습니다')) {
            errorMessage = 'OpenAI API Key가 유효하지 않습니다. API Key를 확인해주세요.';
            statusCode = 401;
        } else if (error.message.includes('요청 한도를 초과')) {
            errorMessage = 'OpenAI API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
            statusCode = 429;
        }

        res.status(statusCode).json({
            success: false,
            message: errorMessage,
            error: error.message
        });
    }
});

/**
 * GET /api/gpt-health
 * GPT API 상태 확인 (선택 기능)
 */
router.get('/gpt-health', async function(req, res, next) {
    try {
        const apiKey = req.query.api_key || process.env.OPENAI_API_KEY;

        if (!apiKey) {
            return res.json({
                success: false,
                message: 'OpenAI API Key가 설정되지 않았습니다.'
            });
        }

        const isHealthy = await gptService.checkGptApiHealth(apiKey);

        if (isHealthy) {
            res.json({
                success: true,
                message: 'OpenAI API가 정상 작동 중입니다.',
                api_healthy: true
            });
        } else {
            res.json({
                success: false,
                message: 'OpenAI API에 접근할 수 없습니다.',
                api_healthy: false
            });
        }

    } catch (error) {
        console.error('GPT 헬스 체크 에러:', error);
        res.status(500).json({
            success: false,
            message: 'GPT API 상태 확인 중 오류가 발생했습니다.',
            error: error.message
        });
    }
});

/**
 * POST /api/code-review
 * Git 변경사항에 대한 AI 코드 리뷰 생성
 *
 * Request Body:
 * {
 *   "git_diff": "diff --git...",
 *   "changed_files": ["file.js"],
 *   "openai_api_key": "sk-xxxxx" (선택)
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "reviews": {
 *     "file.js": {
 *       "goodPoints": "...",
 *       "improvements": "...",
 *       "potentialBugs": "...",
 *       "securityIssues": "...",
 *       "learningResources": "..."
 *     }
 *   }
 * }
 */
router.post('/code-review', async function(req, res, next) {
    try {
        const { git_diff, changed_files, openai_api_key } = req.body;

        // 필수 파라미터 검증
        if (!git_diff || !changed_files) {
            return res.status(400).json({
                success: false,
                message: 'git_diff와 changed_files는 필수 파라미터입니다.'
            });
        }

        if (!Array.isArray(changed_files) || changed_files.length === 0) {
            return res.status(400).json({
                success: false,
                message: '변경된 파일이 없습니다.'
            });
        }

        // Git diff가 비어있는 경우
        if (!git_diff.trim()) {
            return res.json({
                success: true,
                reviews: {},
                message: '변경 사항이 없습니다.'
            });
        }

        // 변경된 파일들의 전체 내용 읽기
        console.log('파일 내용 읽기 시작...');
        const fileContents = await gitService.getFileContents(changed_files);
        console.log('파일 내용 읽기 완료');

        // GPT로 코드 리뷰 생성
        console.log('코드 리뷰 생성 시작...');
        const reviews = await gptService.generateCodeReview(
            git_diff,
            changed_files,
            fileContents,
            openai_api_key
        );
        console.log('코드 리뷰 생성 완료');

        // 성공 응답
        res.json({
            success: true,
            reviews: reviews,
            file_count: changed_files.length
        });

    } catch (error) {
        console.error('코드 리뷰 생성 에러:', error);

        let errorMessage = '코드 리뷰 생성 중 오류가 발생했습니다.';
        let statusCode = 500;

        if (error.message.includes('API Key가 설정되지 않았습니다')) {
            errorMessage = 'OpenAI API Key가 설정되지 않았습니다. 설정 페이지에서 API Key를 등록해주세요.';
            statusCode = 400;
        } else if (error.message.includes('API Key가 유효하지 않습니다')) {
            errorMessage = 'OpenAI API Key가 유효하지 않습니다. API Key를 확인해주세요.';
            statusCode = 401;
        } else if (error.message.includes('요청 한도를 초과')) {
            errorMessage = 'OpenAI API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
            statusCode = 429;
        }

        res.status(statusCode).json({
            success: false,
            message: errorMessage,
            error: error.message
        });
    }
});

module.exports = router;
