/**
 * Notion 관련 API 라우터
 * 개발 로그를 Notion에 저장하고 조회하는 API
 */

var express = require('express');
var router = express.Router();
const notionService = require('../services/notionService');

/**
 * POST /api/notion-sync
 * 개발 로그를 Notion에 저장하는 API
 *
 * Request Body:
 * {
 *   "title": "GPT API 연동 완료",
 *   "git_diff": "diff --git a/file.js...",
 *   "ai_summary": "GPT API를 추가했습니다...",
 *   "changed_files": ["file1.js", "file2.vue"],
 *   "code_reviews": { "file.js": { goodPoints: "...", improvements: "..." } } (선택사항),
 *   "notion_api_key": "secret_xxxxx" (선택사항),
 *   "notion_database_id": "xxxxx" (선택사항)
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "notion_page_id": "xxxxx",
 *   "notion_page_url": "https://www.notion.so/xxxxx",
 *   "message": "개발 로그가 Notion에 저장되었습니다."
 * }
 */
router.post('/notion-sync', async function(req, res, next) {
    try {
        const {
            title,
            git_diff,
            ai_summary,
            changed_files,
            code_reviews,
            notion_api_key,
            notion_database_id
        } = req.body;

        // 필수 파라미터 검증
        if (!title) {
            return res.status(400).json({
                success: false,
                message: 'title은 필수 파라미터입니다.'
            });
        }

        if (!git_diff) {
            return res.status(400).json({
                success: false,
                message: 'git_diff는 필수 파라미터입니다.'
            });
        }

        if (!ai_summary) {
            return res.status(400).json({
                success: false,
                message: 'ai_summary는 필수 파라미터입니다.'
            });
        }

        if (!changed_files || !Array.isArray(changed_files)) {
            return res.status(400).json({
                success: false,
                message: 'changed_files는 배열이어야 합니다.'
            });
        }

        // Notion에 개발 로그 저장
        console.log('Notion에 개발 로그 저장 시작...');
        const result = await notionService.createDevLog(
            title,
            git_diff,
            ai_summary,
            changed_files,
            notion_api_key,
            notion_database_id,
            code_reviews  // 코드 리뷰 추가 (선택사항)
        );
        console.log('Notion 저장 완료:', result.page_id);

        // 성공 응답
        res.json({
            success: true,
            notion_page_id: result.page_id,
            notion_page_url: result.page_url,
            created_time: result.created_time,
            message: '개발 로그가 Notion에 저장되었습니다.'
        });

    } catch (error) {
        console.error('Notion 저장 에러:', error);

        // 사용자 친화적인 에러 메시지 반환
        let errorMessage = 'Notion 저장 중 오류가 발생했습니다.';
        let statusCode = 500;

        if (error.message.includes('API Key가 설정되지 않았습니다')) {
            errorMessage = 'Notion API Key가 설정되지 않았습니다. 설정 페이지에서 API Key를 등록해주세요.';
            statusCode = 400;
        } else if (error.message.includes('Database ID가 설정되지 않았습니다')) {
            errorMessage = 'Notion Database ID가 설정되지 않았습니다. 설정 페이지에서 Database ID를 등록해주세요.';
            statusCode = 400;
        } else if (error.message.includes('API Key가 유효하지 않습니다')) {
            errorMessage = 'Notion API Key가 유효하지 않습니다. API Key를 확인해주세요.';
            statusCode = 401;
        } else if (error.message.includes('Database를 찾을 수 없습니다')) {
            errorMessage = 'Notion Database를 찾을 수 없습니다. Database ID와 권한을 확인해주세요.';
            statusCode = 404;
        } else if (error.message.includes('Database 구조가 올바르지 않습니다')) {
            errorMessage = 'Notion Database 구조가 올바르지 않습니다. 필수 속성(Name, Date, Files Changed, Category)을 확인해주세요.';
            statusCode = 400;
        } else if (error.message.includes('요청 한도를 초과')) {
            errorMessage = 'Notion API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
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
 * GET /api/notion-logs
 * Notion에서 최근 개발 로그 목록 조회
 *
 * Query Parameters:
 * - limit: 조회할 로그 개수 (기본값: 10)
 * - notion_api_key: Notion API Key (선택사항)
 * - notion_database_id: Notion Database ID (선택사항)
 *
 * Response:
 * {
 *   "success": true,
 *   "logs": [
 *     {
 *       "id": "page_id",
 *       "url": "https://www.notion.so/...",
 *       "title": "GPT API 연동 완료",
 *       "date": "2025-01-15T10:30:00.000Z",
 *       "files_changed": 5,
 *       "category": "백엔드 API"
 *     }
 *   ],
 *   "count": 10
 * }
 */
router.get('/notion-logs', async function(req, res, next) {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const notion_api_key = req.query.notion_api_key;
        const notion_database_id = req.query.notion_database_id;

        // 로그 조회
        console.log(`Notion에서 최근 ${limit}개 로그 조회 중...`);
        const logs = await notionService.getRecentLogs(
            limit,
            notion_api_key,
            notion_database_id
        );
        console.log(`${logs.length}개 로그 조회 완료`);

        // 성공 응답
        res.json({
            success: true,
            logs: logs,
            count: logs.length
        });

    } catch (error) {
        console.error('Notion 로그 조회 에러:', error);
        res.status(500).json({
            success: false,
            message: 'Notion 로그 조회 중 오류가 발생했습니다.',
            error: error.message
        });
    }
});

/**
 * GET /api/notion-health
 * Notion API 상태 확인
 */
router.get('/notion-health', async function(req, res, next) {
    try {
        const notion_api_key = req.query.notion_api_key || process.env.NOTION_API_KEY;
        const notion_database_id = req.query.notion_database_id || process.env.NOTION_DATABASE_ID;

        if (!notion_api_key || !notion_database_id) {
            return res.json({
                success: false,
                message: 'Notion API Key 또는 Database ID가 설정되지 않았습니다.'
            });
        }

        const isHealthy = await notionService.checkNotionApiHealth(
            notion_api_key,
            notion_database_id
        );

        if (isHealthy) {
            res.json({
                success: true,
                message: 'Notion API가 정상 작동 중입니다.',
                api_healthy: true
            });
        } else {
            res.json({
                success: false,
                message: 'Notion API에 접근할 수 없습니다. API Key와 Database ID를 확인해주세요.',
                api_healthy: false
            });
        }

    } catch (error) {
        console.error('Notion 헬스 체크 에러:', error);
        res.status(500).json({
            success: false,
            message: 'Notion API 상태 확인 중 오류가 발생했습니다.',
            error: error.message
        });
    }
});

/**
 * GET /api/notion-stats
 * Notion에서 프로젝트 통계 조회
 *
 * Query Parameters:
 * - notion_api_key: Notion API Key (선택사항)
 * - notion_database_id: Notion Database ID (선택사항)
 *
 * Response:
 * {
 *   "success": true,
 *   "stats": {
 *     "in_progress": 15,  // 진행 중인 작업
 *     "completed": 8,     // 완료된 작업
 *     "total": 23,        // 전체 작업
 *     "completion_rate": 35  // 완료율 (%)
 *   }
 * }
 */
router.get('/notion-stats', async function(req, res, next) {
    try {
        const notion_api_key = req.query.notion_api_key;
        const notion_database_id = req.query.notion_database_id;

        console.log('Notion에서 프로젝트 통계 조회 중...');
        const stats = await notionService.getProjectStats(
            notion_api_key,
            notion_database_id
        );
        console.log('프로젝트 통계 조회 완료:', stats);

        res.json({
            success: true,
            stats: stats
        });

    } catch (error) {
        console.error('Notion 통계 조회 에러:', error);
        res.status(500).json({
            success: false,
            message: 'Notion 통계 조회 중 오류가 발생했습니다.',
            error: error.message
        });
    }
});

module.exports = router;
