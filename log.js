const events = require('events');

const logEmitter = new events.EventEmitter();

logEmitter.on('game', function(){
    console.log(`The Dungeon door is Opening...`);
});

logEmitter.on('game', function(){
    console.log(`Quest Reward, Experience, Gold will be Doubled.`);
});

logEmitter.on('game', function(){
    console.log(`Raid has been Successful.`);
});

logEmitter.emit('game');