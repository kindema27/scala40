/* Archivio online: Firebase, con accesso Google. Questo file viene impacchettato in ../nuvola.js
   (vedi README). La configurazione non è una password: chi può leggere e scrivere lo decidono
   le regole di Firestore, che ammettono solo gli indirizzi elencati lì. */
import {initializeApp} from 'firebase/app';
import {getAuth,onAuthStateChanged,signInWithPopup,signOut,GoogleAuthProvider} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,doc,collection,setDoc,deleteDoc,onSnapshot,getDocFromServer,getDocsFromServer,writeBatch} from 'firebase/firestore';

const app=initializeApp({
  apiKey:'AIzaSyDDgGeGvqdoHe6I4WE-W-5v5d_2m94L5eQ',
  authDomain:'scala40-da338.firebaseapp.com',
  projectId:'scala40-da338',
  storageBucket:'scala40-da338.firebasestorage.app',
  messagingSenderId:'16001443751',
  appId:'1:16001443751:web:802208ce2e35ea930cf882'
});
const auth=getAuth(app);auth.languageCode='it';
const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});

export const utente=f=>onAuthStateChanged(auth,u=>f(u&&{email:u.email}));
export const accedi=()=>{const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,p)};
export const esci=()=>signOut(auth);

/* Tutto quello che c'è online, letto dal server e non dalla copia sul telefono */
export async function leggi(){
  const [c,v,m]=await Promise.all([getDocFromServer(doc(fs,'config/main')),getDocFromServer(doc(fs,'config/viste')),getDocsFromServer(collection(fs,'matches'))]);
  return{cfg:c.exists()?c.data():null,viste:v.exists()?v.data().l||[]:[],ms:m.docs.map(x=>x.data())};
}
/* Scrive più documenti: coppie [percorso, dati] */
export async function scrivi(l){for(let i=0;i<l.length;i+=400){const b=writeBatch(fs);l.slice(i,i+400).forEach(([k,d])=>b.set(doc(fs,k),d));await b.commit()}}

/* Stessa interfaccia dell'archivio nel browser. Le scritture valgono subito sul telefono e partono
   appena c'è rete, quindi non si aspetta la conferma del server. usaCopia si chiama se il server
   non risponde: da quel momento vale la copia sul telefono. */
export function archivio(avvisa){
  const giu=new Set();let fine=false;
  const opz={includeMetadataChanges:true},ascolta=(r,conv,ok,err)=>{let ult=null;const em=()=>{if(ult)ok(conv(ult,fine));else if(fine)ok({exists:false,docs:[],data(){},metadata:{fromCache:false}})};giu.add(em);const st=onSnapshot(r,opz,s=>{ult=s;em()},err);return()=>{giu.delete(em);st()}};
  const meta=(s,f)=>({fromCache:s.metadata.fromCache&&!f}),sn=(s,f)=>({id:s.id,exists:s.exists(),data:()=>s.data(),metadata:meta(s,f)});
  return{
    doc:k=>({set:async d=>{setDoc(doc(fs,k),d).catch(avvisa)},delete:async()=>{deleteDoc(doc(fs,k)).catch(avvisa)},onSnapshot:(n,e)=>ascolta(doc(fs,k),sn,n,e)}),
    collection:c=>({onSnapshot:(n,e)=>ascolta(collection(fs,c),(s,f)=>({docs:s.docs.map(x=>sn(x,f)),metadata:meta(s,f)}),n,e)}),
    usaCopia(){fine=true;giu.forEach(f=>f())}
  };
}
