//Login

// Cadastro de usuário
// Login
// Logout
// Proteção da página principal

// ============================================
// FUNÇÃO DE LOGIN
//
// Utiliza o sistema de autenticação
// do Supabase Auth
// ============================================


async function login(){


let email =
document.getElementById("email").value;



let senha =
document.getElementById("senha").value;



// Envia email e senha para o Supabase

const {data,error} = await banco.auth.signInWithPassword({

email: email,

password: senha

});



// Caso exista erro

if(error){


document.getElementById("mensagem").innerHTML =
"❌ Email ou senha inválidos";


return;


}



// Login realizado

alert("Login realizado com sucesso!");


// Vai para a tela principal

window.location.href="index.html";


}