const app = require("./src/app");
const { connectDB } = require("./src/config/db");
const config = require("./src/config/config");


connectDB().then(()=>{
    app.listen(config.PORT,()=>{
        console.log(`Server running on Port: ${config.PORT}`);
    });
});


