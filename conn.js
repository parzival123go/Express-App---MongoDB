const { MongoClient } = require('mongodb');

let dbC;

module.exports = {
    connToDb: (cb) => {
        MongoClient.connect('mongodb://localhost:27017/employee')
            .then(client => {
                dbC = client.db();
                return cb(); 
            })
            .catch(err => {
                console.error(err);
                return cb(err); // Failure: pass the error to the callback
            });
    },
    getDb: () => dbC
};