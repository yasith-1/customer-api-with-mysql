const express = require('express');
require('dotenv').config();
const customerRoutes = require('./routes/CustomerRoutes');

const app = express();
app.use(express.json());

const PORT = process.env.SERVER_PORT | 3000;

app.get('/', (req, res) => {
    res.status(200).json({ message: "Server Connected" });
});

app.listen(PORT, () => {
    console.log(`Server started and Running on PORT ${PORT}`);
});

// if app find that 'api/v1/customer' path after found then redirect to cusomerRouter
app.use('/api/customers', customerRoutes);
