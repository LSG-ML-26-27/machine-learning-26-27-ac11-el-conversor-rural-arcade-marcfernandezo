//  El conversor rural. Cada preu expressa el valor en dotzens de kg
//  de llenya. Així podem representar exactament 4/3 per kg de patates.
let productes = ["Gallines", "Patates", "Cabres", "Ous", "Cavalls", "Llenya"]
let preus = [72, 16, 60, 3, 144, 12]
let menu = 0
let quantitat = 1
let resultat = 2
let finalitzat = 3
let pantalla = menu
let tria = 0
let pagament = 5
let centims = 100
let fons = scene.backgroundImage()
function a_pes(producte: number): boolean {
    return producte == 1 || producte == 5
}

function convertir(valor: number, compra: number, paga: number): number {
    //  Tant l'entrada com la sortida compten centèsimes d'unitat.
    return valor * preus[compra] / preus[paga]
}

function format_pes(valor: number): string {
    let arrodonit = Math.round(valor)
    let decimals = arrodonit % 100
    let separador = ","
    if (decimals < 10) {
        separador = ",0"
    }

    return "" + Math.floor(arrodonit / 100) + separador + ("" + decimals) + " kg"
}

function mostra_valor(valor: number, producte: number): string {
    if (a_pes(producte)) {
        return format_pes(valor)
    }

    return "" + Math.floor(valor / 100) + " u."
}

function centra(text: string, y: number, color: number) {
    fons.printCenter(text, y, color)
}

function dibuixa_pi(x: number, y: number) {
    fons.fillRect(x - 1, y + 9, 3, 5, 14)
    for (let fila = 0; fila < 6; fila++) {
        fons.fillRect(x - fila, y + fila, fila * 2 + 1, 1, 7)
        fons.fillRect(x - fila, y + fila + 4, fila * 2 + 1, 1, 6)
    }
}

function capcalera(titol: string) {
    fons.fill(15)
    fons.fillRect(0, 0, 160, 19, 8)
    fons.fillRect(0, 18, 160, 1, 7)
    dibuixa_pi(10, 2)
    dibuixa_pi(149, 2)
    centra(titol, 6, 1)
}

function mostra_menu() {
    let y: number;
    let color: number;
    let nom: string;
    let unitat: string;
    capcalera("QUE VOLS COMPRAR?")
    for (let i = 0; i < 7; i++) {
        y = 22 + i * 12
        color = 1
        nom = "Sortir"
        if (i < 6) {
            nom = productes[i]
        }

        if (i == tria) {
            fons.fillRect(14, y - 1, 132, 11, 5)
            color = 15
            fons.print(">", 20, y, color)
        }

        fons.print(nom, 34, y, color)
        if (i < 6) {
            unitat = "u."
            if (a_pes(i)) {
                unitat = "kg"
            }

            fons.print(unitat, 122, y, color)
        }

    }
    centra("Amunt/avall  A: tria", 110, 9)
}

function mostra_quantitat() {
    capcalera(productes[tria])
    centra("Quina quantitat?", 28, 1)
    fons.fillRect(21, 43, 118, 19, 5)
    centra(mostra_valor(centims, tria), 49, 15)
    centra("Amunt/avall: +/- 1", 71, 1)
    if (a_pes(tria)) {
        centra("< >  +/- 0,01 kg", 85, 9)
    } else {
        centra("< >  +/- 10 unitats", 85, 9)
    }

    centra("A: calcula   B: torna", 108, 7)
}

function mostra_resultat() {
    capcalera("EL TEU CANVI")
    centra("Vols: " + productes[tria], 24, 9)
    centra(mostra_valor(centims, tria), 35, 1)
    fons.fillRect(4, 48, 152, 40, 8)
    centra("< Paga amb " + productes[pagament] + " >", 52, 5)
    let cost = convertir(centims, tria, pagament)
    //  Comprovem la divisibilitat abans de cap arrodoniment.
    if (!a_pes(pagament) && centims * preus[tria] % (100 * preus[pagament]) != 0) {
        centra("Calen unitats senceres", 66, 1)
        centra("Canvia la quantitat", 77, 9)
    } else if (cost < 0.5) {
        centra("Menys de 0,01 kg", 70, 1)
    } else {
        centra(mostra_valor(cost, pagament), 70, 1)
    }

    centra("< >  Canvia el pagament", 94, 9)
    centra("A: menu   B: edita", 109, 7)
}

function dibuixa() {
    if (pantalla == menu) {
        mostra_menu()
    } else if (pantalla == quantitat) {
        mostra_quantitat()
    } else if (pantalla == resultat) {
        mostra_resultat()
    } else {
        capcalera("MERCAT TANCAT")
        centra("Fins aviat!", 55, 5)
        centra("Reinicia per tornar", 78, 1)
    }

}

function mou(sentit: number, lateral: boolean) {
    let pas: number;
    let minim: number;

    if (pantalla == menu) {
        tria = (tria + sentit + 7) % 7
    } else if (pantalla == quantitat) {
        pas = 100
        minim = 100
        if (a_pes(tria)) {
            minim = 1
        }

        if (lateral) {
            pas = 1000
            if (a_pes(tria)) {
                pas = 1
            }

        }

        centims = Math.max(minim, Math.min(999900, centims + sentit * pas))
    } else if (pantalla == resultat) {
        pagament = (pagament + sentit + 6) % 6
        if (pagament == tria) {
            pagament = (pagament + sentit + 6) % 6
        }

    }

    dibuixa()
}

function amunt() {
    if (pantalla == menu) {
        mou(-1, false)
    } else {
        mou(1, false)
    }

}

function avall() {
    if (pantalla == menu) {
        mou(1, false)
    } else {
        mou(-1, false)
    }

}

function esquerra() {
    mou(-1, true)
}

function dreta() {
    mou(1, true)
}

controller.A.onEvent(ControllerButtonEvent.Pressed, function accepta() {

    if (pantalla == menu) {
        if (tria == 6) {
            pantalla = finalitzat
        } else {
            centims = 100
            pagament = 5
            if (tria == 5) {
                pagament = 0
            }

            pantalla = quantitat
        }

    } else if (pantalla == quantitat) {
        pantalla = resultat
    } else if (pantalla == resultat) {
        pantalla = menu
    }

    dibuixa()
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function torna() {

    if (pantalla == resultat || pantalla == quantitat) {
        pantalla -= 1
        dibuixa()
    }

})
controller.up.onEvent(ControllerButtonEvent.Pressed, amunt)
controller.down.onEvent(ControllerButtonEvent.Pressed, avall)
controller.left.onEvent(ControllerButtonEvent.Pressed, esquerra)
controller.right.onEvent(ControllerButtonEvent.Pressed, dreta)
controller.up.onEvent(ControllerButtonEvent.Repeated, amunt)
controller.down.onEvent(ControllerButtonEvent.Repeated, avall)
controller.left.onEvent(ControllerButtonEvent.Repeated, esquerra)
controller.right.onEvent(ControllerButtonEvent.Repeated, dreta)
dibuixa()
