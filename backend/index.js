const express = require('express');
const app = express();
const cors = require('cors');
const port = 5000;
const mongoDB = require('./db');
mongoDB();

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000'); // Allow requests from any origin
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
})

app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.get('/', (req, res) => {
    res.send('Hello World from the backend!');
})

app.use(express.json()); // Middleware to parse JSON bodies
app.use("/api", require("./Routes/creatUser"));
app.use("/api", require("./Routes/displayData"));
app.use("/api", require("./Routes/orderData"));

app.listen(port, () => {
    console.log(`Backend server is running at ${port}`);
});