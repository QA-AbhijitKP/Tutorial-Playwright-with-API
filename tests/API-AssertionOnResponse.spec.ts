import { test, expect } from "@playwright/test";


test('Assertion on API response', async ({ request }) => {
    const response = await request.get('/booking/2882');
    const body = await response.text();
    console.log(body);

    // Assertion on HTTP status: OK 200
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    expect()

});




