import { test, expect } from "@playwright/test";


test('Assertion on API response', async ({ request }) => {
    const response = await request.get('/booking/2882');
    const body = await response.text();
    console.log(body);

    // Assertion on HTTP status: OK 200
    //expect(response.status()).toBe(200);
    //expect(response.ok()).toBeTruthy();

    const jsonresponse= await response.json();

    expect(await response.json()).toMatchObject({ 
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
                    "checkin" : "2018-01-01",
                    "checkout" : "2019-01-01"
            },
            
            "additionalneeds" : "Breakfast"
    })

    
    expect(jsonresponse.firstname).toEqual("Jim");

});




