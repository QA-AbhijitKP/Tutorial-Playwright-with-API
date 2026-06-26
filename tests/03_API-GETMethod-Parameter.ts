import { test, expect } from '@playwright/test';

//---  Perform a get call with Path Parameter----------------------------------------------------------------

test('Get a call with path parameter', async ({ request }) => {
    const Responses = await request.get("/booking/2402");
    
    const Body = await Responses.json();
    console.log(Body);
});


//---  Perform a get call with query Parameter----------------------------------------------------------------

// Way 1st : by directly providing the values

test('Get a call with query parameter: 1st way', async ({ request }) => {
    const Responses = await request.get("/booking?firstname=John&lastname=Smith");
    
    const Body = await Responses.json();
    console.log(Body);
});

// Way 2nd : by directly providing the values
test('Get a call with query parameter: 2nd way', async ({ request }) => {
    
    const Responses = await request.get("/booking", {
        params:{
            firstname: "John",
            lastname: "Smith"
        }
    });
    
    const Body = await Responses.json();
    console.log(Body);
});






