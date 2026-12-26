import {initial} from './model.js';
const DB='mtb-lab-vala-052-r2';
export function openDB(){return new Promise((ok,no)=>{let r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('workspace');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
export function load(db){return new Promise((ok,no)=>{let r=db.transaction('workspace').objectStore('workspace').get('current');r.onsuccess=()=>ok(r.result||initial());r.onerror=()=>no(r.error)})}
export function save(db,d){return new Promise((ok,no)=>{let t=db.transaction('workspace','readwrite');t.objectStore('workspace').put(d,'current');t.oncomplete=ok;t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})}
export function previous(name){return new Promise((ok,no)=>{let r=indexedDB.open(name);r.onupgradeneeded=()=>r.transaction.abort();r.onerror=()=>no(r.error);r.onsuccess=()=>{let db=r.result;try{let q=db.transaction('workspace').objectStore('workspace').get('current');q.onsuccess=()=>{db.close();ok(q.result||null)};q.onerror=()=>{db.close();no(q.error)}}catch(e){db.close();no(e)}}})}
