const BASE_URL = "http://localhost:8000";

export class ApiService {
    private static getAuthHeaders(token?: string) {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        return headers;
    }

    static async register(username: string, email: string, password: string) {
        try {
            const response = await fetch(`${BASE_URL}/auth/register`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify({ username, email, password }),
            });

            if (response.ok) {
                return { success: true };
            } else {
                const error = await response.text();
                return { success: false, error };
            }
        } catch (error) {
            return { success: false, error: 'Network error' };
        }
    }

    static async login(username: string, password: string) {
        try {
            const formData = new FormData();
            formData.append('username', username);
            formData.append('password', password);

            const response = await fetch(`${BASE_URL}/auth/login`, {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                const data = await response.json();
                return { success: true, data };
            } else {
                const error = await response.text();
                return { success: false, error };
            }
        } catch (error) {
            return { success: false, error: 'Network error' };
        }
    }

    static async createNote(title: string, content: string, token: string) {
        try {
            const response = await fetch(`${BASE_URL}/notes/`, {
                method: 'POST',
                headers: this.getAuthHeaders(token),
                body: JSON.stringify({ title, content }),
            });

            if (response.ok) {
                return { success: true };
            } else {
                const error = await response.text();
                return { success: false, error };
            }
        } catch (error) {
            return { success: false, error: 'Network error' };
        }
    }

    static async searchNotes(query: string, token: string) {
        try {
            const response = await fetch(`${BASE_URL}/notes/search/?q=${encodeURIComponent(query)}`, {
                method: 'GET',
                headers: this.getAuthHeaders(token),
            });

            if (response.ok) {
                const data = await response.json();
                return { success: true, data };
            } else {
                const error = await response.text();
                return { success: false, error };
            }
        } catch (error) {
            return { success: false, error: 'Network error' };
        }
    }
}