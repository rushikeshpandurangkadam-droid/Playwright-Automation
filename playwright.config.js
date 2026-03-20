// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 40* 5000
  },
  reporter: 'html',
  
  use: {
    browserName : 'chromium',      //It will run the test in chromium browser
    //browserName : 'firefox'      //It will run the test in firefox browser
    //browerName : 'webkit'        //It will run the test in safari browser

    //headless : true              //It will run the test in headless mode
    headless : false               //It will run the test in headed mode
  },
});
module.exports = config
