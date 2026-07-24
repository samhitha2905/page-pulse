async function analyzeWebsite() {

    let website = document.getElementById("websiteInput").value;

    let response = await fetch("/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            url: website
        })
    });

    let result = await response.json();

    if (result.error) {
        document.getElementById("result").innerHTML = `
            <h2>Error</h2>
            <p>${result.error}</p>
        `;
        return;
    }

    document.getElementById("result").innerHTML = `
        <h2>Page Pulse Report</h2>
        <p><b>Status:</b> ${result.status}</p>
        <p><b>Response Time:</b> ${result.responseTime}</p>
        <p><b>Title:</b> ${result.title}</p>
        <p><b>Meta Description:</b> ${result.metaDescription}</p>
        <p><b>H1 Count:</b> ${result.h1Count}</p>
        <p><b>Images Without Alt:</b> ${result.imagesWithoutAlt}</p>
        <p><b>Word Count:</b> ${result.wordCount}</p>
    `;
}