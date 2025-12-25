import requests
import time

BASE_URL = "http://localhost:8000"

def test_flow():
    # Wait for service to be up
    print("Waiting for service to be up...")
    for _ in range(30):
        try:
            resp = requests.get(f"{BASE_URL}/")
            if resp.status_code == 200:
                print("Service is up!")
                break
        except Exception:
            time.sleep(1)
    else:
        print("Service failed to come up.")
        return

    # 1. Register
    print("Registering user...")
    user_data = {
        "username": "testuser",
        "email": "test@example.com",
        "password": "password123"
    }
    resp = requests.post(f"{BASE_URL}/auth/register", json=user_data)
    if resp.status_code == 200:
        print("User registered successfully.")
    elif resp.status_code == 400 and "already registered" in resp.text:
        print("User already registered.")
    else:
        print(f"Registration failed: {resp.text}")
        return

    # 2. Login
    print("Logging in...")
    login_data = {
        "username": "testuser",
        "password": "password123"
    }
    resp = requests.post(f"{BASE_URL}/auth/login", data=login_data)
    if resp.status_code != 200:
        print(f"Login failed: {resp.text}")
        return
    token = resp.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    print("Logged in.")

    # Clean up old notes
    print("Cleaning up old notes...")
    resp = requests.delete(f"{BASE_URL}/notes/", headers=headers)
    if resp.status_code == 200:
        print("Old notes cleaned up.")
    else:
        print(f"Failed to clean up old notes: {resp.text}")

    # 3. Create Note 1
    print("Creating Note 1...")
    note1 = {
        "title": "Fox Note",
        "content": "The quick brown fox jumps over the lazy dog."
    }
    resp = requests.post(f"{BASE_URL}/notes/", json=note1, headers=headers)
    print(f"Create Note 1: {resp.status_code}")

    # 4. Create Note 2
    print("Creating Note 2...")
    note2 = {
        "title": "AI Note",
        "content": "Artificial Intelligence involves machine learning and embeddings."
    }
    resp = requests.post(f"{BASE_URL}/notes/", json=note2, headers=headers)
    print(f"Create Note 2: {resp.status_code}")

    # 5. Search for "animal" (should match fox)
    print("Searching for 'animal'...")
    resp = requests.get(f"{BASE_URL}/notes/search/", params={"q": "animal"}, headers=headers)
    results = resp.json()
    print("Results for 'animal':")
    for note in results:
        print(f"- {note['title']}: {note['content']}")

    # 6. Search for "neural networks" (should match AI)
    print("Searching for 'neural networks'...")
    resp = requests.get(f"{BASE_URL}/notes/search/", params={"q": "neural networks"}, headers=headers)
    results = resp.json()
    print("Results for 'neural networks':")
    for note in results:
        print(f"- {note['title']}: {note['content']}")

if __name__ == "__main__":
    test_flow()
