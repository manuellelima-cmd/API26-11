async function loadData(cepUsuario) {
    const RESPONSE = await fetch(`https://viacep.com.br/ws/${cepUsuario}/json/`);
    if (!RESPONSE.ok) {
        console.log(RESPONSE.status);
        return false;

    }
    return RESPONSE.json();

}
let cep = Number(prompt("Digita o seu cep:"));

// COMO MOSTRAR AS INFORMAÇÕES NO JAVASSCRIPT

let dados = await loadData(cep)


let body = document.querySelector("body")

body.innerHTML =

    `
<h1>Dados da pesquisa</h1>
<ul>

   <li>${dados.cep}</li>
   <li>${dados.logradouro}</li>
   <li>${dados.bairro}</li>
   <li>${dados.localização}</li>
   <li>${dados.uf}</li>
   <li>${dados.estado}</li>
   <li>${dados.regiao}</li>
   <li>${dados.ddd}</li>

    </ul>





`



