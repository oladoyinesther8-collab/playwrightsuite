const Tesseract = require('tesseract.js');

let worker = null;

async function initializeWorker() {
  if (!worker) {
    worker = await Tesseract.createWorker('eng');
  }
  return worker;
}

async function solveCaptcha(page, captchaImageLocator, timeoutMs = 15000) {
  try {
    const imageBuffer = await captchaImageLocator.screenshot();
    const workerInstance = await initializeWorker();
    
    // Add timeout wrapper
    const recognitionPromise = workerInstance.recognize(imageBuffer);
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Captcha recognition timeout')), timeoutMs)
    );
    
    const { data: { text } } = await Promise.race([recognitionPromise, timeoutPromise]);
    console.log('Recognized captcha text:', text.trim());
    return text.trim();
  } catch (error) {
    console.error('Captcha recognition error:', error);
    // Terminate worker on error to reset state
    await cleanupWorker();
    throw error;
  }
}

async function cleanupWorker() {
  if (worker) {
    try {
      await worker.terminate();
    } catch (error) {
      console.error('Error terminating worker:', error);
    }
    worker = null;
  }
}

module.exports = { solveCaptcha, cleanupWorker };