const login = document.querySelector("#login");
const form = document.querySelector("#noticiais")

let limite = 10;


form.addEventListener('submit', function(event){
    event.preventDefault();
    login.hidden = false;



    async function loginForm() {
        
        const email = document.querySelector("#email");
        const password = document.querySelector("#password")
        let btn = document.querySelector("#btn")

        
        if(limite === 0){
            login.textContent = "Many request - tente novamente mais tarde";
            btn.hidden = true;
        }else{
            try {

                
                let dados = {email : email.value, senha: password.value}

                //console.log(dados)
                let response = await fetch('/crud-simples/app/login', {
                    method: 'POST',
                    headers: { 'Content-Type' : 'application/json' },
                    body: JSON.stringify(dados)
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                let resultado = await response.json();
                 
                if(resultado.sucesso){
                    login.textContent = "Login realizado com sucesso - redirecionando";
                    limite -= 1;


                        setTimeout(() => {
                            window.location.href = "/crud-simples/app/home";
                        }, 1500);

                }else{
                    login.textContent = "Login falhou senha ou email incorreto";
                    limite -= 1;
                }

                console.log(limite);
            }catch(error){
               login.textContent = 'Falha na requisição' + error;
            }
        }
    }



    loginForm()
})