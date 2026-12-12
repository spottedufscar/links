// Preencha com os dados do SEU projeto no Supabase
// (Project Settings > API). Pode ficar público: essa chave "anon" só tem
// permissão de ENVIAR, as regras do banco (supabase_setup.sql) impedem o resto.
// NUNCA coloque aqui a chave "service_role".
const CONFIG = {
  SUPABASE_URL: "https://acyhqhlmnaxdccyiqmsl.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_5BhjgPIktbRtVU5Mn8gWnw_HBmh23qh",   // chave publicável (pública por desenho)
  LIMITE_ORIGINAL_MB: 30,   // tamanho máximo do arquivo escolhido (ele é reduzido para JPEG antes de subir)
  LIMITE_IMAGEM_MB: 10,     // tamanho máximo do JPEG que sobe (igual ao limite do bucket no Supabase)
  INSTAGRAM: "https://www.instagram.com/spotted_ufscar_/",
};
