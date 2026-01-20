const express = require('express');
const { connToDb,getDb } = require('./conn');
const { ObjectId } = require('mongodb');

const app = express();
const port = 3000;

app.use(express.json());
let db;

connToDb((error) => {
    if (!error) {
       app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
     });
    }
    db = getDb();
});



app.get('/employee', (req, res) => {

    const page = req.query.pg || 0;
    const perPage = 2;

    let employ = [];

    db.collection("employeeColl")
    .find()
    .sort({salary: 1})
    .skip(page * perPage)
    .limit(perPage)
    .forEach(emplo => employ.push(emplo))
    .then(() => {
        res.status(200).json(employ);
    })
    .catch(() => {
        res.status(500).json({error: 'Could not fetch the documents'});
    });

});

app.get('/employee/:id', (req, res) => {

    const empId = req.params.id;
    db.collection("employeeColl")
    .findOne({_id: new ObjectId(empId)})
    .then(emplo => {
        res.status(200).json(emplo);
    })
    .catch(() => {
        res.status(500).json({error: 'Could not fetch the document'});
    });

});

app.post('/employee', (req, res) => {

    const emplo = req.params.body;
    db.collection("employeeColl")
    .insertOne(emplo)
    .then(result => {
        res.status(201).json(result);
    })
    .catch(() => {
        res.status(500).json({error: 'Could not create a new document'});
    });
});

app.delete('/employee/:id', (req, res) => {

    const empId = req.params.id;
    db.collection("employeeColl")
    .deleteOne({_id: new ObjectId(empId)})
    .then(result => {
        res.status(200).json(result);
    })
    .catch(() => {
        res.status(500).json({error: 'Could not delete the document'});
    });

});

app.patch('/employee/:id', (req, res) => {

    const empId = req.params.id;
    const updates = req.body;
    db.collection("employeeColl")
    .updateOne({_id: new ObjectId(empId)}, {$set: updates})
    .then(result => {
        res.status(200).json(result);
    })
    .catch(() => {
        res.status(500).json({error: 'Could not update the document'});
    });

});

