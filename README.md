# El conversor rural

Obre [MakeCode Arcade](https://arcade.makecode.com/) i importa el fitxer [arcade-conversor-rural.png](arcade-conversor-rural.png?raw=true) des de l'ordinador. El codi font és a [main.py](main.py).

## Com es juga

1. Tria què vols comprar amb les fletxes i prem **A**.
2. Puja o baixa la quantitat amb ↑ i ↓. Amb ← i → pots ajustar el pes de 10 en 10 grams o sumar i restar 10 unitats.
3. Prem **A** per veure el cost. Amb ← i → pots canviar el producte amb què pagues. Per exemple, pots comprar 5 cavalls amb 12 cabres.
4. Prem **B** per corregir la quantitat o **A** per tornar al menú. Tria **Sortir** per tancar el mercat.

## Equivalències

| Producte | Llenya de pi |
|---|---:|
| 1 gallina | 6 kg |
| 1,5 kg de patates | 2 kg |
| 1 cabra | 5 kg |
| 12 ous | 3 kg |
| 1 cavall | 12 kg |

La funció `convertir` multiplica la quantitat pel preu del producte i divideix el resultat pel preu del mitjà de pagament. Cada punt de preu equival a 1/12 kg de llenya. El programa arrodoneix els pesos a dos decimals i avisa si el pagament requereix fraccions d'animals o d'ous.

## Pantalles generades amb el codi del joc i la font d'Arcade

| Menú | Quantitat |
|---|---|
| ![Tria de producte](docs/menu.png) | ![Tres gallines](docs/quantitat.png) |
| ![Cost de 18 kg de llenya](docs/resultat.png) | ![Avís en intentar pagar amb un cavall i mig](docs/avis.png) |
