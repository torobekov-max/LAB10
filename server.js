require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const allRoutes = require('./routes/allRoutes');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('DB Error:', err));

app.use('/api', allRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server work on port ${PORT}`));