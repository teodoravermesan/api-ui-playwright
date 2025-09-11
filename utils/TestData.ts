export class TestData {
    private currentUser: any;

    generateTestUser() {
        const timestamp = Date.now();
        this.currentUser = {
            userName: `testuser${timestamp}`,
            password: 'Demo@123!',
            email: `testuser${timestamp}@example.com`
        };
        return this.currentUser;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}