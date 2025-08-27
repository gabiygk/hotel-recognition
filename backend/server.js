const express = require('express');
const path = require('path');
const uploadRouter = require('./routes/upload');

const app = express();
const PORT = 3001;

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/upload', uploadRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
}); 