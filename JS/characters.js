const charaList = document.querySelector('#charaList')

window.onload = function (){

    if(!localStorage.charaAPIList){
        const charaAPIList = [];
        localStorage.setItem('charaAPIList', JSON.stringify(charaAPIList));
        getAPICast();
    }
    else{
        getLocalCast(1);
    }
    
    
};

async function getAPICast(){
    const castURL = 'https://swapi.dev/api/people/';

    //adquirir a contagem de objetos
    const toCountAsset = await fetch(castURL);

    if (!toCountAsset.ok){
        alert('Não foi possível encontrar a API');
        console.log('Não foi possível encontrar a API');
        return;
    }
    else {
        var totalJson = await toCountAsset.json();
    }

    for (let i = 1; i <= totalJson.count; i++){
        const resposta = await fetch(`${castURL}${i}`);

        if (!resposta.ok){
            console.log('Não foi possível encontrar a API de um elemento');
        }
        else{
            let jsonCast = await resposta.json();
            
            const section = document.createElement('li')
            section.className += "btn btn-primary btn-sm bg-dark";
            section.id += `element${i}`;
            const p1 = document.createElement('p');
            const p2 = document.createElement('p');
            p1.textContent = jsonCast.name;
            p2.textContent = `Nascimento: ${jsonCast.birth_year}`;

            charaList.appendChild(section);
            section.appendChild(p1);
            section.appendChild(p2);

            document.querySelector(`#element${i}`).addEventListener('click', function() {
                let m1 = $(criarModal(jsonCast));
                m1.modal('show');
            }, false);

            const charaAPIList = JSON.parse(localStorage.getItem('charaAPIList'));
            charaAPIList.push(jsonCast);
            localStorage.setItem('charaAPIList',JSON.stringify(charaAPIList));
        }
    }
}

// i lê início de contagem
function getLocalCast(i){

    const charaAPIList = JSON.parse(localStorage.getItem('charaAPIList'));
    for (let character of charaAPIList){
        const section = document.createElement('li')
        section.className += "btn btn-primary btn-sm bg-dark";
        section.id += `element${i}`;
        const p1 = document.createElement('p');
        const p2 = document.createElement('p');
        p1.textContent = character.name;
        p2.textContent = `Nascimento: ${character.birth_year}`;

        charaList.appendChild(section);
        section.appendChild(p1);
        section.appendChild(p2);

        document.querySelector(`#element${i}`).addEventListener('click', function() {
            let m1 = $(criarModal(character));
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
            <p>Altura: ${entity.height}</p>
            <p>Peso: ${entity.mass}</p>
            <p>Cor do cabelo: ${entity.hair_color}</p>
            <p>Cor da pele: ${entity.skin_color}</p>
            <p>Cor do olho: ${entity.eye_color}</p>
            <p>Data de Nascimento: ${entity.birth_year}</p>
            <p>Gênero: ${entity.gender}</p>
          </div>
           
        </div>
      </div>
    </div>`
}




