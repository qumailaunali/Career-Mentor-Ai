import urllib.request
import json

url = 'http://127.0.0.1:8000/chat'
data = json.dumps({'message': 'What skills do I need for a Python developer role?'}).encode()

req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'}, method='POST')

try:
    with urllib.request.urlopen(req, timeout=60) as response:
        result = json.loads(response.read().decode())
        if result['success']:
            print('✅ Chat Working!')
            print(f"Response: {result['data']['response'][:300]}...")
        else:
            print(f"❌ Error: {result['data']['error']}")
except Exception as e:
    print(f'❌ Error: {type(e).__name__}: {str(e)[:300]}')
