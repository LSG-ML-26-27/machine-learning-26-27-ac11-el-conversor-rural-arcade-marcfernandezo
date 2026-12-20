# El conversor rural. Cada preu expressa el valor en dotzens de kg
# de llenya. Així podem representar exactament 4/3 per kg de patates.
productes = ["Gallines", "Patates", "Cabres", "Ous", "Cavalls", "Llenya"]
preus = [72, 16, 60, 3, 144, 12]
menu = 0
quantitat = 1
resultat = 2
finalitzat = 3
pantalla = menu
tria = 0
pagament = 5
centims = 100
fons = scene.background_image()


def a_pes(producte: number) -> bool:
    return producte == 1 or producte == 5


def convertir(valor: number, compra: number, paga: number) -> number:
    # Tant l'entrada com la sortida compten centèsimes d'unitat.
    return valor * preus[compra] / preus[paga]


def format_pes(valor: number) -> str:
    arrodonit = Math.round(valor)
    decimals = arrodonit % 100
    separador = ","
    if decimals < 10:
        separador = ",0"
    return str(Math.floor(arrodonit / 100)) + separador + str(decimals) + " kg"


def mostra_valor(valor: number, producte: number) -> str:
    if a_pes(producte):
        return format_pes(valor)
    return str(Math.floor(valor / 100)) + " u."


def centra(text: str, y: number, color: number):
    fons.print_center(text, y, color)


def dibuixa_pi(x: number, y: number):
    fons.fill_rect(x - 1, y + 9, 3, 5, 14)
    for fila in range(6):
        fons.fill_rect(x - fila, y + fila, fila * 2 + 1, 1, 7)
        fons.fill_rect(x - fila, y + fila + 4, fila * 2 + 1, 1, 6)


def capcalera(titol: str):
    fons.fill(15)
    fons.fill_rect(0, 0, 160, 19, 8)
    fons.fill_rect(0, 18, 160, 1, 7)
    dibuixa_pi(10, 2)
    dibuixa_pi(149, 2)
    centra(titol, 6, 1)


def mostra_menu():
    capcalera("QUE VOLS COMPRAR?")
    for i in range(7):
        y = 22 + i * 12
        color = 1
        nom = "Sortir"
        if i < 6:
            nom = productes[i]
        if i == tria:
            fons.fill_rect(14, y - 1, 132, 11, 5)
            color = 15
            fons.print(">", 20, y, color)
        fons.print(nom, 34, y, color)
        if i < 6:
            unitat = "u."
            if a_pes(i):
                unitat = "kg"
            fons.print(unitat, 122, y, color)
    centra("Amunt/avall  A: tria", 110, 9)


def mostra_quantitat():
    capcalera(productes[tria])
    centra("Quina quantitat?", 28, 1)
    fons.fill_rect(21, 43, 118, 19, 5)
    centra(mostra_valor(centims, tria), 49, 15)
    centra("Amunt/avall: +/- 1", 71, 1)
    if a_pes(tria):
        centra("< >  +/- 0,01 kg", 85, 9)
    else:
        centra("< >  +/- 10 unitats", 85, 9)
    centra("A: calcula   B: torna", 108, 7)


def mostra_resultat():
    capcalera("EL TEU CANVI")
    centra("Vols: " + productes[tria], 24, 9)
    centra(mostra_valor(centims, tria), 35, 1)
    fons.fill_rect(4, 48, 152, 40, 8)
    centra("< Paga amb " + productes[pagament] + " >", 52, 5)
    cost = convertir(centims, tria, pagament)
    # Comprovem la divisibilitat abans de cap arrodoniment.
    if not a_pes(pagament) and (centims * preus[tria]) % (100 * preus[pagament]) != 0:
        centra("Calen unitats senceres", 66, 1)
        centra("Canvia la quantitat", 77, 9)
    elif cost < 0.5:
        centra("Menys de 0,01 kg", 70, 1)
    else:
        centra(mostra_valor(cost, pagament), 70, 1)
    centra("< >  Canvia el pagament", 94, 9)
    centra("A: menu   B: edita", 109, 7)


def dibuixa():
    if pantalla == menu:
        mostra_menu()
    elif pantalla == quantitat:
        mostra_quantitat()
    elif pantalla == resultat:
        mostra_resultat()
    else:
        capcalera("MERCAT TANCAT")
        centra("Fins aviat!", 55, 5)
        centra("Reinicia per tornar", 78, 1)


def mou(sentit: number, lateral: bool):
    global tria, centims, pagament
    if pantalla == menu:
        tria = (tria + sentit + 7) % 7
    elif pantalla == quantitat:
        pas = 100
        minim = 100
        if a_pes(tria):
            minim = 1
        if lateral:
            pas = 1000
            if a_pes(tria):
                pas = 1
        centims = Math.max(minim, Math.min(999900, centims + sentit * pas))
    elif pantalla == resultat:
        pagament = (pagament + sentit + 6) % 6
        if pagament == tria:
            pagament = (pagament + sentit + 6) % 6
    dibuixa()


def accepta():
    global pantalla, centims, pagament
    if pantalla == menu:
        if tria == 6:
            pantalla = finalitzat
        else:
            centims = 100
            pagament = 5
            if tria == 5:
                pagament = 0
            pantalla = quantitat
    elif pantalla == quantitat:
        pantalla = resultat
    elif pantalla == resultat:
        pantalla = menu
    dibuixa()


def torna():
    global pantalla
    if pantalla == resultat or pantalla == quantitat:
        pantalla -= 1
        dibuixa()


def amunt():
    if pantalla == menu:
        mou(-1, False)
    else:
        mou(1, False)


def avall():
    if pantalla == menu:
        mou(1, False)
    else:
        mou(-1, False)


def esquerra():
    mou(-1, True)


def dreta():
    mou(1, True)


controller.A.on_event(ControllerButtonEvent.PRESSED, accepta)
controller.B.on_event(ControllerButtonEvent.PRESSED, torna)
controller.up.on_event(ControllerButtonEvent.PRESSED, amunt)
controller.down.on_event(ControllerButtonEvent.PRESSED, avall)
controller.left.on_event(ControllerButtonEvent.PRESSED, esquerra)
controller.right.on_event(ControllerButtonEvent.PRESSED, dreta)
controller.up.on_event(ControllerButtonEvent.REPEATED, amunt)
controller.down.on_event(ControllerButtonEvent.REPEATED, avall)
controller.left.on_event(ControllerButtonEvent.REPEATED, esquerra)
controller.right.on_event(ControllerButtonEvent.REPEATED, dreta)
dibuixa()
