import { test, expect } from '@playwright/test';

test('Validate API response Headers', async ({ request }) =>{
    
    const GETRespons= await request.get("/booking/1");
    const HeaderDetails= GETRespons.headers();
    console.log(HeaderDetails);

    expect(HeaderDetails.server).toEqual("CowBoy");
    expect(HeaderDetails["x-powered-by"]).toEqual("Express");

    console.log("*******************************************************************");

    const headerArrayVales= await GETRespons.headersArray();
    console.log(headerArrayVales);

    expect(headerArrayVales.length).toBe(11);
    headerArrayVales.forEach((header) =>{
        console.log(header.name+" : "+ header.value);
    })



})