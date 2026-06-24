import { test, request, APIRequestContext } from "@playwright/test";

// Common Base URL declare:
let reqContext2: APIRequestContext;
test.beforeAll(async()=> {
   reqContext2= await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com/"
    })
})


// Automation of Get Method : Pass Base URL way 1
test('API Testing Automation: GET method', async({request})=>{
    const request1= await request.get("https://restful-booker.herokuapp.com/booking");
    console.log(await request1.json());
})

// Different ways to pass Base URL : Pass Base URL way 2

test('API Testing Automation: Different ways to pass Base URL 2', async () => {
    const reqContext = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com/"
    })
       
    
    const request2= await reqContext.get("/booking");
    console.log(await request2.json());
})

// Common Base URL declare and call:: Pass Base URL way 3
test('API Testing Automation: Different ways to pass Base URL 3', async () => {

    const request3= await reqContext2.get("/booking");
    console.log(await request3.json());

})

// Set Base URL in config file: Pass Base URL way 4
test('API Testing Automation: Different ways to pass Base URL 4', async ({ request }) => {

    const request4= await request.get("/booking");
    console.log(await request4.json());

})

