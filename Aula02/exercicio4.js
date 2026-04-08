function calcular()
{
    let base, altura,  resultado;

    //entrada
    base= Number(document.getElementById("base").value);
    altura= Number(document.getElementById("altura").value);
    resultado= Number(document.getElementById("resultado").value);

    //processamento
    resultado=   (base * altura  / 2) ;



    //saida
    document.getElementById('resultado').innerHTML= '<p> A area do triangulo '
+ resultado + "</p>";

}