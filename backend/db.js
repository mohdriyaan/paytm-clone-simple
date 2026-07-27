const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const {MONGO_PASSWORD} = require("./config") 

mongoose.connect(`mongodb+srv://admin:${MONGO_PASSWORD}@cluster0.e2yxeao.mongodb.net/paytm`)
  .then(()=>{
    console.log("Connected to Database Success")
  })
  .catch((err)=>{
    console.log(err)
  })

const userSchema = mongoose.Schema({
  firstName : {
    type : String,
    required : [true, "First name is required"],
    trim : true,
    minLength : [3, "First Name should be at least 3 characters"],
    maxLength : [30, "First name should not exceed 30 characters" ],
    lowercase:true
  },
  lastName : {
    type : String,
    required : [true, "Last name is required"],
    trim : true,
    minLength : [3, "Last Name should be at least 3 characters"],
    maxLength : [30, "Last name should not exceed 30 characters" ],
    lowercase:true
  },
  email : {
    type: String,
    required : [true, "Email is required"],
    trim : true,
    lowercase : true,
  },
  password : {
    type : String,
    required : [true, "Password is required"],
    trim : true,
    minLength : [8, "Password should be at least 8 characters"],
    select : false 
  }
})

const accountSchema = mongoose.Schema({
  userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true
  },
  balance : {
    type : Number,
    required : true,
  }
})

userSchema.pre("save", async function(next){
  if(!this.isModified("password")) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.comparePassword = function(candidatePassword){
  return bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model("User",userSchema)
const Account = mongoose.model("Account",accountSchema)

module.exports = {User, Account}
