alert("nossas frutas: uva 40, manga 30, ")

let fruta = prompt("escolha uma fruta")

if (fruta == "uva") {

    let Uva = 40
    let desconto = Uva - (Uva * 10 / 100)
    alert(`desconto de 10% na compra:${desconto} `)
} else if (fruta == "manga") {

    let manga = 40
    let desconto = manga - (manga * 10 / 100)
    alert(`desconto de 10% na compra:${desconto} `)
}
