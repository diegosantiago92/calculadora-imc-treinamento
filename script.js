const peso = document.querySelector('#peso');
const altura = document.querySelector('#altura');
const botao = document.querySelector('#botao')
const resultado = document.querySelector('#resultado')

function calcularImc(peso, altura){
    let totalImc = peso / (altura * altura);
    if(totalImc < 18.5){
        resultado.classList.add("resultado-atencao")
        return "Baixo Peso"
    } else if(totalImc >= 18.5 && totalImc <= 24.9){
        resultado.classList.add("resultado-normal")
        return "Peso normal ou adequado"
    } else if(totalImc >= 25.0 && totalImc <= 29.9){
        resultado.classList.add("resultado-atencao")
        return "Sobrepeso"
    } else if(totalImc >= 30.0 && totalImc <= 34.9){
        resultado.classList.add("resultado-perigo")
        return "Obesidade Grau I"
    } else if(totalImc >= 35.0 && totalImc <= 39.9){
        resultado.classList.add("resultado-perigo")
        return "Obesidade Grau II"
    } else{
        resultado.classList.add("resultado-perigo")
        return "Obesidade Grau III (Grave)"
    }
}

botao.addEventListener("click", function() {
    resultado.className = ""
    let pesoValor = parseFloat(peso.value)
    let alturaValor = parseFloat(altura.value)


    if(!pesoValor || !alturaValor) {
        resultado.classList.add("resultado-erro")
        resultado.style.display = "block"
        resultado.innerHTML = "Preencha os dois campos!"
        return
    }

    
    let imc = calcularImc(pesoValor, alturaValor)
    resultado.innerHTML = imc;
    resultado.style.display = "block";
})