import { APIRequestContext } from '@playwright/test';

interface User {
    userName: string;
    password: string;
}

export class ApiClient {
    private readonly baseUrl: string = 'https://demoqa.com/Account/v1';

    constructor(private api: APIRequestContext) {}

    async createUser(user: User) {
        const response = await this.api.post(`${this.baseUrl}/User`, {
            data: user,
            headers: {
                'Content-Type': 'application/json'
            },
        });

        return {
            status: response.status(),
            data: await response.json().catch(() => null)
        };
    }
}

