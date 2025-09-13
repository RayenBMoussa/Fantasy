const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const playerSchema = new Schema({
    name: { type: String, required: true },
    sportType: {
        type: String,
        enum: ["soccer", "nba", "nfl", "f1"],
        required: true
    },
    position: { type: String },
    teamName: { type: String },
    stats: { type: Object, default: {} },
    value: { type: Number, required: true }, // probably always required
    isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Player", playerSchema);