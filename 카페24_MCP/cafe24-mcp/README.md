# 카페24 MCP 서버

이 MCP 서버는 AI 어시스턴트가 Admin API를 통해 카페24 쇼핑몰 데이터와 상호작용할 수 있도록 돕습니다.

## 제공 도구

- `get_shop_info`: 상점 프로필 및 설정 조회.
- `get_products`: 상품 목록 조회 (페이지네이션 지원).
- `get_orders`: 최근 주문 내역 조회 (날짜 필터링 지원).

## 설치 및 설정 방법

1.  **Node.js 설치**: 컴퓨터에 Node.js(v18 이상)와 npm이 설치되어 있는지 확인하세요.
2.  **API 인증 정보 준비**:
    - [카페24 개발자 센터](https://developers.cafe24.com/)에 접속합니다.
    - 개발자로 등록하고 앱을 생성합니다.
    - **Mall ID**, **Client ID**, **Client Secret**을 확인합니다.
    - **Access Token**(Admin API용)을 발급받습니다.
3.  **환경 변수 설정**:
    - 이 디렉토리 내에 `.env.example`을 복사하여 `.env` 파일을 생성합니다.
    - `MALL_ID`와 `CAFE24_ACCESS_TOKEN`을 입력합니다.
4.  **종속성 설치**:
    ```bash
    npm install
    ```
5.  **빌드 및 실행**:
    ```bash
    npm run build
    npm start
    ```

## Claude/Cursor 연동

MCP 설정에 이 서버를 추가하세요:

```json
{
  "mcpServers": {
    "cafe24": {
      "command": "node",
      "args": ["/절대/경로/to/cafe24-mcp/build/index.js"],
      "env": {
        "MALL_ID": "여러분의_mall_id",
        "CAFE24_ACCESS_TOKEN": "여러분의_access_token"
      }
    }
  }
}
```
