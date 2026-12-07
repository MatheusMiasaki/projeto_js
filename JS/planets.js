const planetsList = document.querySelector('#planetsList')

window.onload = function (){

    if(!localStorage.planetsAPIList){
        const planetsAPIList = [];
        localStorage.setItem('planetsAPIList', JSON.stringify(planetsAPIList));
        getAPIPlanets();
    }
    else{
        getLocalPlanets(1);
    }
    
    
};

async function getAPIPlanets(){
    const planetsURL = 'https://swapi.dev/api/planets/';

    //adquirir a contagem de objetos
    const toCountAsset = await fetch(planetsURL);

    if (!toCountAsset.ok){
        alert('Não foi possível encontrar a API');
        console.log('Não foi possível encontrar a API');
        return;
    }
    else {
        var totalJson = await toCountAsset.json();
    }

    for (let i = 1; i <= totalJson.count; i++){
        const resposta = await fetch(`${planetsURL}${i}`);

        if (!resposta.ok){
            console.log('Não foi possível encontrar a API de um elemento');
        }
        else{
            let jsonPlanets = await resposta.json();
            
            const section = document.createElement('li')
            section.className += "btn btn-primary btn-sm bg-dark";
            section.id += `element${i}`;
            const p1 = document.createElement('p');
            const p2 = document.createElement('p');
            p1.textContent = jsonPlanets.name;
            p2.textContent = `Clima: ${jsonPlanets.climate}`;

            planetsList.appendChild(section);
            section.appendChild(p1);
            section.appendChild(p2);

            document.querySelector(`#element${i}`).addEventListener('click', function() {
                let m1 = $(criarModal(jsonPlanets));
                m1.modal('show');
            }, false);

            const planetsAPIList = JSON.parse(localStorage.getItem('planetsAPIList'));
            planetsAPIList.push(jsonPlanets);
            localStorage.setItem('planetsAPIList',JSON.stringify(planetsAPIList));
        }
    }
}

// i lê início de contagem
function getLocalPlanets(i){

    const planetsAPIList = JSON.parse(localStorage.getItem('planetsAPIList'));
    for (let planet of planetsAPIList){
        const section = document.createElement('li')
        section.className += "btn btn-primary btn-sm bg-dark";
        section.id += `element${i}`;
        const p1 = document.createElement('p');
        const p2 = document.createElement('p');
        p1.textContent = planet.name;
        p2.textContent = `Clima: ${planet.climate}`;

        planetsList.appendChild(section);
        section.appendChild(p1);
        section.appendChild(p2);

        document.querySelector(`#element${i}`).addEventListener('click', function() {
            let m1 = $(criarModal(planet));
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
            <p>Período de rotação: ${entity.rotation_period}</p>
            <p>Período orbital: ${entity.orbital_period}</p>
            <p>Clima: ${entity.climate}</p>
            <p>Terreno: ${entity.terrain}</p>
            <p>Superfície da água: ${entity.surface_water}</p>
            <p>População: ${entity.population}</p>
          </div>
           
        </div>
      </div>
    </div>`
}




