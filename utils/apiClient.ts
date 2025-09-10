import { APIRequestContext, request } from '@playwright/test';

export class ApiClient {
  private api: APIRequestContext;

  constructor(api: APIRequestContext) {
    this.api = api;
  }

  // Create a new user via Reqres API with API key
  async createUser(user: { username: string; password: string; job: string}) {
    return this.api.post('https://reqres.in/api/users', {
      data: user,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1', // <-- add your API key here
      },
    });
  }
}


// Create API client instance
export async function createApiContext(): Promise<ApiClient> {
  const apiContext: APIRequestContext = await request.newContext();
  return new ApiClient(apiContext);
}
