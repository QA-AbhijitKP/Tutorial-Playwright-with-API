import { test, expect } from '@playwright/test';

test('API- PATCH Method: Call 1', async ({request}) =>{

    const patchResponse= await request.put("/booking/1", {
        headers:{
            Autherization: "Basic YWRujvbkdusbnl"
        },
        data:{
            "firstname" : "Jim",
            "lastname" : "Brown"
            
        }
    })

    const jsonPatchResponse= await patchResponse.json();
    console.log(jsonPatchResponse);

    expect(patchResponse.status()).toBe(200);
    expect(patchResponse.ok()).toBeTruthy();
    expect(patchResponse.statusText()).toBe("OK");
    expect(jsonPatchResponse).toMatchObject({
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : { "checkin" : "2018-01-01", "checkout" : "2019-01-01" },
            "additionalneeds" : "Breakfast"

    })

    expect(jsonPatchResponse.firstname).toEqual("Jim");
    expect(jsonPatchResponse.lastname).toEqual("Brown");
    
    
    
    const getResponse= await request.get("https://restful-booker.herokuapp.com/booking/1");
    console.log(getResponse);

    const getJsonRsponse=  getResponse.json();
    expect(getJsonRsponse).toMatchObject({
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : { "checkin" : "2018-01-01", "checkout" : "2019-01-01" },
            "additionalneeds" : "Breakfast"

    });




})