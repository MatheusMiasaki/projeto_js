const charaList = document.querySelector('#charaList')

async function getCast(){
    const castURL = 'https://swapi.dev/api/people/';
    console.log(castURL);

    for (let i = 1; i <= 20; i++){
        const resposta = await fetch(`${castURL}${i}`);

        if (!resposta.ok){
            console.log('Não foi possível encontrar a API');
        }
        else{
            let jsonCast = await resposta.json();

            console.log(jsonCast);
            
            const section = document.createElement('section')
            const p = document.createElement('p');

            p.textContent = jsonCast.name;

            charaList.appendChild(section);
            section.appendChild(p);

        }
    }
}

window.onload = function (){

    if(!localStorage.apiList){
        const apiList = [];
        localStorage.setItem('Lista', JSON.stringify(apiList));
    }
    getCast();
    
};
