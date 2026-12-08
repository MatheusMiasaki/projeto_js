const shipsList = document.querySelector('#shipsList')
window.onload = function (){

    if(!localStorage.shipsAPIList){
        const shipsAPIList = [];
        localStorage.setItem('shipsAPIList', JSON.stringify(shipsAPIList));
        getAPIShips();
    }
    else{
        getLocalShips(1);
    }
    
    
};

async function getAPIShips(){
    const shipsURL = 'https://swapi.dev/api/starships/';

    //adquirir a contagem de objetos
    const toCountAsset = await fetch(shipsURL);

    if (!toCountAsset.ok){
        alert('Não foi possível encontrar a API');
        console.log('Não foi possível encontrar a API');
        return;
    }
    else {
        var totalJson = await toCountAsset.json();
    }

    for (let i = 1; i <= totalJson.count; i++){
        const resposta = await fetch(`${shipsURL}${i}`);

        if (!resposta.ok){
            console.log('Não foi possível encontrar a API de um elemento');
        }
        else{
            let jsonShips = await resposta.json();
            
            const section = document.createElement('li')
            section.className += "btn btn-primary btn-sm bg-dark";
            section.id += `element${i}`;
            const p1 = document.createElement('p');
            const p2 = document.createElement('p');
            p1.textContent = jsonShips.name;
            p2.textContent = `Fabricante: ${jsonShips.manufacturer}`;

            shipsList.appendChild(section);
            section.appendChild(p1);
            section.appendChild(p2);

            document.querySelector(`#element${i}`).addEventListener('click', function() {
                let m1 = $(criarModal(jsonShips));
                m1.modal('show');
            }, false);

            const shipsAPIList = JSON.parse(localStorage.getItem('shipsAPIList'));
            shipsAPIList.push(jsonShips);
            localStorage.setItem('shipsAPIList',JSON.stringify(shipsAPIList));
        }
    }
}

// i lê início de contagem
function getLocalShips(i){

    const shipsAPIList = JSON.parse(localStorage.getItem('shipsAPIList'));
    for (let ship of shipsAPIList){
        const section = document.createElement('li')
        section.className += "btn btn-primary btn-sm bg-dark";
        section.id += `element${i}`;
        const p1 = document.createElement('p');
        const p2 = document.createElement('p');
        p1.textContent = ship.name;
        p2.textContent = `Fabricante: ${ship.manufacturer}`;

        shipsList.appendChild(section);
        section.appendChild(p1);
        section.appendChild(p2);

        document.querySelector(`#element${i}`).addEventListener('click', function() {
            let m1 = $(criarModal(ship));
            m1.modal('show');
        }, false);

        i++;
    }

}



function criarModal(entity){
    return `<div class="modal fade" id="staticBackdrop" data-backdrop="static" data-keyboard="false" tabindex="-1" aria-labelledby="staticBackdrop" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="staticBackdropLabel">${entity.name}</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <p>Modelo: ${entity.model}</p>
            <p>Fabricante: ${entity.manufacturer}</p>
            <p>Custo em créditos: ${entity.cost_in_credits}</p>
            <p>Comprimento: ${entity.length}</p>
            <p>Velocidade de entrada na atmosfera: ${entity.max_atmosphering_speed}</p>
            <p>Capacidade de pilotos: ${entity.crew}</p>
            <p>Capacidade de passageiros: ${entity.passengers}</p>
            <p>Capacidade de carga: ${entity.cargo_capacity}</p>
            <p>Duração de itens de consumo: ${entity.consumables}</p>
            <p>Nota do hyperdrive: ${entity.hyperdrive_rating}</p>
            <p>MGLT: ${entity.MGLT}</p>
            <p>Tipo da nave: ${entity.starship_class}</p>
          </div>
           
        </div>
      </div>
    </div>`
}




