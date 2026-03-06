/**
 * Git 관련 서비스
 * Git diff 추출 및 변경 파일 목록 가져오기
 */

const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

/**
 * Git diff 추출 함수
 * @param {string} projectPath - 프로젝트 경로 (선택사항, 기본값: 현재 디렉토리)
 * @returns {Promise<{diff: string, changedFiles: Array<string>}>}
 */
async function getGitDiff(projectPath = null) {
    try {
        // 프로젝트 경로가 지정되지 않으면 현재 디렉토리 사용
        const workDir = projectPath || process.cwd();

        // Git diff 추출 (최근 커밋과 현재 작업 디렉토리 비교)
        const { stdout: diff } = await execPromise('git diff HEAD', { cwd: workDir });

        // 변경된 파일 목록 추출
        const { stdout: files } = await execPromise('git diff --name-only HEAD', { cwd: workDir });

        // 변경 사항이 없는 경우
        if (!diff.trim() && !files.trim()) {
            return {
                diff: '',
                changedFiles: []
            };
        }

        return {
            diff: diff.trim(),
            changedFiles: files.trim().split('\n').filter(f => f)
        };
    } catch (error) {
        // Git 명령어 실행 실패 (Git이 설치되지 않았거나, Git 저장소가 아닌 경우)
        throw new Error('Git diff 추출 실패: ' + error.message);
    }
}

/**
 * Git 저장소 여부 확인
 * @param {string} projectPath - 프로젝트 경로
 * @returns {Promise<boolean>}
 */
async function isGitRepository(projectPath = null) {
    try {
        const workDir = projectPath || process.cwd();
        await execPromise('git rev-parse --is-inside-work-tree', { cwd: workDir });
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * 최근 커밋 로그 가져오기 (선택 기능)
 * @param {number} limit - 가져올 커밋 개수
 * @returns {Promise<string>}
 */
async function getRecentCommits(limit = 5) {
    try {
        const { stdout } = await execPromise(`git log --oneline -n ${limit}`);
        return stdout.trim();
    } catch (error) {
        throw new Error('커밋 로그 가져오기 실패: ' + error.message);
    }
}

/**
 * Git 변경 사항 커밋하기
 * @param {string} message - 커밋 메시지
 * @param {string} projectPath - 프로젝트 경로 (선택사항)
 * @returns {Promise<string>} - 커밋 해시
 */
async function commitChanges(message, projectPath = null) {
    const fs = require('fs');
    const path = require('path');

    try {
        // Git 저장소 루트 디렉토리 찾기
        let workDir = projectPath || process.cwd();

        try {
            const { stdout: gitRoot } = await execPromise('git rev-parse --show-toplevel', { cwd: workDir });
            workDir = gitRoot.trim();
        } catch (error) {
            // Git 저장소가 아니면 원래 경로 사용
            console.warn('Git 루트를 찾을 수 없습니다. 현재 디렉토리 사용:', workDir);
        }

        // Git add . (모든 변경 사항 스테이징)
        await execPromise('git add .', { cwd: workDir });

        // Git 상태 확인
        const { stdout: status } = await execPromise('git status --short', { cwd: workDir });
        if (!status.trim()) {
            throw new Error('커밋할 변경 사항이 없습니다.');
        }

        // 임시 메시지 파일 생성 (한글/특수문자 문제 해결)
        const tempMsgFile = path.join(workDir, '.git', 'COMMIT_MSG_TEMP');
        fs.writeFileSync(tempMsgFile, message, 'utf8');

        try {
            // Git commit with message file
            await execPromise(`git commit -F "${tempMsgFile}"`, { cwd: workDir });

            // 커밋 해시 추출
            const { stdout: hash } = await execPromise('git rev-parse --short HEAD', { cwd: workDir });

            console.log(`Git 커밋 완료: ${hash.trim()}`);
            return hash.trim();
        } finally {
            // 임시 파일 삭제
            try {
                fs.unlinkSync(tempMsgFile);
            } catch (e) {
                // 삭제 실패 무시
            }
        }

    } catch (error) {
        // 커밋할 변경 사항이 없는 경우
        if (error.message.includes('nothing to commit') || error.message.includes('커밋할 변경 사항이 없습니다')) {
            throw new Error('커밋할 변경 사항이 없습니다.');
        }
        throw new Error('Git 커밋 실패: ' + error.message);
    }
}

/**
 * 변경된 파일의 메타 정보 가져오기 (라인 수, 파일 크기)
 * @param {Array<string>} changedFiles - 변경된 파일 목록
 * @param {string} projectPath - 프로젝트 경로
 * @returns {Promise<Array>} - 파일별 메타 정보 배열
 */
async function getFilesMetadata(changedFiles, projectPath = null) {
    const fs = require('fs');
    const path = require('path');

    try {
        // Git 루트 디렉토리 찾기
        let workDir = projectPath || process.cwd();

        try {
            const { stdout: gitRoot } = await execPromise('git rev-parse --show-toplevel', { cwd: workDir });
            workDir = gitRoot.trim();
        } catch (error) {
            console.warn('Git 루트를 찾을 수 없습니다. 현재 디렉토리 사용:', workDir);
        }

        const filesMetadata = [];

        for (const file of changedFiles) {
            try {
                const filePath = path.join(workDir, file);

                // 파일 존재 여부 확인
                if (!fs.existsSync(filePath)) {
                    filesMetadata.push({
                        file: file,
                        exists: false,
                        lines: 0,
                        sizeKB: 0,
                        reviewable: false,
                        reason: '파일을 찾을 수 없습니다'
                    });
                    continue;
                }

                // 파일 크기 확인
                const stats = fs.statSync(filePath);
                const fileSizeInKB = stats.size / 1024;

                // 라인 수 계산
                const content = fs.readFileSync(filePath, 'utf-8');
                const lines = content.split('\n').length;

                // 리뷰 가능 여부 판단 (100KB 이하)
                const reviewable = fileSizeInKB <= 100;
                const reason = reviewable ? null : '파일이 너무 큽니다 (100KB 초과)';

                filesMetadata.push({
                    file: file,
                    exists: true,
                    lines: lines,
                    sizeKB: parseFloat(fileSizeInKB.toFixed(2)),
                    reviewable: reviewable,
                    reason: reason
                });

            } catch (error) {
                console.error(`파일 메타 정보 읽기 오류 (${file}):`, error.message);
                filesMetadata.push({
                    file: file,
                    exists: false,
                    lines: 0,
                    sizeKB: 0,
                    reviewable: false,
                    reason: `파일 읽기 오류: ${error.message}`
                });
            }
        }

        return filesMetadata;

    } catch (error) {
        throw new Error('파일 메타 정보 읽기 실패: ' + error.message);
    }
}

/**
 * 변경된 파일의 전체 내용 읽기
 * @param {Array<string>} changedFiles - 변경된 파일 목록
 * @param {string} projectPath - 프로젝트 경로
 * @returns {Promise<Object>} - 파일별 내용 { 'file.js': 'content...' }
 */
async function getFileContents(changedFiles, projectPath = null) {
    const fs = require('fs');
    const path = require('path');

    try {
        // Git 루트 디렉토리 찾기
        let workDir = projectPath || process.cwd();

        try {
            const { stdout: gitRoot } = await execPromise('git rev-parse --show-toplevel', { cwd: workDir });
            workDir = gitRoot.trim();
        } catch (error) {
            console.warn('Git 루트를 찾을 수 없습니다. 현재 디렉토리 사용:', workDir);
        }

        const fileContents = {};

        for (const file of changedFiles) {
            try {
                const filePath = path.join(workDir, file);

                // 파일 존재 여부 확인
                if (!fs.existsSync(filePath)) {
                    console.warn(`파일을 찾을 수 없습니다: ${file}`);
                    fileContents[file] = null;
                    continue;
                }

                // 파일 크기 확인 (너무 큰 파일은 제외)
                const stats = fs.statSync(filePath);
                const fileSizeInKB = stats.size / 1024;

                if (fileSizeInKB > 100) {
                    console.warn(`파일이 너무 큽니다 (${fileSizeInKB.toFixed(2)}KB): ${file}`);
                    fileContents[file] = `[파일이 너무 큽니다 (${fileSizeInKB.toFixed(2)}KB). 리뷰에서 제외됩니다.]`;
                    continue;
                }

                // 파일 내용 읽기
                const content = fs.readFileSync(filePath, 'utf-8');
                fileContents[file] = content;

            } catch (error) {
                console.error(`파일 읽기 오류 (${file}):`, error.message);
                fileContents[file] = null;
            }
        }

        return fileContents;

    } catch (error) {
        throw new Error('파일 내용 읽기 실패: ' + error.message);
    }
}

module.exports = {
    getGitDiff,
    isGitRepository,
    getRecentCommits,
    commitChanges,
    getFileContents,
    getFilesMetadata
};
