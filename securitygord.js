const events = require('events');

const doorEmitter = new events.EventEmitter();

doorEmitter.on('access', function(data){
    console.log(' [' + data.time + ']: Access granted to Enter Level 99 Dungeon ' + data.name);
});

var counter = 3;
var totalEntries = 0;

const securityTimer = setInterval(function(){
    var personName = '';

    if (counter === 3){
        personName = 'ElKalyeNegro';
        counter--;
    } else if (counter === 2){
        personName = 'Mirai'
        counter--;

     } else if (counter === 1){
        personName = 'Blank'
        counter--;
        
    } else {
        personName = 'Feer'
        counter = 0;
    }

    doorEmitter.emit('access',  {
        name: personName,
        time: '2:13 PM'

    });

    totalEntries++;

    if (totalEntries == 4) {
        console.log('Dungeon reached maximum players. Dungeon Starting...');
        clearInterval(securityTimer);
    }



},  3000);