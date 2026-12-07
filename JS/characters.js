const charaList = document.querySelector('#charaList')

window.onload = function (){

    /*if(!localStorage.apiList){*/
        const apiList = [];
        localStorage.setItem('apiList', JSON.stringify(apiList));
    /*}*/
    getCast();
    
};

function getLinkedAssetName(link){
    const asset = fetch(link);
    const assetJson = asset.json;
    return assetJson.name;
}

async function getCast(){
    const castURL = 'https://swapi.dev/api/people/';
    console.log(castURL);

    for (let i = 1; i <= 4; i++){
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

            const apiList = JSON.parse(localStorage.getItem('apiList'));
            apiList.push(jsonCast);
            localStorage.setItem('apiList',JSON.stringify(apiList));

            console.log(apiList);
        }
    }

    console.log(charaList);
}




