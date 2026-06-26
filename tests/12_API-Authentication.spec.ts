import { test, expect } from '@playwright/test';


test('API Authentication with API Key', async({ request }) => {

    const authentication= await request.put("booking/1", {
        headers: {
            Autherization: "Basic Qdwwevbd"
        },
        data:{
            "firstname": "WishInfinite",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    })


})

//--------------------------------------------------------------------------------------------------------------------------------------

let tokenValue: string;

test.beforeAll('Basic Authentication', async({request}) => {
    const responseToken= await request.put('https://restful-booker.herokuapp.com/auth', {
        data: {
            "username": "admin",
            "password": "password123"
        }

    })

    tokenValue= (await responseToken.json()).token;

})


test('Authentication: Trigger Put Method by using Basic Auth', async ({request})=>{
    const responsePut= await request.put("booking/1", {
        headers:{
            Cookie: "Token"+ tokenValue
        },
        data:{
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    })
    expect(responsePut.status()).toBe("200");
})

test('Authentication: Trigger Delete Method by using Basic Auth', async ({request})=>{
    const DltResponse= await request.delete("booking/1",{
        headers:{
            Cookie: "Token"+ tokenValue
        }
    })

    expect(DltResponse.status()).toBe("201");

})





