/* auth.users
      |
      |
      ↓

usuarios

categorias

produtos

movimentacoes
*/

// ============================================
// CONEXÃO COM O SUPABASE
//
// Este arquivo cria a comunicação entre
// o JavaScript do navegador e o banco PostgreSQL
// através da API do Supabase.
// ============================================


// Importa a biblioteca do Supabase
const { createClient } = supabase;


// Dados do projeto Supabase
// Substituir pelos dados do seu projeto

const URL_SUPABASE = "https://vgaxdicuiodlerixerac.supabase.co/rest/v1/";


const CHAVE_SUPABASE = "sb_publishable_8ulOyd_HrRU0ipoEO2ON9Q_vcKaEqhf";



// Cria o cliente de conexão

const banco = createClient(

    URL_SUPABASE,

    CHAVE_SUPABASE

);