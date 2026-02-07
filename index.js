class Aventureiro{
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar(){
        let ataque
        switch(this.tipo){
            case "mago":
                ataque = "magia"
                console.log(`O heroi ${this.nome} do tipo ${this.tipo} atacou usando ${ataque}`)
                break

            case "guerreiro":
                ataque = "espada"
                console.log(`O heroi ${this.nome} do tipo ${this.tipo} atacou usando ${ataque}`)
                break

            case "monge":
                ataque = "artes marciais"
                console.log(`O heroi ${this.nome} do tipo ${this.tipo} atacou usando ${ataque}`)
                break

            case "ninja":
                ataque = "shuriken"
                console.log(`O heroi ${this.nome} do tipo ${this.tipo} atacou usando ${ataque}`)
                break

            default:
                console.log("O tipo de classe é invalido")
                break
        }
    }
}

let heroi = new Aventureiro("Kai", 25, "ladrao")
heroi.atacar()
