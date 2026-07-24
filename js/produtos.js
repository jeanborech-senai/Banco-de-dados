//Estoque

//CRUD completo:

// Cadastrar produto
// Listar produtos
// Editar produto
// Excluir produto

// ============================================
// LISTAR PRODUTOS
//
// Busca os dados da tabela produtos
// no PostgreSQL através do Supabase
// ============================================


async function listarProdutos() {


    const { data, error } = await banco

        .from("produtos")

        .select("*");



    if (error) {

        console.log(error);

        return;

    }



    let tabela = "";



    data.forEach(produto => {


        tabela += `

<tr>

<td>${produto.nome}</td>

<td>${produto.quantidade}</td>

<td>
R$ ${produto.preco}
</td>


<td>

<button onclick="excluirProduto(${produto.id})">

Excluir

</button>


</td>


</tr>


`;


    });



    document.getElementById("listaProdutos").innerHTML = tabela;


}



// Executa ao abrir a página

listarProdutos();

// ============================================
// CADASTRAR PRODUTO
// ============================================


async function cadastrarProduto(){



let produto={


nome:
document.getElementById("nome").value,


descricao:
document.getElementById("descricao").value,


quantidade:
Number(document.getElementById("quantidade").value),


preco:
Number(document.getElementById("preco").value)



};



const {error}=await banco

.from("produtos")

.insert(produto);



if(error){

alert("Erro ao cadastrar");

console.log(error);


}else{


alert("Produto cadastrado!");

listarProdutos();


}


}

// ============================================
// EXCLUIR PRODUTO
// ============================================


async function excluirProduto(id){



let confirmar =
confirm("Deseja excluir este produto?");



if(!confirmar){

return;

}



await banco

.from("produtos")

.delete()

.eq("id",id);



listarProdutos();


}

// ============================================
// SAIR DO SISTEMA
// ============================================


async function logout(){


await banco.auth.signOut();


window.location.href="login.html";


}