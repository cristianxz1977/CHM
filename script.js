const productos = [
    { nombre: "MANCERA COLLECTION", precio: 1350, imagen: "perfume1.jpg" },
    { nombre: "Perfume 2", precio: 300, imagen: "perfume2.jpg" },
    { nombre: "MANCERA RED TOBACCO", precio: 350, imagen: "perfume3.jpg" },
    { nombre: "LAYTON PARFUMS DE MARLY", precio: 400, imagen: "perfume4.jpg" },
    { nombre: "DIOR SUAVAGE ELIXIR", precio: 220, imagen: "perfume5.jpg" },
    { nombre: "STROGER WITH YOU IMTENSELY", precio: 210, imagen: "perfume6.jpg" },
    { nombre: "XERJOFF ALEXANDRIA ll", precio: 310, imagen: "perfume7.jpg" },
    { nombre: "LOUIS VUITTON IMAGINATION", precio: 320, imagen: "perfume8.jpg" },
    { nombre: "BACCARAT ROUGE 540", precio: 330, imagen: "perfume9.jpg" },
    { nombre: "SANTAL 33", precio: 360, imagen: "perfume10.jpg" },
    { nombre: "TOM FORD OMBRE LEATHER", precio: 390, imagen: "perfume11.jpg" },
    { nombre: "JEAN PAUL GAULTIER LE MALE ELIXIR", precio: 200, imagen: "perfume12.jpg" },
    { nombre: "BLEU DE CHANEL PARFUM", precio: 210, imagen: "perfume13.jpg" },
    { nombre: "CREED AVENTUS", precio: 280, imagen: "perfume14.jpg" },
    { nombre: "XERJOFF NAXOS", precio: 400, imagen: "perfume15.jpg" },
    { nombre: "DIOR SUAVAGE PARFUM", precio: 400, imagen: "perfume16.jpg" },
    { nombre: "DIOR HOMME INTENSE", precio: 400, imagen: "perfume17.jpg" },
    { nombre: "LOUIS VUITTON PACIFIC CHILL", precio: 400, imagen: "perfume18.jpg" },
    { nombre: "LOUIS VUITTON METEORE", precio: 400, imagen: "perfume19.jpg" },
    { nombre: "JEAN PAUL GAULTIER PARADISE GARDEN", precio: 400, imagen: "perfume20.jpg" },
    { nombre: "VALENTINO BOIN IN ROMA INTENSE", precio: 400, imagen: "perfume21.jpg" },
    { nombre: "ACQUA DI GIO PROFONDO", precio: 400, imagen: "perfume22.jpg" },
    { nombre: "INVICTUS VICTORY ELIXIR", precio: 400, imagen: "perfume23.jpg" },
    { nombre: "JEAN PAUL GAULTIER LE BEAU LE PARFUM", precio: 400, imagen: "perfume24.jpg" },
    { nombre: "JEAN PAUL GAULTIER LE BEAU LE PARFUM", precio: 400, imagen: "perfume25.jpg" },

    // 🔥 Nuevos 50 perfumes
    { nombre: "TOM FORD BLACK ORCHID", precio: 370, imagen: "perfume26.jpg" },
    { nombre: "ARMANI CODE ABSOLU", precio: 310, imagen: "perfume27.jpg" },
    { nombre: "YSL Y EAU DE PARFUM", precio: 280, imagen: "perfume28.jpg" },
    { nombre: "VERSACE EROS FLAME", precio: 260, imagen: "perfume29.jpg" },
    { nombre: "PACO RABANNE PHANTOM PARFUM", precio: 250, imagen: "perfume30.jpg" },
    { nombre: "KILIAN ANGELS SHARE", precio: 420, imagen: "perfume31.jpg" },
    { nombre: "INITIO REHAB", precio: 450, imagen: "perfume32.jpg" },
    { nombre: "AMOUAGE REFLECTION MAN", precio: 480, imagen: "perfume33.jpg" },
    { nombre: "NISHANE HACIVAT", precio: 430, imagen: "perfume34.jpg" },
    { nombre: "CAROLINA HERRERA BAD BOY EXTREME", precio: 250, imagen: "perfume35.jpg" },
    { nombre: "PRADA LUNA ROSSA CARBON", precio: 240, imagen: "perfume36.jpg" },
    { nombre: "DOLCE & GABBANA THE ONE", precio: 260, imagen: "perfume37.jpg" },
    { nombre: "HUGO BOSS THE SCENT LE PARFUM", precio: 270, imagen: "perfume38.jpg" },
    { nombre: "CREED SILVER MOUNTAIN WATER", precio: 450, imagen: "perfume39.jpg" },
    { nombre: "MANCERA CEDRAT BOISE", precio: 310, imagen: "perfume40.jpg" },
    { nombre: "TIZIANA TERENZI KIRKE", precio: 420, imagen: "perfume41.jpg" },
    { nombre: "AJMAL KHAMRAH", precio: 180, imagen: "perfume42.jpg" },
    { nombre: "LATTAFA ASFAR", precio: 160, imagen: "perfume43.jpg" },
    { nombre: "LATTAFA OUD FOR GLORY", precio: 190, imagen: "perfume44.jpg" },
    { nombre: "RASASI HAWAS", precio: 210, imagen: "perfume45.jpg" },
    { nombre: "ARMANI ACQUA DI GIO ABSOLU", precio: 270, imagen: "perfume46.jpg" },
    { nombre: "PACO RABANNE 1 MILLION PARFUM", precio: 260, imagen: "perfume47.jpg" },
    { nombre: "TOM FORD COSTA AZZURRA", precio: 390, imagen: "perfume48.jpg" },
    { nombre: "DIPTYQUE PHILOSYKOS", precio: 350, imagen: "perfume49.jpg" },
    { nombre: "LOUIS VUITTON AFTERNOON SWIM", precio: 410, imagen: "perfume50.jpg" },
    { nombre: "MAISON MARGIELA REPLICA JAZZ CLUB", precio: 320, imagen: "perfume51.jpg" },
    { nombre: "MFK GENTLE FLUIDITY SILVER", precio: 430, imagen: "perfume52.jpg" },
    { nombre: "XERJOFF ERBA PURA", precio: 440, imagen: "perfume53.jpg" },
    { nombre: "KILIAN BLACK PHANTOM", precio: 460, imagen: "perfume54.jpg" },
    { nombre: "DIOR FAHRENHEIT PARFUM", precio: 300, imagen: "perfume56.jpg" },
    { nombre: "YSL LA NUIT DE L’HOMME", precio: 250, imagen: "perfume57.jpg" },
    { nombre: "GIVENCHY GENTLEMAN RESERVE PRIVEE", precio: 270, imagen: "perfume58.jpg" },
    { nombre: "TOM FORD TOBACCO VANILLE", precio: 450, imagen: "perfume59.jpg" },
    { nombre: "MANCERA INSTANT CRUSH", precio: 350, imagen: "perfume60.jpg" },
    { nombre: "GUCCI GUILTY ABSOLUTE", precio: 260, imagen: "perfume64.jpg" },
    { nombre: "NISHANE ANI", precio: 430, imagen: "perfume65.jpg" },
    { nombre: "MONTBLANC EXPLORER", precio: 230, imagen: "perfume66.jpg" },
    { nombre: "CHANEL ALLURE HOMME SPORT", precio: 290, imagen: "perfume67.jpg" },
    { nombre: "RALPH LAUREN POLO DEEP BLUE", precio: 270, imagen: "perfume71.jpg" },
    { nombre: "ISSEY MIYAKE L'EAU MAJEURE", precio: 240, imagen: "perfume72.jpg" },
    { nombre: "VALENTINO UOMO INTENSE", precio: 310, imagen: "perfume73.jpg" },
    { nombre: "JO MALONE WOOD SAGE & SEA SALT", precio: 350, imagen: "perfume74.jpg" },
    { nombre: "PARFUMS DE MARLY HEROD", precio: 470, imagen: "perfume75.jpg" }
];

const productContainer = document.querySelector('.product-container');
const cart = [];

function mostrarProductos() {
    productos.forEach((producto, index) => {
        const div = document.createElement('div');
        div.classList.add('product');
        div.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" width="100%">
            <h3>${producto.nombre}</h3>
            <p>Precio: $${producto.precio}</p>
            <button onclick="agregarAlCarrito(${index})">Agregar al Carrito</button>
        `;
        productContainer.appendChild(div);
    });
}

function agregarAlCarrito(index) {
    cart.push(productos[index]);
    actualizarCarrito();
}

function actualizarCarrito() {
    const cartDiv = document.getElementById('cart');
    cartDiv.innerHTML = cart.map(item => `<p>${item.nombre} - $${item.precio}</p>`).join('');
}

window.onload = mostrarProductos;
