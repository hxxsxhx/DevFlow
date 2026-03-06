/**
 * Git 관련 API 라우터
 * Git diff 추출 및 자동 커밋 API
 */

var express = require('express');
var router = express.Router();
const gitService = require('../services/gitService');

/**
 * POST /api/git-diff
 * Git diff 추출 API
 *
 * Request Body:
 * {
 *   "project_path": "/path/to/project" (선택사항)
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "git_diff": "diff --git a/file.js...",
 *   "changed_files": ["file1.js", "file2.vue"],
 *   "is_empty": false
 * }
 */
router.post('/git-diff', async function(req, res, next) {
    try {
        const { project_path } = req.body;

        // Git 저장소 여부 확인
        const isGitRepo = await gitService.isGitRepository(project_path);
        if (!isGitRepo) {
            return res.status(400).json({
                success: false,
                message: '현재 디렉토리가 Git 저장소가 아닙니다.'
            });
        }

        // Git diff 추출
        const { diff, changedFiles } = await gitService.getGitDiff(project_path);

        // 변경 사항이 없는 경우
        if (changedFiles.length === 0) {
            return res.json({
                success: true,
                git_diff: '',
                changed_files: [],
                files_metadata: [],
                is_empty: true,
                file_count: 0,
                message: '변경 사항이 없습니다.'
            });
        }

        // 파일 메타 정보 가져오기 (라인 수, 크기)
        const filesMetadata = await gitService.getFilesMetadata(changedFiles, project_path);

        // 성공 응답
        res.json({
            success: true,
            git_diff: diff,
            changed_files: changedFiles,
            files_metadata: filesMetadata,
            is_empty: false,
            file_count: changedFiles.length
        });

    } catch (error) {
        console.error('Git diff 추출 에러:', error);
        res.status(500).json({
            success: false,
            message: 'Git diff 추출 중 오류가 발생했습니다.',
            error: error.message
        });
    }
});

/**
 * POST /api/git-commit
 * Git 자동 커밋 API (Notion 저장 후 호출)
 *
 * Request Body:
 * {
 *   "message": "커밋 메시지",
 *   "project_path": "/path/to/project" (선택사항)
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "commit_hash": "abc123...",
 *   "message": "자동 커밋 완료"
 * }
 */
router.post('/git-commit', async function(req, res, next) {
    try {
        const { message, project_path } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: '커밋 메시지가 필요합니다.'
            });
        }

        // Git 저장소 여부 확인
        const isGitRepo = await gitService.isGitRepository(project_path);
        if (!isGitRepo) {
            return res.status(400).json({
                success: false,
                message: '현재 디렉토리가 Git 저장소가 아닙니다.'
            });
        }

        // Git add . 및 commit 실행
        const commitHash = await gitService.commitChanges(message, project_path);

        res.json({
            success: true,
            commit_hash: commitHash,
            message: '변경 사항이 성공적으로 커밋되었습니다.'
        });

    } catch (error) {
        console.error('Git 커밋 에러:', error);
        res.status(500).json({
            success: false,
            message: 'Git 커밋 중 오류가 발생했습니다.',
            error: error.message
        });
    }
});

/**
 * GET /api/git-status
 * Git 저장소 상태 확인 API (선택 기능)
 */
router.get('/git-status', async function(req, res, next) {
    try {
        const isGitRepo = await gitService.isGitRepository();

        if (!isGitRepo) {
            return res.json({
                success: true,
                is_git_repository: false,
                message: '현재 디렉토리가 Git 저장소가 아닙니다.'
            });
        }

        const recentCommits = await gitService.getRecentCommits(5);

        res.json({
            success: true,
            is_git_repository: true,
            recent_commits: recentCommits
        });

    } catch (error) {
        console.error('Git 상태 확인 에러:', error);
        res.status(500).json({
            success: false,
            message: 'Git 상태 확인 중 오류가 발생했습니다.',
            error: error.message
        });
    }
});

module.exports = router;
