const cancelar = document.querySelector("#cancelar")
const cidades = document.querySelector("#cidade")
const formulario = document.querySelector("#cadasatrarNoticiais")
const title = document.querySelector("#null")
const desc = document.querySelector('#null-text')
const categoria = document.querySelector('#null-categoria')
const cidade = document.querySelector('#null-cidade')
const data = document.querySelector('#null-data')
const url = document.querySelector('#null-url')

//null-categoria,cidade,data,null-url

cancelar.addEventListener('click',function(){
    setTimeout(() => {
            window.location.href = '/crud-simples/app/home'
    }, 1000)
})


async function getCidade(){

        try{
            const requisicao = await fetch('/crud-simples/api/posters/cidades', {
                method: 'GET',
                headers: {

                }
            })


            if(!requisicao){
                throw new Error('Falha na requisição')
            }

            let cidade = `<option value="">Selecione</option>`
            const resposta = await requisicao.json();


            for(let a = 0; a < resposta.length; a++){
                cidade += `
                    <option value="${resposta[a].cidade}">${resposta[a].cidade}</option>
                `
            }

            cidades.innerHTML = cidade;
        }catch(error){

        }
}

getCidade();


formulario.addEventListener('submit', function(event) {
    event.preventDefault();

    // Reseta todos os erros
    title.hidden = true;
    desc.hidden = true;
    categoria.hidden = true;
    cidade.hidden = true;
    data.hidden = true;

    let valido = true;

    if (formulario.titulo.value.trim() === '') {
        title.hidden = false;
        title.textContent = "Título não pode ficar vazio";
        valido = false;
    }

    if (formulario.descricao.value.trim().length < 100) {
        desc.hidden = false;
        desc.textContent = "A descrição deve possuir pelo menos 100 caracteres";
        valido = false;
    }

    if (formulario.categoria.value === '') {
        categoria.hidden = false;
        categoria.textContent = "Selecione uma categoria";
        valido = false;
    }

    if (formulario.cidade.value.trim() === '') {
        cidade.hidden = false;
        cidade.textContent = "Informe a cidade";
        valido = false;
    }

    if (formulario.data.value === '') {
        data.hidden = false;
        data.textContent = "Informe a data";
        valido = false;
    }


    if (formulario.elements.imagem.value.trim() === '') {
        url.hidden = false;
        url.textContent = "Informe a URL da imagem";
        valido = false;
    } else {
        try {
            new URL(formulario.elements.imagem.value);
        } catch {
            url.hidden = false;
            url.textContent = "URL inválida";
            valido = false;
        }
    }   

    if (valido) {
        console.log(formulario.titulo.value);
        // enviar formulário...
    }
});