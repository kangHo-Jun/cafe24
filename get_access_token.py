import requests
import base64
import json

# 설정 값 (사용자 제공 정보)
mall_id = "daesan3833"
client_id = "5TbJGxFqFBOtlYEXoWL47D"
client_secret = "GIYib6feK0vCm4mevXpf7i"
redirect_uri = "https://daesan3833.cafe24.com/order/basket.html"

def get_access_token(auth_code):
    """
    Cafe24 OAuth 인증 코드를 사용하여 Access Token을 발급받습니다.
    """
    url = f"https://{mall_id}.cafe24api.com/api/v2/oauth/token"
    
    # 인증 헤더 생성 (Basic Auth: base64(client_id:client_secret))
    auth_str = f"{client_id}:{client_secret}"
    b64_auth_str = base64.b64encode(auth_str.encode()).decode()
    
    headers = {
        "Authorization": f"Basic {b64_auth_str}",
        "Content-Type": "application/x-www-form-urlencoded"
    }
    
    data = {
        "grant_type": "authorization_code",
        "code": auth_code,
        "redirect_uri": redirect_uri
    }
    
    try:
        response = requests.post(url, headers=headers, data=data)
        response.raise_for_status() # HTTP 오류 발생 시 예외 발생
        return response.json()
    except requests.exceptions.RequestException as e:
        return {"error": str(e), "details": response.text if 'response' in locals() else "No response"}

if __name__ == "__main__":
    # 실제 실행 시에는 사용자로부터 코드를 입력받거나 인자로 전달받음
    print(f"Mall ID: {mall_id}")
    auth_code = input("발급받은 인증 코드(code)를 입력하세요: ").strip()
    
    if auth_code:
        print("\n[Token 요청 중...]")
        result = get_access_token(auth_code)
        
        print("\n[발급 결과]")
        print(json.dumps(result, indent=2, ensure_ascii=False))
        
        if "access_token" in result:
            print(f"\n✅ Access Token 발급 성공!")
            print(f"만료 시간: {result.get('expires_at')}")
        else:
            print(f"\n❌ 발급 실패: {result.get('error_description', '알 수 없는 오류')}")
    else:
        print("코드가 입력되지 않았습니다.")
