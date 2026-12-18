import {Locator, test,expect} from "@playwright/test"

// test(' practice test',async ({page}) => {

// await page.goto('https://leaftaps.com/opentaps/control/main')

// await page.locator('#username').fill('demo')

// await page.waitForTimeout(2000)

// await page.locator('#username').type('salesmanager')


    
// })


// test(`hover method in myntra`,async ({page}) => {

// await page.goto('https://www.myntra.com/')

// await page.hover('//a[@data-group="men"]')

// await page.locator('//a[@href="/men-topwear"]').click()
    
// })


//  test(`telerik`,async ({page}) => {

// await page.goto('https://www.telerik.com/contact')

// let dd=page.locator('[title="Country dropdown"]')

// await dd.scrollIntoViewIfNeeded()

// await page.waitForTimeout(2000)

// await dd.selectOption({value:"American Samoa"})


//  })


// test(`redbus`,async ({page}) => {

// await page.goto('https://www.redbus.in/')

// await page.locator('//label[text()="From"]').pressSequentially("coimba",{delay:500})

// })


//  test(`multi select`,async ({page}) => {

// await page.goto('https://testautomationpractice.blogspot.com/')

// let multidd=page.locator('#colors')

// await page.keyboard.press('PageDown')

// await multidd.selectOption([{value:'red'},{label:'Green'},{index:3}])


// //await page.selectOption('#colors',[{value:'red'},{label:'Green'},{index:5}])
// await page.waitForTimeout(2000)

//  })




// async function ready(locator:Locator):Promise<boolean> {

//   return  await locator.isVisible() && await locator.isEnabled()
    
// }

// test('login',async ({page}) => {


// await page.goto('https://leaftaps.com/opentaps/control/main')

// const username=page.locator('#username')

// if(await ready(username)){

//     await username.fill('democsr2')
// }
    
// })


test(`css assertion`,async ({page}) => {


await page.goto('https://leaftaps.com/opentaps/control/main')


await expect(page.locator('//h2[text()="Leaftaps Login"]')).toHaveCSS('background-color','rgb(0, 148, 218)')

})


