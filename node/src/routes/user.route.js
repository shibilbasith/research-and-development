import express from 'express';
import { getProduct, getUser } from '../controllers/user.controller.js';

const router = express.Router();

// router.get('/:username', getUser);
// router.post("/auth/register", registerUser);
// router.post("/auth/login", loginUser);
// router.post("/auth/logout", logoutUser);
// router.post("/follow/:username", verifyToken, followUser);

router.get('/', getUser);
router.get('/product', getProduct);

export default router;
