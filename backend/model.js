const { Sequelize } = require("sequelize")
const { SELECT } = require("sequelize/lib/query-types")

function define(connection) {
    // ⚙️ 이 함수 안에서 Sequelize 모델들을 정의하고 전역 객체로 등록합니다.
    // 예: global.User = connection.define("User", { ... })

    // ✅ 여기에 모델 정의 작성
    // 예시:
    // global.Article = connection.define("article", { ... })
    // global.User = connection.define("User", { ... })

    // ⚙️ 모델 정의 후 실제 DB 테이블과 동기화
    connection.sync({
        // alter: true 옵션은 기존 테이블 구조를 모델에 맞게 자동 수정합니다.
        // 필요 시 false로 변경 가능합니다.
        alter: true
    })
}

// 🚀 define 함수를 모듈의 기본 내보내기(export)로 설정
// 다른 파일에서 require("./model.js")로 불러와 사용합니다.
module.exports = define