function slugify(title) {
  const slug = title.toLowerCase().split(" ").join("-");
  return slug;
}

console.log(slugify("Arrays for beginners")); // "arrays-for-beginners"
console.log(slugify("English for developer")); // "english-for-developer"
console.log(slugify("Ten secrets of JavaScript")); // "ten-secrets-of-javascript"
console.log(slugify("How to become a JUNIOR developer in TWO WEEKS")); // "how-to-become-a-junior-developer-in-two-weeks"

// toLowerCase() — превращает все буквы в маленькие.
// split(" ") — разделяет строку на массив слов по пробелам.
// join("-") — соединяет слова обратно в строку через дефисы.
