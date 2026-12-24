const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello! GitHub Actions CI/CD Project");
});

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        application: "GitHub Actions Project"
    });
});

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}
