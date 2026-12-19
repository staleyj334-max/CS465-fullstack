const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');
require('../models/user')
const User = mongoose.model('users');

// Validate user from JWT
const getUser = async (req, res, callback) => {
    if (req.auth && req.auth.email) {
        try {
            const user = await User.findOne({ email: req.auth.email }).exec();
            if (!user) {
                return res
                    .status(404)
                    .json({ message: "User not found" });
            }
            callback(req, res, user.name);
        } catch (err) {
            return res
                .status(404)
                .json(err);
        }
    } else {
        return res
            .status(404)
            .json({ message: "User not found" });
    }
}

// GET: /trips - lists all the trips
// Regradless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsList = async (req, res) => {
    try {
        const q = await Model
            .find({}) // No filter, return all records
            .exec();

        // Uncomment following line to show results of query on the console
        // console.log(q);

        if (!q || q.length === 0) { // Database returned no data
            return res
                .status(404)
                .json({ message: "No trips found" });
        }
        // Return resulting trip lsit
        return res
            .status(200)
            .json(q);
    } catch (err) {
        return res
            .stataus(500)
            .json(err);
    }

};

// Get /trips/:tripCode - lists a single trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
    try {
        const q = await Model
            .find({ 'code': req.params.tripCode }) // Return single record
            .exec();

        // console.log(q);

        if (!q || q.length === 0) {
            return res
                .status(404)
                .json(err);
        }
        return res
            .status(200)
            .json(q);
    } catch (err) {
        return res
            .status(500)
            .json(err);
    }
};

// POST: /trips - Adds a new Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsAddTrip = async (req, res) => {
    getUser(req, res, async (req, res) => {
        try {
            const newTrip = new Trip({
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            });

            const q = await newTrip.save();

            //Return new trip
            return res
                .status(201)
                .json(q)
        } catch (err) {
            return res
                .status(400)
                .json(err);
        }
    });
};

// PUT: /trips/:tripCode - Adds a new Trip
// Regardless of outcome, response must include HTML statuscode
// and JSON message to the requesting client
const tripsUpdateTrip = async (req, res) => {
    // Uncomment for debugging
    //console.log(req.params);
    //console.log(req.body);
    getUser(req, res, async (req, res) => {
        try {
            const q = await Model
                .findOneAndUpdate(
                    { 'code': req.params.tripCode },
                    {
                        code: req.params.tripCode,
                        name: req.body.name,
                        length: req.body.length,
                        start: new Date(req.body.start), // Explicitly cast to Date
                        resort: req.body.resort,
                        perPerson: req.body.perPerson,
                        image: req.body.image,
                        description: req.body.description
                    },
                    { returnDocument: 'after' } // Returns update document instead of old one
                )
                .exec();
            if (!q) { // Database returned no data
                return res
                    .status(400)
                    .json({ message: "Trip not found" });
            }
            return res
                .status(200)
                .json(q)
        } catch (err) {
            return res
                .status(400)
                .json(err);
        }
    });
    // Uncomment the following line to show results of operation
    // on the console
    // console.log(q);
};


module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};