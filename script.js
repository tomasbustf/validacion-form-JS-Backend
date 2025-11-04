
const firebaseConfig = {
  apiKey: "AIzaSyCiKgar4bzdnAx0sw4ndwYsPDTL7qRsjaU",
  authDomain: "datos-de-formulario-8d00e.firebaseapp.com",
  projectId: "datos-de-formulario-8d00e",
  storageBucket: "datos-de-formulario-8d00e.firebasestorage.app",
  messagingSenderId: "226515747709",
  appId: "1:226515747709:web:52fa3a1c40d70ddd624214",
  measurementId: "G-M05YZD401G"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);


// Initialize Cloud Firestore and get a reference to the service
const db = firebase.firestore();


document.getElementById('formulario').addEventListener('submit',(event)=>{
    event.preventDefault()

    //Validar campo nombre
    let entradaNombre = document.getElementById('name')
    let errorNombre = document.getElementById('nameError')

    if(entradaNombre.value.trim() == ''){
        errorNombre.textContent = 'Porfavor, introduce un nombre'
        errorNombre.classList.add('error-message')
    }else{
        errorNombre.textContent = ''
        errorNombre.classList.remove('error-message')
    }

    //Validar correo

    let emailEntrada = document.getElementById('email')
    let emailError = document.getElementById('emailError')
    let patternEmail = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i //Patron de validacion mail

    if(patternEmail.test(emailEntrada.value) == false){
        emailError.textContent = 'Porfavor, introduce un email valido'
        emailError.classList.add('error-message')
    }else{
        emailError.textContent = ''
        emailError.classList.remove('error-message')
    }


    //Validar la contraseña

    let contrasenaEntrada = document.getElementById('password')
    let contrasenaError = document.getElementById('passwordError')
    let patternContrasena = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8,15}/

    if(patternContrasena.test(contrasenaEntrada.value) == false){
        contrasenaError.textContent = 'Porfavor ingresar una contraseña con: \nMinimo 8 caracteres Maximo 15 \nAl menos una letra mayúscula\nAl menos una letra minucula\nAl menos un dígito\nNo espacios en blanco\nAl menos 1 caracter especial'
        contrasenaError.classList.add('error-message')
    }else{
        contrasenaError.textContent = ''
        contrasenaError.classList.remove('error-message')
    }

    //Si todos los campos son validos enviar formulario

    if(errorNombre.textContent == '' && contrasenaError.textContent == '' && emailError.textContent == ''){

        //Backend que recibe informacion

        db.collection("users").add({
            nombre: entradaNombre.value,
            email: emailEntrada.value,
            password: contrasenaEntrada.value
        })
        .then((docRef) => {
            alert('El formulario se ha enviado con exito', docRef.id)
            document.getElementById('formulario').reset();
        })
        .catch((error) => {
            alert(error)
        });





    }
})