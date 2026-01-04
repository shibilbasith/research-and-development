import express from 'express';
import userRouter from './src/routes/user.route.js';
import commentRouter from './src/routes/comment.route.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
// import fileUpload from 'express-fileupload'

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(cookieParser());
// app.use(fileUpload());

app.use('/users', userRouter);
app.use('/comments', commentRouter);

app.use((error, req, res, next) => {
  res.status(error.status || 500);
  res.json({
    message: error.message || 'Something went wrong!',
    status: error.status,
    stack: error.stack,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
