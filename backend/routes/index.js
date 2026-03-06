var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Dev Log Auto Sync API' });
});

/* GET API status */
router.get('/status', function(req, res, next) {
  res.json({
    success: true,
    message: 'Dev Log Auto Sync API is running!',
    version: '1.0.0'
  });
});

module.exports = router;
