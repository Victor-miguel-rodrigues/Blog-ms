const tituloDiario = document.querySelector('#title-24h')
const paragrafo = document.querySelector("#paragrafo");
const titulo = document.querySelector('#titulo');
const local = document.querySelector("#localization");
const data = document.querySelector("#data");
const cr = document.querySelector("#cr")
const cards_container = document.querySelector("#cards")

tituloDiario.textContent = "A fuga das galinhas hoje"


async function buscarDados(){
    try{
        const response = await fetch('/crud-simples/api/posters',{
                method: "GET",
                 headers: {
                    "Content-Type": "application/json",
                },
            }
        );
   
        if(!response.ok){
           throw new Error(`Erro: ${response.status}`);
        }
   
        const dados = await response.json();
        let cards = ""

        for(let a = 0; a < dados.length; a++){
                cards += `
                    <div class="card">
                        <div class="logo-card">
                            <img src="${dados[a].imagem}" alt="${dados[a].titulo}">
                        </div>

                        <div class="card_content">
                            <div class="card_content-sub">
                                <span>${dados[a].cidade}</span>
                                <time datetime="${dados[a].data}">
                                    ${dados[a].data}
                                </time>
                            </div>

                            <h1>${dados[a].titulo}</h1>
                            <p>${dados[a].descricao}</p>

                            <a href="">Ler Notícia</a>
                        </div>
                    </div>
                </div>
            `;
        }
        cards_container.innerHTML = cards;

            
        }catch(error){
        console.error('Erro ao consumir a API:', error);
    }
}

function slug(title){

}


buscarDados();