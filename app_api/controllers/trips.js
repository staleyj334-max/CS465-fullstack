const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
// Regradless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsList = async(requestAnimationFrame, res) => {
    const q = await Model
        .find({}) // No filter, return all records
        .exec();

        // Uncomment following line to show results of query on the console
        // console.log(q);

    if(!q)
    { // Database returned no data
        return res
            .status(404)
            .json(err);
    } else { // Return resulting trip lsit
        return res
            .status(200)
            .json(q);
    }
};

// Get /trips/:tripCode - lists a single trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .find({'code' : req.params.tripCode }) // Return single record
        .exec();

        // console.log(q);

    if(!q)
    {
        return res
            .status(404)
            .json(err);
    } else {
        return res
            .status(200)
            .json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};