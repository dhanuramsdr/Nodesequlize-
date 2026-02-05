import bcrypt from "bcrypt";

export const hashPassword = (password) => {
  const salt = 12;
  return bcrypt.hashSync(password, salt);
};

export const comparePassword = (password, hasedPassword) => {
  return bcrypt.compareSync(password, hasedPassword);
};
