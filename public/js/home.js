const logout = document.querySelector("#logout")
const body = document.querySelector("#body-card");

async function noticiaAll(){
    try{
    
        const request = await fetch('/crud-simples/api/posters',{
            method: 'GET',
            headers: { }
        })
    
    
        if(!request){
            throw new Error("");
        }
    
    
        const response = await request.json();
    
        let cards = "";
        let id = ""
        for(let  i = 0; i < response.length; i++){
            let destaque = (response[i].destaque == 1) ? "Sim" : "não";
            

            cards += `
                        <tr>
                            <td id="title">${response[i].titulo}</td>
                            <td id="cidade">${response[i].cidade}</td>
                            <td id="data">${response[i].data}</td>
                            <td id="destaque">${destaque}</td>
                            <td><button id="edit" data-id="${response[i].id}">Editar</button></td>
                            <td><button id="del" data-id="${response[i].id}">Excluir</button></td>
                        </tr>
            `;
        }
    
         body.innerHTML =  cards;

         
        const editar = document.querySelectorAll('#edit')
        const deletar = document.querySelectorAll("#del") 

        async function chamada() {

            

            editar.forEach(botao => {
                botao.addEventListener('click', async function(){
                    const id = this.dataset.id;

                        Swal.fire({ 
                            title: "Deseja editar a noticia" ,
                            icon: "info",
                            focusConfirm: false,
                            showCloseButton: true,
                            showCancelButton: true,
                            confirmButtonText: `
                                sim 
                            `,
                            cancelButtonText: `
                                não
                            `
                        });
                });
            })


            deletar.forEach(botao => {
                botao.addEventListener('click', async function(){
                    const id = this.dataset.id;

                        const  rest = await Swal.fire({
                            title: "Deseja excluir permanentemente a noticia" ,
                            icon: "question",
                            focusConfirm: false,
                            showCloseButton: true,
                            showCancelButton: true,
                            confirmButtonText: `
                                sim 
                            `,
                            cancelButtonText: `
                                não
                            `
                        });
            
                        async function del() {
                        
                            const request = await fetch(`/crud-simples/api/noticias/delete/${id}`, {
                                method: 'POST',
                                headers: {
                                    'Content-Type' : 'application/json'
                                }
                            });
            
                            if(!request){
                                throw new Error("");
                            }
            
                            const response = await request.json();
                            
                            let status = response[0] ? "success" : "error";
                            await Swal.fire({
                                icon: status,
                                title: status === "success" ? "Exclusão concluida" : "Exclusão falhou"
                            })

                            if (response[0]) {
                                await noticiaAll();
                            }
                        }
            
            
                    if(rest.isConfirmed){
                            del();
                    }
            
                })
            })
        }
        chamada();
    }catch(error){

    }
        
}


noticiaAll();


logout.addEventListener("click", function(){

    async function logoute() {
        
        const response = await fetch("/crud-simples/app/logout" ,{
            method: "POST",
            headers: { 'Content-Type' : 'application/json' },
        });

        if(!response){
             throw new Error("")
        }

        const resultado = await response.json();
        if(resultado.sucesso){
            Swal.fire({
                 title: "logout realizado com sucesso",
                 icon: 'success'
            })

            setTimeout(() => {
                    window.location.href = "/crud-simples/app";
            }, 1500)
        }
    }

    logoute();
});


const noticiais = document.querySelector("#cadasatrarNoticiais");

noticiais.addEventListener("click", function(){
        noticiais;
});

let cidades  = document.querySelector('#cid')

async function getCidades(){

    try{
        const requisicao = await fetch('/crud-simples/api/posters/cidades',{
            method: 'GET',
            headers: {
    
            }
        });

        if(!requisicao){
            throw new Error("Falhou");
        }

        const resultado = await requisicao.json();
        let cidade = `<option value="escolher">Escolha uma cidade</option>`;

        console.log(resultado);
        
        for(let a = 0; a < resultado.length; a++){
            cidade += `
                <option value="cid">${resultado[a].cidade}</option>
            `
        }

        cidades.innerHTML = cidade;
    }catch(error){

    }
}



getCidades();