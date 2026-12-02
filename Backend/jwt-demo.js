const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const jwt = require("jsonwebtoken");

const user = {
    id: "12345",
    name: "monish",
    email: "monish@gmail.com",
};

async function jwtdemo() {
    const secret = process.env.JWT_SECRET || "default_jwt_secret";

    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
        },
        secret,
        {
            expiresIn: "1h",
        }
    );

    console.log("Generated Token:", token);

    const decoded = jwt.verify(token, secret);
    console.log("Decoded Token:", decoded);

    try {
        const invalidtoken = token + "123";
        jwt.verify(invalidtoken, secret);
    } catch (error) {
        console.log("Invalid Token Error:", error.message);
    }
}

jwtdemo();