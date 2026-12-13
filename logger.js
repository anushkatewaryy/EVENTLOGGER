const fs = require('fs');
const os = require('os');

const EventEmittor = require('events') //EventEmittor is a class inside events (built-in module)

class Logger extends EventEmittor {
    log (message) {
        this.emit ('message', {message})
    }
}
const logger = new Logger ()
const logFile = './eventlog.txt' 

const logToFile = (event) => {
    const logMessage = `${new Date().toISOString()} - ${event.message}`
    fs.appendFileSync(logFile, logMessage)
}