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

function getLinkedAssetName(link){
    const asset = fetch(link);
    const assetJson = asset.json;
    return assetJson.name;
}

async function getAPIPlanets(){
    const planetsURL = 'https://swapi.dev/api/planets/';
    console.log(planetsURL);

    for (let i = 1; i <= 8; i++){
        const resposta = await fetch(`${planetsURL}${i}`);

        if (!resposta.ok){
            console.log('Não foi possível encontrar a API');
        }
        else{
            let jsonPlanets = await resposta.json();

            console.log(jsonPlanets);
            
            const section = document.createElement('button')
            section.className += "btn btn-primary btn-sm bg-dark";
            section.id += `element${i}`;
            const p = document.createElement('p');

            p.textContent = jsonPlanets.name;

            planetsList.appendChild(section);
            section.appendChild(p);

            const planetsAPIList = JSON.parse(localStorage.getItem('planetsAPIList'));
            planetsAPIList.push(jsonPlanets);
            localStorage.setItem('planetsAPIList',JSON.stringify(planetsAPIList));

            console.log(planetsAPIList);
        }
    }

    console.log(planetsList);
}

// i lê início de contagem
function getLocalPlanets(i){

    const planetsAPIList = JSON.parse(localStorage.getItem('planetsAPIList'));
    for (let planet of planetsAPIList){
        const section = document.createElement('button')
        section.className += "btn btn-primary btn-sm bg-dark";
        section.id += `element${i}`;
        const p = document.createElement('p');

        p.textContent = planet.name;

        planetsList.appendChild(section);
        section.appendChild(p);
        i++;
    }

}




