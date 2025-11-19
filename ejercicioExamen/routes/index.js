var express = require('express');
var router = express.Router();
 
const dataService = require('../data/dataService');
 
router.get('/', function(req, res, next) {
  res.render('index', {});
});

router.get('/videojuegos', function(req, res, next) {
  let videojuegos = dataService.getVideojuegos();
  res.render('videojuegos', { videojuegos : videojuegos });
});
 
 
router.get("/videojuego/:pid", function(req,res,next){
  let elvideojuego = dataService.getVideoJuegoId(req.params.pid);
  res.render('videojuego', { elvideojuego: elvideojuego });
});
 
module.exports = router;