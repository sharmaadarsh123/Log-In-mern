const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter = require('./Routes/ProductRouter');
const connectDB = require('./models/db');

require('dotenv').config();
connectDB();
const PORT = process.env.PORT || 8080;

app.get('/ping', (req, res) => {
  res.send('Hello World!');
});

app.use(bodyParser.json());
app.use(cors());
app.use('/auth', AuthRouter);
app.use('/products', ProductRouter);

app.listen(PORT, () => { 
  console.log(`Server is running on port ${PORT}`)
})
