const express = require("express")
const router = express.Router()
const {User, Account} = require("../db.js")
const {userSchema,updateUserSchema} = require("../validation.js")
const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config.js")
const authMiddleware = require("../middleware.js")

router.post("/signup",async(req,res)=>{
  try {
    const validateInputs = userSchema.safeParse(req.body)

    if(!validateInputs.success){
      return res.status(400).json({
        message : validateInputs.error.issues[0]?.message || "Incorrect Inputs"
      })
    }

    const {firstName, lastName, email, password} = validateInputs.data

    const userExists = await User.findOne({ email })

    if(userExists){
      return res.status(409).json({
        message : "User already exists"
      })
    }

    const newUser = await User.create({firstName, lastName, email, password})
    const token = jwt.sign({userId : newUser._id}, JWT_SECRET)

    await Account.create({
      userId : newUser._id,
      balance : 1 + Math.random() * 10000
    })

    return res.status(200).json({
      message : "New User Created",
      token
    })
  } catch (error) {
    return res.status(500).json({
      message : error.message
    })
  }
})

router.post("/signin",async(req,res)=>{
  try {
    const {email, password} = req.body

    if(!email || !password){
      return res.status(400).json({
        message : "Email and password are required"
      })
    }

    const user = await User.findOne({ email }).select("+password")

    if(!user){
      return res.status(411).json({
        message : "Error while logging in"
      })
    }

    const isValidPassword = await user.comparePassword(password)

    if(!isValidPassword){
      return res.status(411).json({
        message : "Error while logging in"
      })
    }

    const token = jwt.sign({userId : user._id}, JWT_SECRET)

    return res.status(200).json({
      token
    })
  } catch (error) {
    return res.status(500).json({
      message : error.message
    })
  }
})

router.put("/",authMiddleware,async(req,res)=>{
  try {
    const validateInputs = updateUserSchema.safeParse(req.body)

    if(!validateInputs.success){
      return res.status(411).json({
        message : validateInputs.error.issues[0]?.message || "Error while updating information"
      })
    }

    const user = await User.findById(req.userId)

    if(!user){
      return res.status(404).json({
        message : "User not found"
      })
    }

    Object.assign(user, validateInputs.data)
    await user.save()

    return res.status(200).json({
      message : "Updated successfully"
    })
  } catch (error) {
    return res.status(500).json({
      message : error.message
    })
  }
})

router.get("/me",authMiddleware,async(req,res)=>{
  const user = await User.findById(req.userId)

  if(!user){
    return res.status(404).json({
      message : "User not found"
    })
  }

  return res.status(200).json({
    user : {
      _id : user._id,
      firstName : user.firstName,
      lastName : user.lastName,
      email : user.email
    }
  })
})

router.get("/bulk",authMiddleware,async(req,res)=>{
  const name = req.query.filter || ""
  const users = await User.find({
    _id : { $ne : req.userId },
    $or : [
      {firstName : {"$regex" : name, "$options" : "i"}},
      {lastName : {"$regex" : name, "$options" : "i"}}
    ]
  })

  res.status(200).json({
    users
  })
})

module.exports = router
