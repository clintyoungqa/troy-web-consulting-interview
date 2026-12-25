const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');

test('TC-036 - Reject registration with an invalid password', async ({ request }) => {

    const response = await request.post(
        'https://app-library-app-prod-01-dzbyewf5cmhpa2d0.eastus2-01.azurewebsites.net/api/auth/register',
        {
            data: {
                email: `qa-${randomUUID()}@example.com`,
                password: 'lowercaseonly',
                alias: 'QA Validation',
                role: 'General'
            }
        }
    );

    expect(response.status()).toBe(400);

    const errors = await response.json();

    const errorCodes = errors.map(error => error.code);

    expect(errorCodes).toContain('PasswordRequiresDigit');
    expect(errorCodes).toContain('PasswordRequiresUpper');

});