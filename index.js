function calcularPartida(vitorias, derrotas) {
    let saldoVitoria = vitorias - derrotas
    let nivel = ""

    if (saldoVitoria < 10) {
        nivel = "Ferro"
    } else if (saldoVitoria <= 20) {
        nivel = "Bronze"
    } else if (saldoVitoria <= 50) {
        nivel = "Prata"
    } else if (saldoVitoria <= 80) {
        nivel = "Ouro"
    } else if (saldoVitoria <= 90) {
        nivel = "Diamante"
    } else if (saldoVitoria <= 100) {
        nivel = "Lendário"
    } else {
        nivel = "Imortal"
    }

    console.log(`O Herói tem saldo de ${saldoVitoria} e está no nível de ${nivel}`)

}
    
calcularPartida(155, 63)