const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));
app.use(express.json());

// Home page
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

// Analyze website
app.post("/analyze", async (req, res) => {

    const url = req.body.url;

    if (!url) {
        return res.status(400).json({
            error: "Please enter a website URL"
        });
    }

    try {

        const startTime = Date.now();

        const response = await axios.get(url, {
            timeout: 10000,
            headers: {
                "User-Agent": "Mozilla/5.0"
            }
        });

        const responseTime = Date.now() - startTime;

        const html = response.data;

        const $ = cheerio.load(html);

        const title = $("title").text() || "No title found";

        const metaDescription =
            $('meta[name="description"]').attr("content") ||
            "No meta description found";

        const h1Count = $("h1").length;

        let imagesWithoutAlt = 0;

        $("img").each((index, element) => {
            if (!$(element).attr("alt")) {
                imagesWithoutAlt++;
            }
        });

        const wordCount = $("body")
            .text()
            .trim()
            .split(/\s+/)
            .length;

        res.json({
            status: response.status,
            responseTime: responseTime + " ms",
            title: title,
            metaDescription: metaDescription,
            h1Count: h1Count,
            imagesWithoutAlt: imagesWithoutAlt,
            wordCount: wordCount
        });

    } catch (error) {

        res.status(400).json({
            error: "Unable to analyze this URL. Please enter a valid website."
        });

    }

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});