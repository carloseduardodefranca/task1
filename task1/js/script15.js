var peso = Number(prompt("Informe seu peso"))
var altura = Number(prompt("Informe sua altura"))

var calculo =   peso / (altura * altura)


alert(`IMC ${calculo.toFixed(2)}`)