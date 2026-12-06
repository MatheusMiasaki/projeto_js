
const planetsURL = 'https://swapi.dev/api/planets';
const shipsURL = 'https://swapi.dev/api/starships';

window.onload = function (){

    if(!localStorage.apiList){
        const apiList = [];
        localStorage.setItem('Lista', JSON.stringify(apiList));
    }

};