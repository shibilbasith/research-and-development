import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const getUser = async (req, res) => {
  res.status(200).json({
    message: 'User fetched successfully',
    user: {
      id: 1,
      username: 'john_doe',
      email: 'john_doe@example.com',
    },
  });
};

export const getProduct = async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 2000));

  const products = [
    { id: 1, name: 'Product A', price: 100 },
    { id: 2, name: 'Product B', price: 110 },
    { id: 3, name: 'Product C', price: 120 },
    { id: 4, name: 'Product D', price: 130 },
    { id: 5, name: 'Product E', price: 140 },
    { id: 6, name: 'Product F', price: 150 },
    { id: 7, name: 'Product G', price: 160 },
    { id: 8, name: 'Product H', price: 170 },
    { id: 9, name: 'Product I', price: 180 },
    { id: 10, name: 'Product J', price: 190 },
  ];

  res.status(200).json(products);
};

export const registerUser = async (req, res) => {
  const { username, displayName, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required!' });
  }

  const newHashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    displayName,
    email,
    hashedPassword: newHashedPassword,
  });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  const { hashedPassword, ...detailsWithoutPassword } = user.toObject();

  res.status(201).json(detailsWithoutPassword);
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'All fields are required!' });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.hashedPassword);

  if (!isPasswordCorrect) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  const { hashedPassword, ...detailsWithoutPassword } = user.toObject();

  res.status(200).json(detailsWithoutPassword);
};

export const logoutUser = async (req, res) => {
  res.clearCookie('token');

  res.status(200).json({ message: 'Logout successful' });
};
