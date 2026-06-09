const express = require('express');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Welcome</title>
      </head>
      <body>
        <h1>Welcome to My Server</h5>
        <p>אייל המלך.</p>
      </body>
    </html>
  `);
});


app.get('/about', (req, res) => {
  res.send('<h1>About</h1><p>This is my about page.</p>');
});

app.get('/api/greeting', (req, res) => {
  const name = req.query.name || 'World';

  res.json({
    greeting: 'Hello, ' + name + '!'
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});