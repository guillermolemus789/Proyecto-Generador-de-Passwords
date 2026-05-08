
const passwordText = document.getElementById('password-text');
const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const copiedTooltip = document.getElementById('copied-tooltip');
const charLengthSlider = document.getElementById('char-length');
const lengthValue = document.getElementById('length-value');
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const strengthText = document.getElementById('strength-text');
const strengthBars = document.getElementById('strength-bars');
const generateBtn = document.getElementById('generate-btn');


const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';


function updateSliderFill() {
  const min = charLengthSlider.min;
  const max = charLengthSlider.max;
  const val = charLengthSlider.value;
  const percentage = ((val - min) / (max - min)) * 100;

 
  charLengthSlider.style.background =
    `linear-gradient(to right, #a4ffaf ${percentage}%, #18171f ${percentage}%)`;
}


charLengthSlider.addEventListener('input', () => {
  lengthValue.textContent = charLengthSlider.value;
  updateSliderFill();
  updateStrength();
});


function generatePassword() {
  const length = parseInt(charLengthSlider.value);
  const includeUppercase = uppercaseCheck.checked;
  const includeLowercase = lowercaseCheck.checked;
  const includeNumbers = numbersCheck.checked;
  const includeSymbols = symbolsCheck.checked;

 
  let charPool = '';
  const guaranteedChars = [];

  if (includeUppercase) {
    charPool += UPPERCASE;
    guaranteedChars.push(UPPERCASE[Math.floor(Math.random() * UPPERCASE.length)]);
  }
  if (includeLowercase) {
    charPool += LOWERCASE;
    guaranteedChars.push(LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)]);
  }
  if (includeNumbers) {
    charPool += NUMBERS;
    guaranteedChars.push(NUMBERS[Math.floor(Math.random() * NUMBERS.length)]);
  }
  if (includeSymbols) {
    charPool += SYMBOLS;
    guaranteedChars.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
  }


  if (charPool === '') {
    generateBtn.classList.add('shake');
    setTimeout(() => generateBtn.classList.remove('shake'), 400);
    return '';
  }


  let password = '';

  
  for (let i = 0; i < guaranteedChars.length && i < length; i++) {
    password += guaranteedChars[i];
  }


  for (let i = password.length; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charPool.length);
    password += charPool[randomIndex];
  }


  password = shuffleString(password);

  return password;
}


function shuffleString(str) {
  const arr = str.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join('');
}


function calculateStrength() {
  const length = parseInt(charLengthSlider.value);
  const checks = [
    uppercaseCheck.checked,
    lowercaseCheck.checked,
    numbersCheck.checked,
    symbolsCheck.checked,
  ].filter(Boolean).length;


  if (checks === 0) return 0;


  let score = 0;


  if (length >= 16) score += 3;
  else if (length >= 12) score += 2;
  else if (length >= 8) score += 1;


  score += checks;


  if (score <= 2) return 1;       // MUY DÉBIL
  if (score <= 4) return 2;       // DÉBIL
  if (score <= 5) return 3;       // MEDIA
  return 4;                       // FUERTE
}


function updateStrength() {
  const level = calculateStrength();
  const bars = strengthBars.querySelectorAll('.bar');
  const labels = ['', 'MUY DÉBIL', 'DÉBIL', 'MEDIA', 'FUERTE'];
  const classes = ['', 'too-weak', 'weak', 'medium', 'strong'];

  strengthText.textContent = labels[level] || '';

  bars.forEach((bar, index) => {
   
    bar.classList.remove('too-weak', 'weak', 'medium', 'strong', 'active');

    if (index < level) {
      bar.classList.add(classes[level]);
    }
  });
}


copyBtn.addEventListener('click', () => {
  const password = passwordText.textContent;
  if (!password || passwordText.classList.contains('placeholder')) return;

  navigator.clipboard.writeText(password).then(() => {
    copiedTooltip.classList.add('show');
    setTimeout(() => copiedTooltip.classList.remove('show'), 1500);
  }).catch(() => {
  
    const textarea = document.createElement('textarea');
    textarea.value = password;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    copiedTooltip.classList.add('show');
    setTimeout(() => copiedTooltip.classList.remove('show'), 1500);
  });
});


generateBtn.addEventListener('click', () => {
  const password = generatePassword();
  if (password) {
    passwordText.textContent = password;
    passwordText.classList.remove('placeholder');

   
    passwordDisplay.classList.remove('generated');

    void passwordDisplay.offsetWidth;
    passwordDisplay.classList.add('generated');

    updateStrength();
  }
});


[uppercaseCheck, lowercaseCheck, numbersCheck, symbolsCheck].forEach(cb => {
  cb.addEventListener('change', updateStrength);
});


updateSliderFill();
updateStrength();


const initialPassword = generatePassword();
if (initialPassword) {
  passwordText.textContent = initialPassword;
}
