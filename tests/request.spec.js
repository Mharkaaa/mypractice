import { test, expect } from '@playwright/test';
import { request } from 'http';


test('API request DELETE', async ({request}) => {

    const response = await request.get('https://reqres.in/api/users/2')
    expect(response.status()).toBe(204);
})


test('API request PUT', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2', {
        data: {
            "name": "Janet",
            "job": "Leader" 
        }
    })


    expect(response.status()).toBe(200);

    const test = await response.text();
    expect(test).toContain('Janet')

    console.log(await response.json());


})



test('API request POST', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users?page=2', {
        data: {
            "name": "mark",
            "job": "QA"
        }
    })

    expect(response.status()).toBe(201);

    const test = await response.text();
    expect(test).toContain('mark')

    console.log(await response.json());


})


test('API request GET', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users?page=2')

    expect(response.status()).toBe(200)

    const test = await response.text();
    expect(test).toContain('Michael')

    console.log(await response.json());

})
