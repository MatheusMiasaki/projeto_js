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

function getLinkedAssetName(link){
    const asset = fetch(link);
    const assetJson = asset.json;
    return assetJson.name;
}

async function getAPICast(){
    const castURL = 'https://swapi.dev/api/people/';
    console.log(castURL);

    for (let i = 1; i <= 8; i++){
        const resposta = await fetch(`${castURL}${i}`);

        if (!resposta.ok){
            console.log('Não foi possível encontrar a API');
        }
        else{
            let jsonCast = await resposta.json();

            console.log(jsonCast);
            
            const section = document.createElement('button')
            section.className += "btn btn-primary btn-sm bg-dark";
            section.id += `element${i}`;
            const p = document.createElement('p');

            p.textContent = jsonCast.name;

            charaList.appendChild(section);
            section.appendChild(p);

            const charaAPIList = JSON.parse(localStorage.getItem('charaAPIList'));
            charaAPIList.push(jsonCast);
            localStorage.setItem('charaAPIList',JSON.stringify(charaAPIList));

            console.log(charaAPIList);
        }
    }

    console.log(charaList);
}

// i lê início de contagem
function getLocalCast(i){

    const charaAPIList = JSON.parse(localStorage.getItem('charaAPIList'));
    for (let character of charaAPIList){
        const section = document.createElement('button')
        section.className += "btn btn-primary btn-sm bg-dark";
        section.id += `element${i}`;
        const p = document.createElement('p');

        p.textContent = character.name;

        charaList.appendChild(section);
        section.appendChild(p);
        i++;
    }

}




