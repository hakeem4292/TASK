let mongoose =require('mongoose')

let Stafschema=new mongoose.Schema({
  email: { type: String, unique: true },
  password: {
    type:String,
    require:true
  },
});

module.exports=mongoose.model("Staf",Stafschema)
