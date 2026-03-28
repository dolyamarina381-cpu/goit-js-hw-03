function slugify(title) {
  return title
    .trim()               // прибираємо зайві пробіли по краях
    .toLowerCase()        // переводимо в нижній регістр
    .split(/\s+/)        // розбиваємо за одним або кількома пробілами
    .join("-");         // з'єднуємо через тире
}

// Перевірка
console.log(slugify("Arrays for beginners")); 
// "arrays-for-beginners"

console.log(slugify("English for developer")); 
// "english-for-developer"

console.log(slugify("Ten secrets of JavaScript")); 
// "ten-secrets-of-javascript"

console.log(slugify("How to become a JUNIOR developer in TWO WEEKS")); 
// "how-to-become-a-junior-developer-in-two-weeks"