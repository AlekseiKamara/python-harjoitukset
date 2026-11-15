const age = parseInt(prompt('Anna ikäsi:'), 10);

if (age >= 18) {
    console.log('Olet täysi-ikäinen');
} else {
    console.log('Olet alaikäinen');
}

let number=0;

while(number<10); {
    number++
    console.log(number)
}


let luvut=[5,10,15,20];

for (let i = 0; i < luvut.length; i++) {
    console.log(luvut[i]);
}

function laskeKeskiarvo(a,b) {
    const result=(a+b)/2;
    return result;
}
const sum=laskeKeskiarvo(10,20);
console.log(sum);

let luku=1;

while(luku<=5){
console.log(luku);
luku++;
}

let henkilo={
    nimi:'Matti',
    ika:25,
}
henkilo.kaupunki=('Helsinki')
console.log(henkilo.kaupunki)

function tervehdys(nimi) {
    return String('Hei, ' [nimi]);
}

const name=tervehdys('Aino');
console.log(name)

let pisteet=[12,8,15,5];

for(let i=0; i<pisteet.length; i++){
    console.log(luvut[i]);
}

