

function somar() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let result = n1 + n2;

    document.getElementById("resultado").innerHTML = `Resultdo: ${result}`;

    console.log(result);

}


function subtrair() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let result = n1 - n2;

    console.log(result);

    document.getElementById("resultado").innerHTML = `Resultdo: ${result}`

}

function multiplicar() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let result = n1 * n2;

    console.log(result);

    document.getElementById("resultado").innerHTML = `Resultdo: ${result}`

}

function dividir() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let result = n1 / n2;

    console.log(result);

    document.getElementById("resultado").innerHTML = `Resultdo: ${result}`

}


function calcular() {

    somar();
    subtrair();
    multiplicar();
    dividir();


    if (document.getElementById('box1').checked) {
        result = somar();


    } else if (document.getElementById('box2').checked) {
        result = subtrair();

    }
    else if (document.getElementById('box3').checked) {

        result = multiplicar();
    }
    else {
        result = dividir();
    }


}

