export class TestData {
    private currentUser: any;

    generateTestUser() {
        const timestamp = Date.now();
        return {
            userName: `testuser${timestamp}`,
            password: 'Demo@123!'
        };
    }

    getCurrentUser() {
        return this.currentUser;
    }
}