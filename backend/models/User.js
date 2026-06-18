import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema ({
    username : {
        type : String,
        required : true,
        unique : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    } ,
} , {
    timestamps : true
})

userSchema.pre('save' , async function () { // next is a callback function that we call when we are done with our pre save operations
    // pre save hook is a middleware that is executed before saving a document to the database
    if (!this.isModified('password')) { // if the password is not modified then we don't need to hash it again
        return ;
    }
    const salt = await bcrypt.genSalt(10); // generate a salt with 10 rounds
    this.password = await bcrypt.hash(this.password , salt); // hash the password with the salt

})
userSchema.methods.matchPassword = async function (enteredPassword) { // this is a method that we can call on the user model to compare the entered password with the hashed password in the database
    return await bcrypt.compare(enteredPassword, this.password);
}

const User = mongoose.model('User' , userSchema);

export default User;

// "username": "Alexi10",
//  "email":"alexi62@gmail.com",
//  "password": "123456"