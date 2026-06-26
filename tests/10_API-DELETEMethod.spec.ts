import { test, expect } from '@playwright/test';
import { request } from 'node:http';


test('API DELETE Method', async({ request}) =>{
    const deleteResponse= await request.delete("booking/2");
    expect(deleteResponse.status()).toBe("201");

    const deleteResponseData= await deleteResponse.text();
    console.log(deleteResponseData);

    const getValid = await request.get("booking/2");
    expect(getValid.status()).toBe("404");
    

})