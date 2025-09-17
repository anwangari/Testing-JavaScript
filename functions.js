// Capitalize function
function capitalize(str) {
    if (typeof str !== 'string' || str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  
  // Reverse string function
  function reverseString(str) {
    if (typeof str !== 'string') return str;
    return str.split('').reverse().join('');
  }
  
  // Calculator object
  const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => {
      if (b === 0) throw new Error('Division by zero');
      return a / b;
    }
  };
  
  // Caesar Cipher functions
  function shiftChar(char, shift) {
    if (!/[a-zA-Z]/.test(char)) return char; // Return non-alphabetic chars unchanged
    const isUpperCase = char === char.toUpperCase();
    const base = isUpperCase ? 65 : 97; // ASCII base for A or a
    const code = char.charCodeAt(0);
    const shifted = ((code - base + shift) % 26 + 26) % 26; // Handle negative shifts
    return String.fromCharCode(base + shifted);
  }
  
  function caesarCipher(str, shift) {
    if (typeof str !== 'string') return str;
    return str
      .split('')
      .map(char => shiftChar(char, shift))
      .join('');
  }
  
  // Analyze array function
  function analyzeArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
      return { average: null, min: null, max: null, length: 0 };
    }
    const length = arr.length;
    const sum = arr.reduce((acc, num) => acc + num, 0);
    const average = sum / length;
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    return { average, min, max, length };
  }
  
  module.exports = { capitalize, reverseString, calculator, caesarCipher, analyzeArray };