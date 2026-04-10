const express = require('express');
const app = express();
app.use(express.json());

const chatbot = require('./routes/chatbot');
const contact = require('./routes/contact');
const apk = require('./routes/apk');
const analytics = require('./routes/analytics');

app.use('/api/chatbot', chatbot);
app.use('/api/contact', contact);
app.use('/api/apk', apk);
app.use('/api/analytics', analytics);

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log(`Server running on ${port}`));
