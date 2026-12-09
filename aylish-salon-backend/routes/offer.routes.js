import express from 'express';
import Offer from '../models/Offer.model.js';
import {protectAdmin} from '../middlewares/auth.middleware.js';
const router=express.Router();
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
const defaults=[['Hair Botox',2999],['Kerabonding',2899],['Global Hair Colour',1800],['Highlights',1500,true],['Balayage Hair Colour',2500]];
// Stable IDs and insert-only defaults: deleted offers are soft-deleted, never recreated.
const seed=async()=>{await Offer.bulkWrite(defaults.map(([name,price,starting],i)=>({updateOne:{filter:{_id:`00000000000000000000000${i+1}`},update:{$setOnInsert:{name,price,starting:!!starting,badge:'WOW • 50% OFFER',active:true}},upsert:true,timestamps:false}})));};
const fields=b=>({name:typeof b.name==='string'?b.name.trim():'',price:typeof b.price==='number'?b.price:NaN,badge:typeof b.badge==='string'?b.badge.trim():'',starting:b.starting===true,active:b.active!==false});
router.get('/',wrap(async(req,res)=>{await seed();res.json(await Offer.find({active:true}).sort({_id:1}));}));
router.get('/admin',protectAdmin,wrap(async(req,res)=>{await seed();res.json(await Offer.find().sort({_id:1}));}));
router.post('/',protectAdmin,wrap(async(req,res)=>{res.status(201).json(await Offer.create(fields(req.body)));}));
router.put('/:id',protectAdmin,wrap(async(req,res)=>{const item=await Offer.findByIdAndUpdate(req.params.id,fields(req.body),{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Offer not found'});res.json(item);}));
router.delete('/:id',protectAdmin,wrap(async(req,res)=>{const item=await Offer.findByIdAndUpdate(req.params.id,{active:false},{new:true});if(!item)return res.status(404).json({message:'Offer not found'});res.json(item);}));
router.use((err,req,res,next)=>{if(['ValidationError','CastError'].includes(err.name))return res.status(400).json({message:err.message});next(err);});
export default router;
