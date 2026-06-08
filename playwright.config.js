
/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config  = ({
  testDir: './tests',
  /*timeout: 10*1000,
  expect: {
    timeout: 50*1000,
  },*/
  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },


});
module.exports = config

