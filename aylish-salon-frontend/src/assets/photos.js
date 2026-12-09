import hair from './images/hero2.jpg';
import makeup from './images/hero3.jpg';
import nails from './images/hero1.jpg';
import grooming from './images/hero4.jpg';
const url = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;
export function photoFor(name='') {
 const n=name.toLowerCase();
 if(/bridal|makeup|wedding/.test(n)) return {src:url('photo-1522335789203-aabd1fc54bc9'),fallback:makeup};
 if(/nail|manicure|pedicure/.test(n)) return {src:url('photo-1604654894610-df63bc536371'),fallback:nails};
 if(/skin|facial|wax|polish|spa|bleach/.test(n) && !/hair/.test(n)) return {src:url('photo-1570172619644-dfd03ed5d881'),fallback:null};
 if(/beard|groom|men.s|patch|wig/.test(n)) return {src:url('photo-1503951914875-452162b0f3f1'),fallback:grooming};
 if(/colour|color|highlight|balayage/.test(n)) return {src:url('photo-1562322140-8baeececf3df'),fallback:hair};
 return {src:url('photo-1527799820374-dcf8d9d4a388'),fallback:hair};
}
export function recoverPhoto(e,fallback){if(fallback && e.currentTarget.src!==new URL(fallback,window.location.href).href){e.currentTarget.src=fallback;}else{e.currentTarget.style.display='none';}}
