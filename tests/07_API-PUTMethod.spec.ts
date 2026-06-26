import { test, expect } from '@playwright/test';

test('API- PUT Method: Call 1', async ({request}) =>{

    const putResponse= await request.put("/booking/1", {
        headers:{
            Autherization: "Basic YWRujvbkdusbnl"
        },
        data:{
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
    })

    const jsonputresponse= await putResponse.json();
    console.log(jsonputresponse);

    expect(putResponse.status()).toBe(200);
    expect(putResponse.ok()).toBeTruthy();
    expect(putResponse.statusText()).toBe("OK");
    expect(jsonputresponse).toMatchObject({
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : { "checkin" : "2018-01-01", "checkout" : "2019-01-01" },
            "additionalneeds" : "Breakfast"

    })

    expect(jsonputresponse.addtionalneeds).toEqual("Breakfast");
    
    
    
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