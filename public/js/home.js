const logout = document.querySelector("#logout")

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


    }

    logoute();
});

const editar = document.querySelector('#edit')
const deletar = document.querySelector("#del") 

editar.addEventListener('click', function(){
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


deletar.addEventListener('click', function(){
        Swal.fire({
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
});


const noticiais = document.querySelector("#cadasatrarNoticiais");

noticiais.addEventListener("submit", function(){

});