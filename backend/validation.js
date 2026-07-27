const zod = require("zod")

const userSchema = zod.object({
  firstName : zod.string().min(3).max(30),
  lastName : zod.string().min(3).max(30),
  email: zod.string().trim().toLowerCase().email(),
  password: zod.string().min(8) 
})

const updateUserSchema = zod.object({
  firstName : zod.string().min(3).max(30).optional(),
  lastName : zod.string().min(3).max(30).optional(),
  password: zod.string().min(8).optional()
})
module.exports = {userSchema, updateUserSchema}