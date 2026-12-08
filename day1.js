import { readFile } from 'node:fs/promises';
const dict = {}

async function fileasarray() {
    const inhalt = await readFile('./numbersday1.txt', 'utf-8')
    const zeilen = inhalt.split(/\r?\n/)
    return zeilen
}
const zahlen = await fileasarray()

function countnumbers(listofnumb) {
    for (const i of listofnumb) {
        if (dict[i] >= 1) {
            dict[i] = dict[i] + 1
        }
        else
            dict[i] = 1
    }
    return dict
}
const dictready = countnumbers(zahlen)

const arrayaslist = Object.entries(dictready)
function aufsteigendsortieren(a, b){
    if (b[1] > a[1]){
        return 1
    }
    if (a[1] > b[1]){
        return -1
    }
    else{
        return 0
    }
}
function absteigendsortieren(a, b){
    if (b[1] > a[1]){
        return -1
    }
    if (a[1] > b[1]){
        return 1
    }
    else{
        return 0
    }
}
const sortedlist = arrayaslist.sort(aufsteigendsortieren)
console.table(sortedlist.slice(0,10))
let multiplied = 1
for (const eintrag of sortedlist.slice(0,3)){
    console.log("Zahl: " + eintrag[0], "Einträge: " + eintrag[1])
    multiplied = eintrag[0] * multiplied
}
console.log("Die 3 höchsten sind multipliziert: " + multiplied)

let reversedmultiplied = 1
for (const eintrag of arrayaslist.sort(absteigendsortieren).slice(0,3)){
    reversedmultiplied = eintrag[0] * reversedmultiplied
    console.log("Zahl: " + eintrag[0], "Einträge: " + eintrag[1])
}
   
console.log("Die 3 niedrigsten sind multipliziert: " + reversedmultiplied)