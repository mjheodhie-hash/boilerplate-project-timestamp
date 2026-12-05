// index.js
// where your node app starts

// init project
var express = require('express');
var cors = require('cors');
var multer = require('multer'); // CHANGED: replaced crypto with multer
var app = express();

// ADDED: configure multer to store uploaded files in memory
var upload = multer({ storage: multer.memoryStorage() });

// enable CORS so that your API is remotely testable by FCC 
app.use(cors({ optionsSuccessStatus: 200 }));

// REMOVED: express.urlencoded and express.json (multer handles multipart/form-data)

// Serve static files
app.use(express.static('public'));

// Basic routing
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// CHANGED: replaced all /api/users routes with /api/fileanalyse
app.post("/api/fileanalyse", upload.single('upfile'), function (req, res) {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  });
});

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
