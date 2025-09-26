const calendrierDuCrayon = {
    septembre: 10,
    octobre: 9,
    novembre: 8,
    decembre: 7,
    janvier: 6,
    fevrier: 5,
    mars: 4,
    avril: 3,
    mai: 2,
    juin: 1,
};
// fonction getCorps(mois) qui retourne le corps du crayon en fonction du mois

function getCorps(mois) {
    let floor = calendrierDuCrayon[mois];
    return "||||\n".repeat(floor);
};
console.log(getCorps("septembre"));

function getEraser(mois) {
    const twoFloors = ["septembre", "octobre", "novembre", "decembre", "janvier", "fevrier"];
    if (twoFloors.includes(mois)) {
        return "|__|\n|  |\n|__|";
    } else {
        return "|__|\n|  |";
    }
}
console.log(getEraser("fevrier"));
 function drawPencil(mois) {
    let top = " /\\\n/__\\\n";
    let corps = getCorps(mois);
    let eraser = getEraser(mois);
    return top + corps + eraser;
}
console.log(drawPencil("mars"));