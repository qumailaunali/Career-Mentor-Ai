import urllib.request
import json
import time

url = 'http://127.0.0.1:8000/analyze-career'
payload = {
    "name": "Ahmed Hassan",
    "skills": "Python, SQL, React",
    "experience_level": "mid",
    "target_role": "Full Stack Developer",
    "education": "BS Computer Science",
    "location": "Karachi, Pakistan"
}

data = json.dumps(payload).encode()
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'}, method='POST')

try:
    with urllib.request.urlopen(req, timeout=120) as response:
        result = json.loads(response.read().decode())
        print(json.dumps(result, indent=2)[:2000])
except Exception as e:
    print(f'Error: {type(e).__name__}')
    print(str(e)[:500])
