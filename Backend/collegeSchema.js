const mongoose = require("mongoose");

const mongoURL = "mongodb://127.0.0.1:27017/collegeDB";

const collegeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    roles: {
        type: String,
        enum: ["student", "faculty"],
        default: "student",
        required: true
    }
});

const College = mongoose.model("College", collegeSchema);

async function runCrudOperations() {
    try {
        await mongoose.connect(mongoURL);
        console.log("Connected to MongoDB");

        const newPerson = await College.create({
            name: "Arun",
            age: 20,
            email: "arun@college.edu",
            roles: "student"
        });
        console.log("Created:", newPerson);

        const newFaculty = await College.create({
            name: "Dr. Meena",
            age: 40,
            email: "meena@college.edu",
            roles: "faculty"
        });
        console.log("Created:", newFaculty);

        const allRecords = await College.find();
        console.log("All Records (find):", allRecords);

        const oneRecord = await College.findOne({ email: "arun@college.edu" });
        console.log("Single Record (findOne):", oneRecord);

        const updatedRecord = await College.findOneAndUpdate(
            { email: "arun@college.edu" },
            { age: 21 },
            { new: true }
        );
        console.log("Updated Record:", updatedRecord);

        const deletedRecord = await College.findOneAndDelete({ email: "meena@college.edu" });
        console.log("Deleted Record:", deletedRecord);
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.connection.close();
        console.log("MongoDB connection closed");
    }
}

runCrudOperations();
