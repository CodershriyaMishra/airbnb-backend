const express = require('express');
const app = express();

const userRouter = require('./routes/userRouter');
const hostRouter = require('./routes/hostRouter');

app.use(express.urlencoded({ extended: true }));

app.use((req,res,next) => {
  res.status(404).send("<h1>Page non found on airbnb</h1>");
});

app.use(userRouter);
app.use(hostRouter);

app.get("/", (req,res,next) => {
  res.send(`
    <html>
      <head><title>Welcome</title></head>
      <body>
        <h1>Welcome to airbnb</h1>
        <a href="/host/add-home">Add Home</a>
      </body>
    </html>
  `);
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
