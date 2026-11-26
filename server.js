
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/smart_eco_parking")
.then(() => console.log("MongoDB connected successfully!"))
.catch(err => console.log("MongoDB connection error:", err));

// Schemas
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    vehicle_type: { type: String, required: true }
}, { timestamps: true });

const slotSchema = new mongoose.Schema({
    slot_number: { type: String, required: true },
    slot_type: String,
    status: String,
    price: { type: Number, required: true }
}, { timestamps: true });

const bookingSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    slot_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ParkingSlot",
        required: true
    },
    booking_date: { type: Date, required: true },
    booking_time: { type: String, required: true },
    vehicle_number: { type: String, required: true },
    status: { type: String, required: true }
}, { timestamps: true });

const ecoSchema = new mongoose.Schema({
    metric_id: { type: String, required: true, unique: true, sparse: true },
    booking_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booking",
        required: true
    },
    search_time: { type: Date, required: true },
    estimated_distance: { type: Number, required: true },
    estimated_co2: { type: Number, required: true }
}, { timestamps: true });

// Models
const User = mongoose.model("User", userSchema);
const ParkingSlot = mongoose.model("ParkingSlot", slotSchema);
const Booking = mongoose.model("Booking", bookingSchema);
const EcoMetric = mongoose.model("EcoMetric", ecoSchema);

// Allowed collections
const collections = {
    users: User,
    booking: Booking,
    eco_metrics: EcoMetric,
    parking_slots: ParkingSlot
};

// SAVE RECORD
app.post("/api/:table", async (req, res) => {
    try {
        const Model = collections[req.params.table];

        if (!Model) {
            return res.status(400).json({
                success: false,
                message: "Invalid collection"
            });
        }

        const record = await Model.create(req.body);

        res.json({
            success: true,
            message: "Record saved successfully!",
            data: record
        });

    } catch (error) {
        console.error(error);

        res.status(400).json({
            success: false,
            message: "Unable to save record. Check the entered details and IDs."
        });
    }
});

// FETCH RECORDS
app.get("/api/:table", async (req, res) => {
    try {
        const Model = collections[req.params.table];

        if (!Model) {
            return res.status(400).json({
                success: false,
                message: "Invalid collection"
            });
        }

        const records = await Model.find()
            .sort({ createdAt: -1 })
            .lean();

        res.json({
            success: true,
            data: records
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch records"
        });
    }
});

// START SERVER AFTER DATABASE CONNECTION
mongoose.connection.once("open", () => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});