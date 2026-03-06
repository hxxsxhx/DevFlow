var express = require('express');
var router = express.Router();
const pmService = require('../services/pmService');

/**
 * POST /api/pm/generate-plan
 * AI를 사용하여 프로젝트 계획서를 생성하고 Notion에 저장
 */
router.post('/pm/generate-plan', async (req, res) => {
    try {
        const { project_plan, openai_api_key, notion_api_key, notion_database_id } = req.body;

        // API Key fallback: 요청 값 우선, 없으면 .env 사용
        const finalOpenaiKey = openai_api_key || process.env.OPENAI_API_KEY;
        const finalNotionKey = notion_api_key || process.env.NOTION_API_KEY;
        const finalNotionDbId = notion_database_id || process.env.NOTION_PM_DATABASE_ID;

        if (!project_plan || !finalOpenaiKey || !finalNotionKey || !finalNotionDbId) {
            return res.status(400).json({
                success: false,
                message: '필수 파라미터가 누락되었습니다. (프로젝트 계획, OpenAI API Key, Notion API Key, PM Database ID)'
            });
        }

        // AI를 사용하여 프로젝트 계획 생성
        const result = await pmService.generateProjectPlan(
            project_plan,
            finalOpenaiKey,
            finalNotionKey,
            finalNotionDbId
        );

        res.json({
            success: true,
            message: '프로젝트 계획서가 성공적으로 생성되었습니다.',
            notion_url: result.notion_url,
            total_pages: result.total_pages,
            weeks_count: result.weeks_count
        });

    } catch (error) {
        console.error('PM Plan Generation Error:', error);
        res.status(500).json({
            success: false,
            message: error.message || '프로젝트 계획서 생성 중 오류가 발생했습니다.'
        });
    }
});

module.exports = router;
