import TravelBadge from '../models/TravelBadge.js';
import UserBadge from '../models/UserBadge.js';
import Destination from '../models/Destination.js';

export const badgeCatalogue=[
 {key:'agra-taj-explorer',name:'Taj Mahal Explorer',description:'A verified journey to Agra.',category:'destination',icon:'landmark',criteria:'Verified visit to Agra',rarity:'uncommon',points:20,destinationSlug:'agra'},
 {key:'jaipur-pink-city',name:'Pink City Wanderer',description:'A verified journey through Jaipur.',category:'destination',icon:'sun',criteria:'Verified visit to Jaipur',rarity:'uncommon',points:20,destinationSlug:'jaipur'},
 {key:'dehradun-wayfinder',name:'Doon Valley Wayfinder',description:'A verified journey to Dehradun.',category:'destination',icon:'sun',criteria:'Verified visit to Dehradun',rarity:'common',points:15,destinationSlug:'dehradun'},
 {key:'gulmarg-meadow',name:'Gulmarg Meadow Walker',description:'A verified journey to Gulmarg.',category:'destination',icon:'mountain',criteria:'Verified visit to Gulmarg',rarity:'uncommon',points:20,destinationSlug:'gulmarg'},
 {key:'kashmir-valley',name:'Kashmir Valley Keeper',description:'A verified journey through Kashmir.',category:'destination',icon:'mountain',criteria:'Verified visit to Kashmir',rarity:'rare',points:25,destinationSlug:'kashmir'},
 {key:'himachal-high-roads',name:'Himachal High Roads',description:'A verified journey through Himachal Pradesh.',category:'destination',icon:'mountain',criteria:'Verified visit to Himachal Pradesh',rarity:'uncommon',points:20,destinationSlug:'himachal-pradesh'},
 {key:'goa-coast',name:'Goa Coast Collector',description:'A verified journey through Goa.',category:'destination',icon:'water',criteria:'Verified visit to Goa',rarity:'uncommon',points:20,destinationSlug:'goa'},
 {key:'sikkim-mountain',name:'Sikkim Mountain Listener',description:'A verified journey through Sikkim.',category:'destination',icon:'mountain',criteria:'Verified visit to Sikkim',rarity:'rare',points:25,destinationSlug:'sikkim'},
 {key:'meghalaya-rain',name:'Meghalaya Rain Walker',description:'A verified journey through Meghalaya.',category:'destination',icon:'water',criteria:'Verified visit to Meghalaya',rarity:'rare',points:25,destinationSlug:'meghalaya'},
 {key:'arunachal-frontier',name:'Arunachal Frontier',description:'A verified journey through Arunachal Pradesh.',category:'destination',icon:'mountain',criteria:'Verified visit to Arunachal Pradesh',rarity:'rare',points:30,destinationSlug:'arunachal-pradesh'},
 {key:'spiti-high-desert',name:'Spiti High Desert',description:'A verified journey through Spiti Valley.',category:'destination',icon:'mountain',criteria:'Verified visit to Spiti Valley',rarity:'rare',points:30,destinationSlug:'spiti-valley'},
 {key:'varanasi-soul',name:'Varanasi Soul',description:'A verified visit to the river city.',category:'destination',icon:'water',criteria:'Verified visit to Varanasi',rarity:'rare',points:25,destinationSlug:'varanasi'},
 {key:'uttarakhand-himalayan',name:'Himalayan Explorer',description:'A verified journey in Uttarakhand.',category:'destination',icon:'mountain',criteria:'Verified visit to Uttarakhand',rarity:'rare',points:25,destinationSlug:'uttarakhand'},
 {key:'rajasthan-desert',name:'Desert Nomad',description:'A verified journey through Rajasthan.',category:'destination',icon:'sun',criteria:'Verified visit to Rajasthan',rarity:'uncommon',points:20,destinationSlug:'rajasthan'},
 {key:'ladakh-adventurer',name:'Ladakh Adventurer',description:'A verified journey across Ladakh.',category:'destination',icon:'mountain',criteria:'Verified visit to Ladakh',rarity:'rare',points:30,destinationSlug:'ladakh'},
 {key:'kerala-backwater',name:'Backwater Explorer',description:'A verified journey in Kerala.',category:'destination',icon:'water',criteria:'Verified visit to Kerala',rarity:'uncommon',points:20,destinationSlug:'kerala'},
 {key:'valley-flowers',name:'Valley of Flowers',description:'A verified visit to the Uttarakhand valley.',category:'destination',icon:'mountain',criteria:'Verified visit to Valley of Flowers',rarity:'rare',points:30,destinationSlug:'valley-of-flowers'},
 {key:'nepal-explorer',name:'Nepal Explorer',description:'A verified journey in Nepal.',category:'destination',icon:'mountain',criteria:'Verified visit to Nepal',rarity:'rare',points:30,destinationSlug:'nepal'},
 {key:'first-footsteps',name:'First Footsteps',description:'Your first destination visit was verified.',category:'milestone',icon:'footprints',criteria:'One verified destination visit',rarity:'common',points:10},
 {key:'the-explorer',name:'The Explorer',description:'Five distinct destinations verified in your passport.',category:'milestone',icon:'compass',criteria:'Five distinct verified destinations',rarity:'rare',points:40},
 {key:'storyteller',name:'Storyteller',description:'Published five travel stories or reels.',category:'storytelling',icon:'book',criteria:'Five published stories or reels',rarity:'uncommon',points:25},
 {key:'mountain-soul',name:'Mountain Soul',description:'Three distinct Himalayan destinations verified in your passport.',category:'adventure',icon:'mountain',criteria:'Three verified Himalayan destination visits',rarity:'rare',points:35},
 {key:'hidden-gem-hunter',name:'Hidden Gem Hunter',description:'Three community-verified journeys through lesser-known regions.',category:'adventure',icon:'compass',criteria:'Verified visits to three of Meghalaya, Spiti Valley, Arunachal Pradesh, Uttarakhand or Sikkim',rarity:'uncommon',points:25},
 {key:'pack-of-wolves',name:'Pack of Wolves',description:'Completed a verified group journey with at least four accepted travellers.',category:'community',icon:'pack',criteria:'Verified completed group journey with four or more members',rarity:'legendary',points:60}
];

export async function ensureBadgeCatalogue(){
 await TravelBadge.bulkWrite(badgeCatalogue.map(badge=>({updateOne:{filter:{key:badge.key},update:{$setOnInsert:badge},upsert:true}})));
 const known=new Set((await TravelBadge.distinct('destinationSlug',{destinationSlug:{$ne:''}})).filter(Boolean));
 const destinations=await Destination.find({isPublished:true}).select('name slug').lean();
 const dynamic=destinations.filter(destination=>!known.has(destination.slug)).map(destination=>({key:`destination-${destination.slug}`,name:`${destination.name} Wayfinder`,description:`A destination badge for a community-verified visit to ${destination.name}.`,category:'destination',icon:'compass',criteria:`Administrator-verified visit to ${destination.name}`,rarity:'common',points:15,destinationSlug:destination.slug}));
 if(dynamic.length)await TravelBadge.bulkWrite(dynamic.map(badge=>({updateOne:{filter:{key:badge.key},update:{$setOnInsert:badge},upsert:true}})));
}

export async function awardBadge(userId,key,sourceType,sourceId){
 const badge=await TravelBadge.findOne({key,active:true}).select('_id');
 if(!badge)return false;
 try{const result=await UserBadge.updateOne({user:userId,badge:badge._id},{$setOnInsert:{user:userId,badge:badge._id,sourceType,sourceId}},{upsert:true});return result.upsertedCount===1;}
 catch(error){if(error.code===11000)return false;throw error;}
}
