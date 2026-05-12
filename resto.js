const events = require('events');

const orderSystem = new events.EventEmitter();

orderSystem.on('ready', function(orderFood){
    console.log(`Order  ${orderFood} is ready! please come to the counter.`);
});

orderSystem.emit('ready', 'Burger');
orderSystem.emit('ready', 'Pizza');
orderSystem.emit('ready', 'CokeFloat');