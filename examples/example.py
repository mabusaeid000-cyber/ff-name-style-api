# FF Name Style API — Python example
import requests

API = "https://ff-name-api.YOUR-SUBDOMAIN.workers.dev"

data = requests.get(f"{API}/api/name", params={"name": "SAEID"}).json()
for style, result in data["styles"].items():
    print(f"{style:12} {result}")
