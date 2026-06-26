import { test, request, APIRequestContext } from "@playwright/test";

//--------------------------------------HEADER----------------------------------------------------------------------------------------------------------

// Common Base URL declare:
let reqContextH2: APIRequestContext;
test.beforeAll(async()=> {
   reqContextH2= await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com/",
        extraHTTPHeaders:{
            Accept:"Application/json"
        }
    })
})


// Automation of Get Method : Pass Base URL way 1
test('API Testing Automation: GET method with Header', async({request})=>{
    const requestH1= await request.get("https://restful-booker.herokuapp.com/booking",{
        headers:{
            Accept:"Application/json"
        }
    });
    
    console.log(await requestH1.json());
})

// Different ways to pass Base URL : Pass Base URL way 2

test('API Testing Automation: Different ways to pass Base URL 2 with Header', async () => {
    const reqContextH = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com/",
        extraHTTPHeaders:{
            Accept:"Application/json"
        }
    })
       
    
    const requestH2= await reqContextH.get("/booking");
    console.log(await requestH2.json());
})

// Common Base URL declare and call:: Pass Base URL way 3
test('API Testing Automation: Different ways to pass Base URL 3  with Header', async () => {

    const requestH3= await reqContextH2.get("/booking");
    console.log(await requestH3.json());

})

// Set Base URL in config file: Pass Base URL way 4
test('API Testing Automation: Different ways to pass Base URL 4  with Header', async ({ request }) => {

    const requestH4= await request.get("/booking");
    console.log(await requestH4.json());

})










