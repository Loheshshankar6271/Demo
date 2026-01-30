const express = require('express');

const app = express();

app.use(express.json());

const studentRouter = require('./Router/router');
app.use('/students', studentRouter);

app.listen(5000, () => {
    console.log('Server is running on port http://localhost:5000');
})

module.exports = app;