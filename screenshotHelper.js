let screenshotCounter = 0;

const padNumber = (num, size) => num.toString().padStart(size, '0');

const takeScreenshot = async (page, description) => {
  screenshotCounter++;
  const paddedCounter = padNumber(screenshotCounter, 3);
  const filename = `${paddedCounter}-${description}`;
  const screenshotPath = `screenshots/${filename}.png`;
  await page.screenshot({ path: screenshotPath });
  console.log(`Screenshot saved to ${screenshotPath}`);
};

module.exports = { takeScreenshot };
