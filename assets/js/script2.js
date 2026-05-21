var addMesBtn = document.getElementById("addMes");
var mesInput = document.getElementById("nommes");
var urlApi = "https://springboottest-ztrh.onrender.com/api/mes";

addMesBtn.addEventListener("click", (event) =>{
    event.preventDefault();
    addMes();
});

async function addMes() {
    let mes = {
        nommes: mesInput.value
    }
    let response = await fetch(urlApi, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(mes)
    });
    if(response.status == 200)    {
        window.location.href = "./vsiaf.html";
    }
    else{
        alert("Error al agregar el mes");
    }
}     