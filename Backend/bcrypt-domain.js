const bcrypt = require("bcrypt");

async function passworddemo() {

    const password = "mySecretPassword123";

    const saltRounds = 10;

    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log("Original Password:", password);
    console.log("Hashed Password:", hashedPassword);


    const isMatch = await bcrypt.compare("mySecretPassword123", hashedPassword);
    console.log("Does correct password match?", isMatch);


    const isWrongMatch = await bcrypt.compare("wrongPassword", hashedPassword);
    console.log("Does wrong password match?", isWrongMatch);
}

passworddemo();
