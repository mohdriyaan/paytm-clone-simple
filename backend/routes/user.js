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

    if(validateInputs.success){
      const userExists = await User.findOne({
        email : req.body.email
      })
      
      if(userExists){
        return res.status(409).json({
          message : "User already exists"
        })
      }

      const newUser = await User.create(req.body)
      const token = jwt.sign({userId : newUser._id}, JWT_SECRET)

      await Account.create({
        userId : newUser._id,
        balance : 1 + Math.random() * 10000
      })
      
      
      return res.status(200).json({
        message : "New User Created",
        token
      })

    }else{
      return res.status(400).json({
        message : "Incorrect Inputs"
      })
    }
  } catch (error) {
    return res.status(500).json({
      message : error.message
    })
  }
  
})

router.post("/signin",authMiddleware,async(req,res)=>{
  const user = await User.findOne({
    email : req.body.email,
    password : req.body.password
  })

  if(user._id.toString()===req.userId){
    return res.status(200).json({
      token : req.token
    })
  }else{
    return res.status(411).json({
      message : "Error while logging in"
    })
  }
})

router.put("/",authMiddleware,async(req,res)=>{ 
  const validateInputs = updateUserSchema.safeParse(req.body)

  if(!validateInputs.success){
    return res.status(411).json({
      message : "Error while updating information"
    }) 
  }
  
  await User.findByIdAndUpdate(
    req.userId,
    {$set : req.body}
  )

  return res.status(200).json({
    message : "Updated successfully"
  })

})

router.get("/bulk",authMiddleware,async(req,res)=>{
  const name = req.query.filter || ""
  const users = await User.find({
    $or : [
      {firstName : {"$regex" : name}},
      {lastName : {"$regex" : name}}
    ]
  })

  res.status(200).json({
    users
  })
   
})

module.exports = router