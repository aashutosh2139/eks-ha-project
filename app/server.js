const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  // Shows hostname to prove load balancing is working
  res.send(`Hello from Highly Available Pod: ${process.env.HOSTNAME}`);
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});