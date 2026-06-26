import { test, expect } from "@playwright/test";
import { request } from "node:http";

test('API with UI Validation', async({request, page})=>{
    const rspns= await request.get("https://api.demoblaze.com/entries");
    const jsonrespns= await rspns.json();
    console.log(jsonrespns.Item[0].title);

    await page.goto("https://www.demoblaze.com");
    await expect(page.getByRole('link', { name: 'Samasung galaxy s6'})).toHaveText(jsonrespns.Item[0].title);
})