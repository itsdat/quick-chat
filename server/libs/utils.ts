import jwt from "jsonwebtoken";

export const generateToken = (userId: any) => {
  const token = jwt.sign({ userId }, `${process.env.JWT_SECRET}`);
  return token;
};
