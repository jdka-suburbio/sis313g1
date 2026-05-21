var mesData = document.getElementById("mesData");
var message = document.getElementById("message");
var urlApi = "https://springboottest-ztrh.onrender.com/api/mes";
async function getMesData() {
    let response = await fetch(urlApi);
    let data = await response.json();
    let tr = "";
    for(let row of data) {
        tr += "<tr>";
        tr += "<td>" + row.mes + "</td>";
        tr += "<td>" + row.nommes + "</td>";
        tr += "<td>";
        tr += "<button>Editar</button>";
        tr += "<button onClick=\"deleteMes("+row.mes+")\">Borrar</button>";
        tr += "</td>";
        tr += "</tr>";
    }
    mesData.innerHTML = tr;
}

function clearMessage() {
    message.innerHTML = "";
}

async function deleteApiMes(id)
{
    let response = await fetch(urlApi + "/" + id, {
        method: "DELETE"
    });
    if(response.status == 200)
    {
        message.style.backgroundColor = "green";
        message.innerHTML = "Mes eliminado";
        setInterval(clearMessage, 3000);
    }
    else
    {
        message.style.backgroundColor = "red";        
        message.innerHTML = "Error al eliminar el mes";
        setInterval(clearMessage, 3000);
    }
    getMesData();
}

function deleteMes(id) {
    if(confirm("¿Desea eliminar el mes con id " + id + "?")) {
        deleteApiMes(id);
    };
}

getMesData();
