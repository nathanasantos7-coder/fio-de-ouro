const botaoInstalar = document.getElementById("install-button");
const msgInstalar = document.getElementById("install-message");
let eventoInstalacao = null;

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    eventoInstalacao = event;
    botaoInstalar.hidden = false;
    msgInstalar.textContent = "esse aplicativo pode ser instalado";
})

botaoInstalar.addEventListener("click", ()=>{
    if (!eventoInstalacao){
        return;
    }
    eventoInstalacao.prompt();
    botaoInstalar.hidden = true;

   
})
 window.addEventListener("appinstalled", ()=>{
        msgInstalar.textContent = "o app foi instalado";
        botaoInstalar.hidden = true;
        eventoInstalacao = null
    })