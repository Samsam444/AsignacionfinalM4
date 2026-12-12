document.getElementById('girar').addEventListener('click', giro);
const listaPremios = [1000, 320, 300, 250, 200, 120, 100, 40, 20];
document.getElementById('gana').value = 0;
let imagenes = ["https://img.freepik.com/vector-premium/lindo-dibujo-animado-manzana-ilustracion-vectorial-manzana-roja-estilo-dibujo-grafico-plano_755719-5765.jpg",
"https://img.freepik.com/vector-premium/vector-dibujos-animados-limon-ilustracion-concepto-obra-arte-estilo-plano_871209-8604.jpg?w=1380",
"https://www.dibujos-faciles.com/wp-content/uploads/2025/02/Cherry-4-5.jpg",
"https://img.freepik.com/vector-premium/ilustracion-fruta-uva-fruta-fresca-aislada-sobre-fondo-blanco-estilo-dibujos-animados-uva-morada_597063-31.jpg",
"https://img.freepik.com/vector-premium/dibujo-dibujos-animados-pina-hoja-verde-el_1016520-49571.jpg",
"https://img.freepik.com/vector-premium/vector-sandia-dibujos-animados_1023984-20107.jpg",
"https://img.freepik.com/vector-premium/vector-dibujos-animados-pera_889056-108442.jpg?w=2000",
"https://img.freepik.com/vector-premium/ilustracion-vector-fruta-realista-vector-coco_927105-912.jpg",
"https://img.freepik.com/vector-premium/dibujo-rebanada-melon-rebaja-fruta-el_1128391-6896.jpg?w=2000"];
const c1 = document.getElementById('columna1');
const c2 = document.getElementById('columna2');
const c3 = document.getElementById('columna3');

function giro(){
    let estadoCredito = parseInt(document.getElementById('credito').value, 10) || 0;
    let estadoBet = parseInt(document.getElementById('bet').value, 10) || 0;
    let estadoGanar = parseInt(document.getElementById('gana').value, 10) || 0;
    let premio = 0;
    let result = document.getElementById('resultado')
    if(estadoCredito >= estadoBet){
        document.getElementById('credito').value = estadoCredito - estadoBet;

        let i1 = Math.floor(Math.random() * imagenes.length);
        let i2 = Math.floor(Math.random() * imagenes.length);
        let i3 = Math.floor(Math.random() * imagenes.length);
        c1.src = imagenes[i1];
        c2.src = imagenes[i2];
        c3.src = imagenes[i3];

        let listaItems = [0,0,0,0,0,0,0,0,0];
        listaItems[i1]++;
        listaItems[i2]++;
        listaItems[i3]++;  

        if(i1 == i2 && i2 == i3){
            result.textContent = "GANASTE!"
        }else{
            result.textContent = "PERDISTE! Intenta de nuevo"
        }

        for (let a = 0; a < listaItems.length; a++) {
            if (listaItems[a] === 3) {
                premio = listaPremios[a] * estadoBet;
                break;
            }
        }

        estadoGanar = estadoGanar + premio;
        document.getElementById('gana').value = estadoGanar;

        if (premio > 0) {
            estadoCredito = estadoCredito + premio;
            document.getElementById('credito').value = estadoCredito;
        }
    }
}