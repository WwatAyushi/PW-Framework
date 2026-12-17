const{test,expect}=require('@playwright/test');

test('Product Searching',async({page})=>{
    await page.goto("https://www.amazon.in/")
    await expect(page).toHaveTitle(/Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in/)

    const searchBox=page.locator('#twotabsearchtextbox')
    await searchBox.fill('Laptop')
    await searchBox.press('Enter')

    const product = await page.locator("")
})