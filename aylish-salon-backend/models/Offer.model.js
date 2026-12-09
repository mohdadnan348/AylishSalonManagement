import mongoose from 'mongoose';
const schema = new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:120},price:{type:Number,required:true,min:0},badge:{type:String,trim:true,maxlength:60,default:''},starting:{type:Boolean,default:false},active:{type:Boolean,default:true}}, {timestamps:true});
export default mongoose.model('Offer',schema);
