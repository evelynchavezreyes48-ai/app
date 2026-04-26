import{initializeApp }from"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import{
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"

const firebaseConfig = {
  apiKey: "AIzaSyC_F8Dj3OafCOqDOUb7pbnJc1nzN8CBAEc",
  authDomain: "crud-firebase-46cae.firebaseapp.com",
  projectId: "crud-firebase-46cae",
  storageBucket: "crud-firebase-46cae.firebasestorage.app",
  messagingSenderId: "975295139786",
  appId: "1:975295139786:web:7bc06d777b9e6657080933"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let datos=[];
window.agregar =async function(){
    const nombre =document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    if(nombre=== "" || precio === ""){
        alert("Completa todos los campos");
        return;
    }
    await addDoc(collection(db,"productos"),{
        nombre,
        precio
    });
    alert("producto agregado");
    document.getElementById("nombre").value="";
    document.getElementById("precio").value ="";
    leer();

};

async function leer(){
    datos=[];
    const querySnapshot = await getDocs(collection(db,"productos"));
 
    querySnapshot.forEach((docu)=> {
        datos.push({
            id:docu.id,
            ...docu.data()
            
        });
    });
    mostrar(datos);
}

function mostrar(lista){
    const tabla=document.getElementById("tabla");
    tabla.innerHTML="";

    lista.forEach(d=> {
        tabla.innerHTML += `
        <tr>
            <td>${d.nombre}</td>
            <td>${d.precio}</td>
            <tb>
               <td>
               
                <button onclick="eliminar('${d.id}')">Eliminar</button>
                <button onclick="editar('${d.id}')">Editar</button>
            
            </tb>
        </tr>
       `;
    });
}

window.eliminar=async function (id){
    await deleteDoc(doc(db,"productos",id));
    leer();
};

window.editar=async function (id) {
    const nuevoNombre =prompt("Nuevo nombre:");
    const nuevoPrecio= prompt("Nuevo precio:");

    if (!nuevoNombre || !nuevoPrecio)return;

    await updateDoc(doc(db,"productos",id),{
        nombre:nuevoNombre,
        precio:nuevoPrecio,
    });
    leer();
};

window.filtrar=function(){
    const texto=document.getElementById("buscar").value.toLowerCase();

    const filtrados=datos.filter(d=>
        d.nombre.toLowerCase().includes(texto)
    );

    mostrar(filtrados);

};
leer();