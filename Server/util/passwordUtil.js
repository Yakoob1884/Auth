import bcrypt from 'bcrypt'

const saltRounds = 10

const hashPassword = async (plaintextPassword) => {
  return await bcrypt.hash(plaintextPassword, saltRounds);
}

const comparePassword = async (plaintextPassword, hashedPassword) => {
  return await bcrypt.compare(plaintextPassword, hashedPassword);
}