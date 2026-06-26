import { test, expect } from '@playwright/test';
import apijsonbody from '../test-data/API-RequestBody.json'
import { expectFailure } from 'node:test';

test('API- Pass API Request Body from JSON file for Post Method', async ({request}) =>{

    const postJSON= await request.post("/booking", {
        data: apijsonbody
    })

    const postJSONData= await postJSON.json();
    console.log(postJSONData);
    expect(postJSONData.booking).toMatchObject(apijsonbody);

    expect(postJSONData.booking.additionalneeds).toEqual(apijsonbody.postcalldata.additionalneeds);

});


//-------------------------------------------------------------------------------------------------------------------------------------


test('API- Pass API Request Body from JSON file for Put Method: 1st way', async ({request}) =>{
    const putJSON= await request.put("/booking/1", {
        data:{
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : { "checkin" : "2018-01-01", "checkout" : "2019-01-01" },
            "additionalneeds" : "Breakfast"
        }

    })

    const putJSONData= await putJSON.json();
    expect(putJSONData).toMatchObject({
        
            "firstname" : "Jim",
            "lastname" : "Brown",
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : { "checkin" : "2018-01-01", "checkout" : "2019-01-01" },
            "additionalneeds" : "Breakfast"

    })

    expect(putJSONData.booking.firstname).toEqual("Jim");
    
});



//---------------------------------------------------------------------------------------------------------------------------------------


test('API- Pass API Request Body from JSON file for Put Method: 2nd way', async ({request}) =>{
    const putJSON= await request.put("/booking/1", {
        data: apijsonbody.putcalldata
    })

    const putJSONData= await putJSON.json();
    expect(putJSONData).toMatchObject(apijsonbody.putcalldata);

    expect(putJSONData.booking.firstname).toEqual(apijsonbody.putcalldata.firstname);
   
});

//---------------------------------------------------------------------------------------------------------------------------------------

test('API- Pass API Request Body from JSON file for Patch Method', async ({request}) =>{

    const patchJSON= await request.patch("/booking/1", {
        data: {
            "firstname" : "Jim",
            "lastname" : "Brown"
        }
    })

    const patchJSONData= await patchJSON.json();
    
    expect(patchJSONData.firstname).toEqual("Jim");
    expect(patchJSONData.lastname).toEqual("Brown");
   
});

