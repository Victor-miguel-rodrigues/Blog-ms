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