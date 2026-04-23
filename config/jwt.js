import jwt from "jsonwebtoken"

export const generateToken = (userId) => {
  return jwt.sign(
    {
    userId: user.id,
    role: user.role.name,
  },
     process.env.JWT_SECRET,{
    expiresIn: "7d"
  });
  

};