import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore"
import { toast } from "react-toastify";
import { onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC89I4gBaiQ2bqBEtjgvycznA-H9KhTgIE",
  authDomain: "netlify-8e62a.firebaseapp.com",
  projectId: "netlify-8e62a",
  storageBucket: "netlify-8e62a.firebasestorage.app",
  messagingSenderId: "308284285297",
  appId: "1:308284285297:web:fc418216b15dfb030bd6d0",
  measurementId: "G-CMTH78RRPD"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

 const signUp = async (name, email, password)=>{
      try{
          const res =  await createUserWithEmailAndPassword(auth, email, password);
          const user = res.user;
          await addDoc(collection(db,"user"), {
            uid:user.uid,
            name,
            authProvider: "local",
            email,
          })
      }catch(error){
          console.log(error)
           toast.error(error.code.split('/')[1].split('-').join(" "));
      }
 }


 const login =  async(email, password)=>{
    try {
       await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" "));
    }
 }
 const logout = () =>{
    signOut(auth);
 }

 export {auth, db , login, signUp, logout}

 
// import { initializeApp } from "firebase/app";
// import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
// import { addDoc, collection, getFirestore } from "firebase/firestore"
// import { toast } from "react-toastify";
// import { onAuthStateChanged } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "AIzaSyDibNpRJ9IK5NyynIUVMTZ2C3bKyQyKvPc",
//   authDomain: "netflix-31e81.firebaseapp.com",
//   projectId: "netflix-31e81",
//   storageBucket: "netflix-31e81.firebasestorage.app",
//   messagingSenderId: "21579333672",
//   appId: "1:21579333672:web:1a42de6bd50b2ef0c8f51d"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);

//  const signUp = async (name, email, password)=>{
//       try{
//           const res =  await createUserWithEmailAndPassword(auth, email, password);
//           const user = res.user;
//           await addDoc(collection(db,"user"), {
//             uid:user.uid,
//             name,
//             authProvider: "local",
//             email,
//           })
//       }catch(error){
//           console.log(error)
//            toast.error(error.code.split('/')[1].split('-').join(" "));
//       }
//  }


//  const login =  async(email, password)=>{
//     try {
//        await signInWithEmailAndPassword(auth, email, password)
//     } catch (error) {
//         console.log(error);
//        toast.error(error.code.split('/')[1].split('-').join(" "));
//     }
//  }
//  const logout = () =>{
//     signOut(auth);
//  }

//  export {auth, db , login, signUp, logout}