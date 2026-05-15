const express = require('express');
const quotes = require('./quotes.json');

const app = express();

app.get('/quote/random', (req, res) => {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json(quote);
});

app.get('/quotes' , (req,res) => {
   const author = req.query.author;
   const filtered = quotes.filter(quote => quote.author === author);
   res.json(filtered);
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});