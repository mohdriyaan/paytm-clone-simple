const express = require("express")
const router = express.Router()
const {Account, User} = require("../db")
const authMiddleware = require("../middleware")
const { default: mongoose } = require("mongoose")

router.get("/balance",authMiddleware,async(req,res)=>{

  const account = await Account.findOne({
    userId : req.userId
  })

  if(!account){
    return res.status(400).json({
      message : "User does not exist"
    })
  }

  res.status(200).json({
    balance : account.balance
  })
})

router.post("/transfer",authMiddleware,async(req,res)=>{
  // Bad Solution
  // const {to, amount} = req.body

  // const account = await Account.findOne({
  //   userId : req.userId 
  // })
  
  // if(account.balance < amount){
  //   return res.status(400).json({
  //     message : "Insufficient Balance"
  //   })
  // }

  // const anotherUserExists = await Account.findOne({
  //   userId : to 
  // })
  
  // if(!anotherUserExists){
  //   return res.status(400).json({
  //     message : "Transfer failed. Invalid account."
  //   })
  // }

  // await Account.updateOne(
  //   {userId : req.userId},
  //   {$inc : {balance : -amount}}
  // )

  // await Account.updateOne(
  //   {userId : to},
  //   {$inc : {balance : amount}}
  // )

  // return res.status(200).json({
  //   message : "Account transfer successfully"
  // })

  // Better solution
  const session = await mongoose.startSession()

  try{
    session.startTransaction()

    const {to, amount} = req.body

    if(!to || typeof amount!=="number" || amount <= 0){
      await session.abortTransaction()
      return res.status(400).json({
        message : "Invalid Transfer Details"
      })
    }

    if(to===req.userId){
      await session.abortTransaction()
      return res.status(400).json({
        message : "You cannot send money to yourself."
      })
    }

    const account = await Account.findOne({
      userId : req.userId 
    }).session(session)

    if(!account){
      await session.abortTransaction()
      return res.status(400).json({
        message : "Account does not exist"
      })
    }
    
    if(account.balance < amount){
      await session.abortTransaction()
      return res.status(400).json({
        message : "Balance Not Sufficient"
      })
    }

    const anotherUserExists = await Account.findOne({
      userId : to 
    }).session(session)
    
    if(!anotherUserExists){
      await session.abortTransaction()
      return res.status(400).json({
        message : "Transfer failed. Invalid account."
      })
    }

    await Account.updateOne(
      {userId : req.userId},
      {$inc : {balance : -amount}}
    ).session(session)

    await Account.updateOne(
      {userId : to},
      {$inc : {balance : amount}}
    ).session(session)

    await session.commitTransaction()

    return res.status(200).json({
      message : "Account transfer successfully"
    })

  }catch(err){
    await session.abortTransaction()
    return res.status(500).json({
      message : err.message
    })
  }finally{
    session.endSession()
  }
  
})

module.exports = router