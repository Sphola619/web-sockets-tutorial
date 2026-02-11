var express = require('express');

//App setup
var app = express();
var server = app.listen(5000, function(){
    console.log('Listening to requests on port 5000');
});

//Static files
app.use(express.static('public'));
