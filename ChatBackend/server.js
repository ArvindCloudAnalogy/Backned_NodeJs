import app from './src/app';
import { connectDB } from './src/config/db';
import { config } from './src/config/config';

const port = config.PORT;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`🚀 Server Running on Port : ${port}`);
    });
  })
  .catch((error) => {
    console.error(error);
   
  });