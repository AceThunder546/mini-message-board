const express = require('express');

const router = express.Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

router.get('/', (req, res) => {
    res.render("index", { title: "Mini Messageboard", messages: messages })
})

router.get('/new', (req, res) => {
    res.render("new", { title: "New Message" })
})

router.post('/new', (req, res) => {
    const { messageText, messageUser } = req.body;

    messages.push({ text: messageText, user: messageUser, added: new Date() });
    res.redirect('/')
})

router.get('/messages/:id', (req, res) => {
  const { id } = req.params;
  const index = Number(id); 
  const message = messages[index]; 
  res.render('message', { title: "Message", message });
});

module.exports = router;