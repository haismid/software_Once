/*
function factorial(numero){
    let resultado = 1;
    let i = 1;

    while(i <= numero){
        resultado *= i;
        ++i;
        document.writeln(resultado + "<br>")
        document.writeln(i)
    }
    return resultado;
}
document.writeln(factorial(parseInt(prompt("Ingresa un número:"))));
*/
//-----------------------------------------------------------------------------------------------------

//Recursividad - Factorial de un número
let n = parseInt(prompt("Ingrese un número"));

function factorial(n){
    let res = 1;
    if(n == 0 || n == 1){
        res = 1;
    }else{
        res = n * factorial(n-1);
    }
    return res;
}
document.writeln("El factorial de "+n+"! es: "+factorial(n));
