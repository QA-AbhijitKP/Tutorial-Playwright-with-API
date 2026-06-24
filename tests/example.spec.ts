import { test, expect } from '@playwright/test';


test('Create POST api request using static request body', async ({ request }) => {
    
    // Create POST api request
    const postAPIResponse = await request.post('https://restful-booker.herokuapp.com/booking', {
        headers: {
            'Content-Type': 'application/json'
        },
        data: {
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
                    "checkin" : "2018-01-01",
                    "checkout" : "2019-01-01"
            },
            
            "additionalneeds" : "Breakfast"
        }
    });
    
    const postAPIResponseBody = await postAPIResponse.json();
    console.log(postAPIResponseBody);


    // Basic assertions to avoid test failure
    expect(postAPIResponse.ok()).toBeTruthy();
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponseBody).toBeTruthy();
    expect(postAPIResponseBody.bookingid).toBeDefined();

});



