const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve files from the public directory
app.use(express.static('public'));

app.listen(PORT, () => {
    console.log(`🔥 Arena live on http://localhost:${PORT}`);
});