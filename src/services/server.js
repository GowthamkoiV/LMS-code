const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const app = express();

// CORS configuration
const corsOptions = {
  origin: 'http://localhost:4200', // Replace with your Angular app's URL
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware to enable CORS
app.use(cors(corsOptions));

// Middleware to handle preflight requests
app.options('*', cors(corsOptions));

// Middleware to parse JSON bodies
app.use(express.json());

// Define the path to the directory containing the PDFs
const pdfDir = 'D:/VIDEO/SUB00011es01';

// POST endpoint to serve PDFs
app.post('/get-pdf', (req, res) => {
  const { filename } = req.body;

  if (!filename) {
    return res.status(400).send('Filename is required');
  }

  const filePath = path.join(pdfDir, filename);

  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send('File not found');
    }
    res.sendFile(filePath);
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  // console.log(`Server running on port ${port}`);
});
