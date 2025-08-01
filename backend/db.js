const mongoose = require('mongoose');

const mongoURI = 'mongodb+srv://hadiyalnilesh7:Nilesh%401234@cluster0.7vhhwas.mongodb.net/gofoodmern?retryWrites=true&w=majority';

const mongoDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB");

        const foodCollection = mongoose.connection.db.collection("food_items");
        const categoryCollection = mongoose.connection.db.collection("foodCategory");

        // Use await instead of callback style
        const foodItems = await foodCollection.find({}).toArray();
        const foodCategories = await categoryCollection.find({}).toArray();

        // Set globals
        global.food_items = foodItems;
        global.foodCategory = foodCategories;

        // console.log("Food Items:", global.food_items);
        // console.log("Food Categories:", global.foodCategory);

    } catch (err) {
        console.error("Error connecting to MongoDB:", err);
    }
};

module.exports = mongoDB;





