const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index", { response: null });
});

app.post("/submit", async (req, res) => {
    try {
        const response = await axios.post(
            "http://backend:8000/process",
            req.body
        );

        res.render("index", { response: response.data.message });

    } catch (error) {
        console.log(error.message);
        res.render("index", { response: "Error connecting to backend" });
    }
});

app.listen(3000, () => {
    console.log("Frontend running on port 3000");
});