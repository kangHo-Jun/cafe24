import requests
import json
import base64
import os
from datetime import datetime, timedelta

# 설정 정보
TOKEN_FILE = 'token_result.json'
# 보안 주의: 실제 환경에서는 환경 변수나 별도 보안 저장소 권장
CLIENT_SECRET = "GIYib6feK0vCm4mevXpf7i"

def load_token_data():
    """파일에서 현재 토큰 데이터를 로드합니다."""
    if not os.path.exists(TOKEN_FILE):
        return None
    with open(TOKEN_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_token_data(data):
    """갱신된 토큰 데이터를 파일에 저장합니다."""
    with open(TOKEN_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def refresh_token():
    """Refresh Token을 사용하여 새로운 Access Token을 발급받습니다."""
    data = load_token_data()
    if not data:
        print("❌ 토큰 데이터가 없어 갱신할 수 없습니다.")
        return None

    mall_id = data['mall_id']
    client_id = data['client_id']
    refresh_token = data['refresh_token']
    
    url = f"https://{mall_id}.cafe24api.com/api/v2/oauth/token"
    
    # Basic Authorization 헤더 생성
    auth_str = f"{client_id}:{CLIENT_SECRET}"
    b64_auth_str = base64.b64encode(auth_str.encode()).decode()
    
    headers = {
        "Authorization": f"Basic {b64_auth_str}",
        "Content-Type": "application/x-www-form-urlencoded"
    }
    
    payload = {
        "grant_type": "refresh_token",
        "refresh_token": refresh_token
    }
    
    print(f"🔄 [{mall_id}] 토큰 자동 갱신 요청 중...")
    
    try:
        response = requests.post(url, headers=headers, data=payload)
        response.raise_for_status()
        new_data = response.json()
        
        # 기존 데이터와 병합하여 저장 (mall_id, client_id 유지)
        data.update(new_data)
        save_token_data(data)
        
        print(f"✅ 토큰 갱신 성공! (만료예정: {data['expires_at']})")
        return data['access_token']
    except Exception as e:
        print(f"❌ 토큰 갱신 중 오류 발생: {str(e)}")
        if 'response' in locals():
            print(f"상세 오류: {response.text}")
        return None

def get_access_token():
    """유효한 Access Token을 반환합니다. 만료 시 자동 갱신합니다."""
    data = load_token_data()
    if not data:
        return None

    # 만료 시간 파싱 (ISO format: 2025-12-19T13:27:31.000)
    expires_at = data.get('expires_at')
    if not expires_at:
        return None
        
    expires_at_str = expires_at.split('.')[0]
    expiry = datetime.strptime(expires_at_str, "%Y-%m-%dT%H:%M:%S")
    
    # 여유 있게 만료 1분 전이면 갱신
    if datetime.now() + timedelta(minutes=1) > expiry:
        return refresh_token()
    
    return data['access_token']

if __name__ == "__main__":
    # 단독 실행 시 토큰 상태 점검 및 강제 갱신 테스트
    token = get_access_token()
    if token:
        print(f"가용한 토큰: {token[:10]}...")
