const events = require('events');

const myEmitter = new events.EventEmitter();

myEmitter.on('login', function(user){
    console.log(`Node Event: ${user} Welcome... Please choose your Main Weapon.`);
});

myEmitter.emit('login', 'Mr.ElKalyeNegro');