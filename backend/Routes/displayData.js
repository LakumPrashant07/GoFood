const express = require('express');
const router = express.Router();

router.post('/foodData', async (req, res) => {
    try {
        res.send({
            food_items: global.food_items,
            foodCategory: global.foodCategory
        });
    } catch (error) {
        console.error("Error fetching food data:", error);
        res.status(500).send("Internal Server Error");
    }
});

module.exports = router;
