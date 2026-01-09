import requests
import time
import token_manager

def download_all_products():
    """모든 상품 데이터를 페이지별로 조회하여 저장합니다."""
    # 자동 갱신 로직이 포함된 토큰 가져오기
    token = token_manager.get_access_token()
    config = token_manager.load_token_data()
    
    if not token or not config:
        print("❌ 유효한 토큰을 확보하지 못했습니다.")
        return

    mall_id = config['mall_id']
    token = config['access_token']
    
    url = f"https://{mall_id}.cafe24api.com/api/v2/admin/products"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "X-Cafe24-Api-Version": "2025-12-01"
    }
    
    all_products = []
    offset = 0
    limit = 100 # 한번에 가져올 수 있는 최대 개수
    
    print(f"🚀 [{mall_id}] 상품 DB 다운로드 시작...")
    
    try:
        while True:
            params = {
                "limit": limit,
                "offset": offset
            }
            
            response = requests.get(url, headers=headers, params=params)
            response.raise_for_status()
            data = response.json()
            
            if 'products' not in data:
                print(f"⚠️ 상품 목록을 찾을 수 없습니다: {data}")
                break
                
            products = data['products']
            if not products:
                break
                
            all_products.extend(products)
            print(f"📦 현재 {len(all_products)}개 상품 수집 완료...")
            
            # 다음 페이지가 있는지 확인 (현재 가져온 개수가 limit보다 작으면 마지막 페이지)
            if len(products) < limit:
                break
                
            offset += limit
            time.sleep(0.1) # API 부하 방지
            
        # 결과 저장
        import json
        output_file = 'products_db.json'
        js_file = 'products_db.js'
        
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(all_products, f, indent=2, ensure_ascii=False)
            
        # JS 저장 (CORS 이슈 방지용 - data_ver1.html에서 직접 로드)
        with open(js_file, 'w', encoding='utf-8') as f:
            f.write(f"const productsData = {json.dumps(all_products, indent=2, ensure_ascii=False)};")
            
        print(f"\n✨ 완료! 총 {len(all_products)}개의 상품 정보가 저장되었습니다.")
        print(f"📄 JSON: {output_file}")
        print(f"📄 JavaScript: {js_file}")
        return True
        
    except Exception as e:
        print(f"❌ 다운로드 중 오류 발생: {str(e)}")
        return False

if __name__ == "__main__":
    download_all_products()
