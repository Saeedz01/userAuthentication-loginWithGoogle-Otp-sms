const mongoose = require("mongoose")
// const config = require("config")
const dbgr = require("debug")("dev:mongoose");

mongoose
.connect(process.env.MongoDB_URI)
.then(function(){
    dbgr("connected")
    console.log("connected")
})
.catch(function(err){
    console.log(err)
})

module.exports = mongoose.connection;