const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.array('images'), (req, res) => {
  console.log('Received upload request');
  console.log(req.files);
  res.send('Upload successful');
});