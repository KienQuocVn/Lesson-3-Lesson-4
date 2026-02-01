const app = require('./src/app');

const port = process.env.PORT || 7623;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});