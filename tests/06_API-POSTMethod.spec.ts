import { test, expect } from '@playwright/test';
import { request } from 'node:http';

test('API- Post Method: Call 1', async({request}) =>{
    
    
    const Resp= await request.post("/booking", {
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
    })

    
    const JResp= await Resp.json();
    console.log(JResp);

    // Assertions
    expect(Resp.status()).toBe(200);
    expect(Resp.statusText()).toBe("OK");
    expect(Resp.ok()).toBeTruthy();

    expect(JResp.booking).toMatchObject({
            firstname : "Jim",
            lastname : "Brown",
            totalprice : 111,
            depositpaid : true,
            bookingdates : {
                    checkin : "2018-01-01",
                    checkout : "2019-01-01"
            },
            
            additionalneeds : "Breakfast"
       
    });

    expect(JResp.booking.additionalneeds).toEqual("Breakfast");
    
})

// API POST Method: API to UI Validation-------------------------------------------------------------

test('API POST Method:API to UI Validation', async({request, page }) => {
    const Resp2= await request.post("https://api.demoblaze.com/addtocart"), {
        data: {"id":"90h-nd-fuhb-dk", "cookie":"user-708649054uu", "prod_id": 3, "flag": false}
    }

    expect(Resp2.status()).toBe(200);
})



