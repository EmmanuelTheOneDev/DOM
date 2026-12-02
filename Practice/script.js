let btn = document.querySelector("#new-quote");
let quote = document.querySelector('.quote');
let person = document.querySelector('.person');

const quotes = [
  {
    quote: "The only way to do great work is to love what you do.",
    person: "Steve Jobs"
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    person: "Albert Einstein"
  },
  {
    quote: "It does not matter how slowly you go as long as you do not stop.",
    person: "Confucius"
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    person: "Eleanor Roosevelt"
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    person: "Winston Churchill"
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    person: "Theodore Roosevelt"
  },
  {
    quote: "The best time to plant a tree was 20 years ago. The second best time is now.",
    person: "Chinese Proverb"
  },
  {
    quote: "It always seems impossible until it's done.",
    person: "Nelson Mandela"
  },
  {
    quote: "Be yourself; everyone else is already taken.",
    person: "Oscar Wilde"
  },
  {
    quote: "Whether you think you can, or you think you can't—you're right.",
    person: "Henry Ford"
  }
];


btn.addEventListener('click', (event)=>{

    let random = Math.floor(Math.random() * quotes.length);
    
     quote.innerHTML = quotes[random].quote
     person.innerHTML = quotes[random].person
})