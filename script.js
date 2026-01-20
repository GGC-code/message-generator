const initialRandomPhrase = [
    "Today you ",
    "Tomorrow for sure you'll ",
    "The next person you'll meet will"
];  

const middleRandomPhrase = [
    "comit a sin ",
    "die ",
    "cook the best dish in your life "
];

const lastRandomPhrase = [
    "with your mom",
    "with your ex-girlfriend",
    "with an alien"
]

const createRandomPhrase = () => {
  const first =
    initialRandomPhrase[Math.floor(Math.random() * initialRandomPhrase.length)];

  const middle =
    middleRandomPhrase[Math.floor(Math.random() * middleRandomPhrase.length)];

  const last =
    lastRandomPhrase[Math.floor(Math.random() * lastRandomPhrase.length)];

  return first + middle + last;
}

console.log(createRandomPhrase());