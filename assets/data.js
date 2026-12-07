/* Datos compartidos de las demos — Químicos y Envases El Trébol */
window.TREBOL = (function () {
  const WA = "573057660009"; // WhatsApp sede Girardot
  const wa = (txt) =>
    "https://wa.me/" + WA + "?text=" + encodeURIComponent(txt);

  const cats = [
    { id: "dama", name: "Fragancias para dama", line: "Nuestras fragancias por familia olfativa. Te las preparamos por onza o en frasco.", icon: "bottle" },
    { id: "caballero", name: "Fragancias para caballero", line: "Fragancias de caballero y árabes por familia olfativa. Te las preparamos por onza o en frasco.", icon: "bottle" },
    { id: "frascos", name: "Frascos para perfume", line: "Escoge el modelo y el color. Te lo llenamos con la fragancia que quieras.", icon: "bottle" },
    { id: "atomizadores", name: "Atomizadores y válvulas", line: "Válvulas spray, dispensadoras y gatillos de repuesto.", icon: "spray" },
    { id: "esencias", name: "Esencias aromáticas", line: "Aromas para ambientadores, carros, lavaderos y el hogar.", icon: "flask" },
    { id: "automotriz", name: "Línea automotriz", line: "Ambientadores, siliconas, grafito y restauradores para carros y lavaderos.", icon: "car" },
    { id: "vidrio", name: "Envases de vidrio", line: "Frascos con tapa dorada, conserveros, ámbar y tapones de corcho.", icon: "bottle" },
    { id: "pet", name: "Envases PET", line: "Botellas y frascos transparentes en varios tamaños.", icon: "jug" },
    { id: "alimentos", name: "Envases para alimentos", line: "Galones y envases plásticos aptos para comida.", icon: "jug" },
    { id: "industriales", name: "Envases industriales", line: "Garrafas y envases blancos para productos de aseo y químicos.", icon: "jug" },
    { id: "materias", name: "Materias primas", line: "Bicarbonato, ácidos en polvo, benzoato, sulfato de magnesio y más.", icon: "powder" },
    { id: "aseo", name: "Aseo y hogar", line: "Varsol, vinagre industrial, alcohol antiséptico, colorantes y quitamanchas.", icon: "jug" },
  ];

  const IMG = (n) => (n ? "assets/p/" + n + ".webp" : null);
  // P(cat, nombre, descripción, imagen, etiqueta, variantes, capacidad)
  // variantes: [{ c: "Color", hex: "#...", img: "archivo" }] — sin img = solo opción de texto
  const P = (cat, name, desc, img, tag, variants, ml) => {
    const v = variants ? variants.map((x) => ({ c: x.c, hex: x.hex || null, img: x.img ? IMG(x.img) : null })) : null;
    const first = img ? (img.startsWith("assets/") ? img : IMG(img)) : v && v[0].img;
    return { cat, name, desc, img: first || null, tag, variants: v, ml: ml || null };
  };
  const V = (c, hex, img) => ({ c, hex, img });

  const products = [
    P("frascos", "Frasco labrado", "Vidrio con relieve en punta de diamante y tapa a juego.", null, "Más pedidos", [
      V("Dorado", "#d9b23c", "frasco-perfume-labrado-dorado"), V("Rojo", "#b3121f", "frasco-perfume-labrado-rojo"), V("Azul", "#1d3fb8", "frasco-perfume-labrado-azul"),
      V("Morado", "#7a22b8", "frasco-perfume-labrado-morado"), V("Naranja", "#e0761b", "frasco-perfume-labrado-naranja"), V("Humo", "#3a3a40", "frasco-perfume-labrado-humo")], "50 ml"),
    P("frascos", "Frasco corazón", "Vidrio en forma de corazón, ideal para regalo. También en morado, verde oscuro, rosado, amarillo y celeste.", null, "Para regalo", [
      V("Rojo", "#c4141f", "frasco-perfume-corazon-rojo"), V("Dorado", "#d6b85a", "frasco-perfume-corazon-dorado"), V("Azul", "#2bb6d6", "frasco-perfume-corazon-azul")], "50 ml"),
    P("frascos", "Frasco corazón fucsia", "Corazón de vidrio transparente con tapa fucsia metalizada.", "frasco-perfume-corazon-fucsia"),
    P("frascos", "Frasco cuadrado", "Vidrio grueso con tapa metalizada.", null, null, [
      V("Naranja", "#c9772e", "frasco-perfume-cuadrado-naranja-n"), V("Negro", "#2a2d2c", "frasco-perfume-cuadrado-negro"), V("Rosado", "#d24d8e", "frasco-perfume-cuadrado-rosado"), V("Fucsia", "#c81f8f", "frasco-perfume-cuadrado-fucsia")], "50 ml"),
    P("frascos", "Frasco cuadrado negro mate", "Vidrio negro mate con tapa cuadrada, elegante y sobrio.", "frasco-perfume-cuadrado-negro-mate", null, null, "50 ml"),
    P("frascos", "Frasco cuadrado grande", "Vidrio cuadrado de tapa alta. Colores: negro y rosado.", "frasco-coco-100", null, null, "100 ml"),
    P("frascos", "Frasco delgado degradé", "Tubo de vidrio con degradé de color. Colores: azul rey, gris, morado, celeste, verde y negro.", "frasco-cartier-30", null, null, "30 ml"),
    P("frascos", "Frasco delgado de color", "Tubo de vidrio en un solo color. Colores: rosado mate, azul rey, negro, morado y rosado brillante.", "frasco-single-color-30", null, null, "30 ml"),
    P("frascos", "Frasco alto degradé", "Tubo de vidrio alto con degradé. Colores: fucsia, morado, negro y azul rey.", "frasco-cartier-60", null, null, "60 ml"),
    P("frascos", "Frasco gota", "Degradé de color con tapa plateada.", null, null, [V("Morado", "#8b2a8f", "frasco-perfume-gota-morado"), V("Negro", "#22242a", "frasco-perfume-gota-negro")], "100 ml"),
    P("frascos", "Frasco cilíndrico", "Degradé de color con tapa metalizada redonda.", null, null, [V("Ámbar", "#b8641f", "frasco-perfume-cilindrico-ambar"), V("Azul", "#1fb0d6", "frasco-perfume-cilindrico-azul"), V("Fucsia", "#c94fb5", "frasco-perfume-cilindrico-fucsia"), V("Naranja", "#e28a2a", "frasco-perfume-cilindrico-naranja")], "60 ml"),
    P("frascos", "Frasco cilíndrico tapa escalonada", "Degradé de color con tapa de diseño.", null, null, [V("Azul", "#2448c4", "frasco-perfume-cilindrico-azul-tapa-escalonada"), V("Morado", "#9a2bb8", "frasco-perfume-cilindrico-morado-tapa-escalonada")], "60 ml"),
    P("frascos", "Frasco tubo", "Tubo delgado de vidrio para llevar en el bolso.", null, null, [V("Plateado", "#c9ccd1", "frasco-perfume-tubo-plateado"), V("Negro", "#22242a", "frasco-perfume-tubo-negro"), V("Tapa azul", "#2346c8", "frasco-perfume-tubo-tapa-azul"), V("Tapa morada", "#8e2bc4", "frasco-perfume-tubo-tapa-morada")], "30 ml"),
    P("frascos", "Frasco esmerilado", "Vidrio esmerilado con atomizador.", null, null, [V("Plateado", "#c9ccd1", "frasco-esmerilado-cuadrado"), V("Fucsia", "#d6338f", "frasco-esmerilado-tapa-fucsia")], "30 ml"),
    P("frascos", "Frasco liso con atomizador", "Vidrio transparente liso con atomizador.", "frasco-perfume-cuadrado-transparente", null, null, "30 ml"),
    P("frascos", "Frasco labrado con atomizador", "Vidrio transparente con relieve y atomizador.", "frasco-perfume-cuadrado-labrado", null, null, "50 ml"),
    P("frascos", "Frasco infantil", "Frascos divertidos para perfume de niños. Te lo llenamos con el aroma que escojan.", null, null, [V("Helado", "#f3a6c8", "frasco-perfume-infantil-helado"), V("Osito", "#e8e8ee", "frasco-perfume-infantil-osito")]),
    P("frascos", "Atomizador de bolsillo", "Plástico recargable para llevar tu perfume en el bolso.", null, null, [V("Rosado", "#e58bc0", "atomizador-plastico-rosado"), V("Naranja", "#e7a33a", "atomizador-plastico-naranja")]),

    P("atomizadores", "Válvula atomizadora", "Repuesto spray para frascos y envases.", "valvula-atomizador"),
    P("atomizadores", "Válvula dispensadora (cremera)", "Para jabón líquido, cremas y geles. Boca 28 y 24, transparente y negra.", "valvula-cremera"),
    P("atomizadores", "Válvula spray boca 28", "Atomizador largo para botellas plásticas.", "valvula-spray-28"),
    P("atomizadores", "Tapa tic toc boca 28", "Tapa plástica de abrir y cerrar, transparente.", "tapa-tic-toc"),
    P("atomizadores", "Gatillo de lujo", "Pulverizador gatillo #28, negro.", "gatillo-lujo"),
    P("atomizadores", "Gatillo azul", "Gatillo para botellas de aseo y jardín.", "gatillo-atomizador-azul"),
    P("atomizadores", "Gatillo negro", "Gatillo para botellas de aseo y jardín.", "gatillo-atomizador-negro"),
    P("atomizadores", "Gatillo transparente", "Gatillo para botellas de aseo y jardín.", "gatillo-atomizador-transparente"),

    P("esencias", "Esencia Coco limón", "Aroma tropical para ambientadores y el hogar.", "esencia-coco-limon", "Más pedidos"),
    P("esencias", "Esencia Lavanda", "Aroma floral y relajante.", "esencia-lavanda"),
    P("esencias", "Esencia Fresa", "Aroma dulce y frutal.", "esencia-fresa"),
    P("esencias", "Esencia Wint", "Aroma fresco para carros y lavaderos.", "esencia-wint"),
    P("esencias", "Esencia Soft", "Aroma suave tipo ropa limpia.", "esencia-soft"),
    P("esencias", "Esencia tipo Vernel", "Aroma de suavizante para el hogar.", "esencia-vernel"),
    P("esencias", "Esencia inspirada en Hugo Boss", "Aroma masculino para carro y ambientes.", "esencia-hugo-boss"),
    P("esencias", "Esencia inspirada en Polo Sport", "Aroma fresco y deportivo.", "esencia-polo-sport"),
    P("esencias", "Esencia inspirada en Chevignon", "Aroma amaderado para carro y ambientes.", "esencia-chevignon"),
    P("esencias", "Esencia inspirada en Starwalker", "Aroma elegante para carro y ambientes.", "esencia-starwalker"),
    P("esencias", "Difusor de varillas", "Frasco de vidrio con varillas para aromatizar espacios con tu esencia favorita.", "difusor-varillas"),
    P("esencias", "Alcohol", "Para diluir esencias y preparar ambientadores.", "alcohol-botella", null, null, "500 ml"),

    P("automotriz", "Ambientadores para carro", "Esencia aromática para carro, hogar y negocio. Escoge el aroma.", "difusor-maracuya", "Más pedidos", [
      V("Canela"), V("Chicle"), V("Brisa marina"), V("Chica fresa"), V("Uva"), V("Maracuyá"), V("Hugo Boss"), V("Winty")]),
    P("automotriz", "Silicona líquida", "Brillo para tablero, llantas y plásticos.", "silicona-n", null, null, "500, 250 y 120 ml"),
    P("automotriz", "Silicona en galón", "Presentación grande para lavaderos.", "silicona-galon-n", null, null, "Galón y medio galón"),
    P("automotriz", "Restaurador de partes negras", "Devuelve el negro a plásticos, bómperes y llantas.", "restaurador-partes-negras-n", null, null, "500, 250 y 120 ml"),
    P("automotriz", "Grafito", "Para llantas y partes negras en lavaderos.", "grafito", null, null, "4.000 ml, 750 g y 375 ml"),
    P("automotriz", "Desengrasante de motor", "Limpia grasa y aceite del motor y piezas.", "desengrasante-motor", null, null, "Galón y 750 ml"),
    P("automotriz", "Glicerina", "Para lavaderos, cosmética casera y jabones.", "glicerina-n", null, null, "4.200 g, ½ galón, 600 g y 125 ml"),

    P("vidrio", "Frasco de vidrio grande tapa dorada", "Ideal para dulces, granos y conservas.", "frasco-vidrio-grande-n", null, null, "4 L"),
    P("vidrio", "Frasco conservero tapa dorada", "Vidrio alto con tapa metálica.", "frasco-vidrio-250-n", null, null, "250 ml"),
    P("vidrio", "Frasco redondo tapa dorada", "Vidrio redondo para mermeladas y cremas.", "frasco-vidrio-redondo-n", null, null, "275 ml"),
    P("vidrio", "Frasco pequeño tapa dorada", "Para muestras, dulces y regalos.", "frasco-vidrio-pequeno-tapa-dorada", null, null, "130 ml"),
    P("vidrio", "Frasco con tapa de cuadros", "Vidrio con tapa decorada estilo casero.", "frasco-vidrio-cuadros-n", null, null, "1 L"),
    P("vidrio", "Frasco ámbar", "Protege esencias y aceites de la luz.", "frasco-ambar-tapa-negra"),
    P("vidrio", "Tapones de corcho", "En varios tamaños para frascos y botellas.", "tapones-corcho"),

    P("pet", "Botella PET redonda", "Transparente. La válvula de la foto es de ejemplo: escógela aparte en Atomizadores y válvulas.", "botella-pet-redonda-n", "Más pedidos", null, "1 L"),
    P("pet", "Botella PET de 1 litro", "Transparente, con tapa rosca.", "botella-pet-1-litro-n", null, null, "1 L"),
    P("pet", "Botella PET cuello largo", "Para vinagre, alcohol y aceites.", "botella-pet-cuello-largo-n", null, null, "750 ml"),
    P("pet", "Botella PET de 500 ml", "Transparente, para bebidas y aseo.", "botella-pet-500ml-n", null, null, "500 ml"),
    P("pet", "Botella PET de cintura", "Diseño con agarre, transparente.", "botella-pet-cintura-n", null, null, "375 ml"),
    P("pet", "Envases PET pequeños", "Para muestras y emprendimientos.", "envases-pet-pequenos-n", null, null, "120, 60 y 30 ml"),
    P("pet", "Envase PET ámbar", "Para productos sensibles a la luz.", "envase-pet-ambar", null, null, "1 L"),
    P("pet", "Envase PET para jabón con dispensador", "Listo para jabón líquido y gel antibacterial.", "envase-dispensador-jabon-n", null, null, "500 ml"),
    P("pet", "Envase PET para jabón", "Combínalo con la válvula dispensadora que prefieras.", "envase-pet-jabon", null, null, "500 ml"),
    P("pet", "Botella PET para gatillo", "El gatillo de la foto es de ejemplo: escoge el que quieras en Atomizadores y válvulas.", "botella-pet-gatillo"),
    P("pet", "Frasco plástico atomizador", "Pequeño y transparente, para viaje.", "frasco-plastico-atomizador"),
    P("pet", "Frasco plástico tapa blanca", "Para muestras y laboratorio.", "frasco-plastico-tapa-blanca"),

    P("alimentos", "Galón con asa", "Plástico con tapa rosca, apto para alimentos.", "galon-con-asa", "Más pedidos", null, "2 L"),
    P("alimentos", "Galón pequeño con asa", "Tamaño práctico para jugos y lácteos.", "galon-pequeno-con-asa", null, null, "1 L"),
    P("alimentos", "Galón sin asa", "Plástico resistente con tapa rosca.", "galon-sin-asa", null, null, "½ galón"),
    P("alimentos", "Envase para yogurt de litro", "Plástico blanco con tapa rosca, para yogurt, kumis y bebidas lácteas.", "envase-plastico-blanco-litro", null, null, "1 L"),
    P("alimentos", "Envase rectangular para yogurt", "Plástico blanco para yogurt y bebidas lácteas.", "envase-plastico-rectangular"),
    P("alimentos", "Envase tapa roja", "Boca ancha para polvos, granos y especias.", "envase-pet-tapa-roja", null, null, "220 ml"),

    P("industriales", "Garrafa 4 litros", "Para productos de aseo y químicos.", "garrafa-4-litros-con-asa", null, null, "4 L"),
    P("industriales", "Galón", "Plástico blanco con tapa rosca, para químicos y productos de aseo.", "garrafa-4-litros", null, null, "1 galón"),
    P("industriales", "Envase blanco tapa negra", "Para shampoo, cremas y aseo.", "envase-blanco-tapa-negra", null, null, "500 ml"),
    P("industriales", "Tarro para crema", "Blanco con tapa, para cosmética.", "tarro-crema-blanco"),

    P("materias", "Bicarbonato de sodio", "En polvo fino.", "bicarbonato", "Más pedidos", null, "1 kg"),
    P("materias", "Ácido cítrico", "En polvo, para limpieza y preparaciones.", "acido-citrico", null, null, "1 kg"),
    P("materias", "Ácido bórico", "En polvo.", "acido-borico-n", null, null, "1 kg"),
    P("materias", "Ácido oxálico", "En polvo, para limpieza y blanqueo.", "acido-oxalico", null, null, "1 kg"),
    P("materias", "Benzoato de sodio", "Conservante en polvo.", "benzoato-de-sodio", null, null, "1 kg"),
    P("materias", "Sulfato de magnesio", "En cristales.", "sulfato-de-magnesio", null, null, "1 kg"),
    P("materias", "Oxígeno activo", "En polvo para lavado y desmanchado.", "oxigeno-activo", null, null, "1 kg"),
    P("materias", "Azufre", "En polvo.", "azufre", null, null, "1 kg"),
    P("materias", "Sal marina", "En grano.", "sal-marina", null, null, "1 kg"),
    P("materias", "Tixotrol", "Espesante en polvo para fórmulas.", "tixotrol", null, null, "1 kg"),
    P("materias", "Nonil (Arkopal)", "Tensoactivo para fabricar productos de aseo.", "nonil-arkopal", null, null, "1 kg"),
    P("materias", "Endulzante", "Endulzante en polvo para preparaciones.", "endulzante-endulmax-n", null, null, "250 g"),
    P("materias", "Colorante", "Colorante líquido para jabones y preparaciones.", "colorante-saborama", null, null, "1 kg"),

    P("aseo", "Varsol", "Desengrasante y disolvente.", "varsol"),
    P("aseo", "Vinagre industrial", "Para limpieza profunda.", "vinagre-industrial"),
    P("aseo", "Alcohol antiséptico", "En galón para casa y negocio.", "alcohol-antiseptico-galon"),
    P("aseo", "Colorante textil", "Para teñir ropa en caliente o en frío.", "colorante-textil-polaris-frio"),
    P("aseo", "Quita óxido", "Elimina manchas de óxido en la ropa.", "polaris-quita-oxido"),
    P("aseo", "Quita tinta", "Elimina manchas de tinta.", "polaris-quita-tinta"),
    P("aseo", "Insecticida en spray", "Para el control de insectos en casa.", "exterminador-spray"),
  ];

  // Fragancias de dama (lista del almacén). n = inspirada en, h = casa, f = familia olfativa
  const FS = {"360 Tradicional": "360-tradicional", "Paris Hilton Tradicional": "paris-hilton-tradicional", "Heiress": "heiress", "Can Can": "can-can", "Passport": "passport", "Tommy Girl": "tommy-girl", "Halloween": "halloween", "212 VIP Rosé": "212-vip-rose", "Carolina Herrera Clásica": "carolina-herrera-clasica", "Good Girl": "good-girl", "La Bomba": "la-bomba", "Touch of Pink": "touch-of-pink", "Light Blue": "light-blue", "La Vida es Bella": "la-vida-es-bella", "Issey Miyake": "issey-miyake", "Lady Million Fabulous": "lady-million-fabulous", "Olympéa": "olympea", "Omnia Crystalline": "omnia-crystalline", "Omnia Coral": "omnia-coral", "Fantasy": "fantasy", "Shakira Rock": "shakira-rock", "Sofía Vergara": "sofia-vergara", "Tous": "tous", "Moschino Fresh": "moschino-fresh", "Toy 2 Bubble Gum": "toy-2-bubble-gum", "Guess Pink": "guess-pink", "Chanel N°5": "chanel-n5", "Thank U, Next": "thank-u-next", "Cloud": "cloud", "Coconut": "coconut", "Seduction": "seduction", "Vainilla": "vainilla", "Scandal": "scandal", "J'adore": "j-adore", "Ralph": "ralph", "Moon Sparkle": "moon-sparkle", "Animale": "animale"};
  const F = (n, h, f) => ({ n, h, f, g: "dama", img: FS[n] ? "assets/f/" + FS[n] + ".webp" : null });
  const fragrances = [
    F("360 Tradicional", "Perry Ellis", "Chipre amaderado floral"),
    F("Paris Hilton Tradicional", "Paris Hilton", "Frutal floral almizclado"),
    F("Heiress", "Paris Hilton", "Dulce almizclado frutal"),
    F("Can Can", "Paris Hilton", "Floral frutal"),
    F("Passport", "Paris Hilton", "Floral frutal"),
    F("Tommy Girl", "Tommy Hilfiger", "Floral seco"),
    F("Halloween", "Jesús del Pozo", "Ozónico floral amaderado"),
    F("212 VIP Rosé", "Carolina Herrera", "Floral frutal"),
    F("Carolina Herrera Clásica", "Carolina Herrera", "Amaderado floral"),
    F("Good Girl", "Carolina Herrera", "Floral oriental frutal"),
    F("La Bomba", "Carolina Herrera", "Floral frutal ámbar"),
    F("Touch of Pink", "Lacoste", "Fresco ozónico floral"),
    F("Light Blue", "Dolce & Gabbana", "Floral frutal"),
    F("La Vida es Bella", "Lancôme", "Floral frutal dulce"),
    F("Issey Miyake", "Issey Miyake", "Ozónico floral frutal"),
    F("Lady Million Fabulous", "Paco Rabanne", "Floral frutal"),
    F("Olympéa", "Paco Rabanne", "Oriental floral"),
    F("Omnia Crystalline", "Bvlgari", "Cítrico fresco floral"),
    F("Omnia Coral", "Bvlgari", "Floral acuático"),
    F("Fantasy", "Britney Spears", "Dulce frutal floral"),
    F("Shakira Rock", "Shakira", "Floral frutal"),
    F("Sofía Vergara", "Sofía Vergara", "Oriental floral"),
    F("Tous", "", "Floral frutal ámbar"),
    F("Moschino Fresh", "Moschino", "Cítrico floral frutal"),
    F("Toy 2 Bubble Gum", "Moschino", "Floral frutal"),
    F("Guess Pink", "Guess", "Cítrico floral frutal"),
    F("Chanel N°5", "Chanel", "Floral aldehídico"),
    F("Thank U, Next", "Ariana Grande", "Floral frutal frambuesa"),
    F("Cloud", "Ariana Grande", "Floral frutal gourmand"),
    F("Coconut", "Victoria's Secret", "Floral frutal gourmand"),
    F("Seduction", "Victoria's Secret", "Floral frutal dulce"),
    F("Vainilla", "Victoria's Secret", "Frutal floral almizclado"),
    F("Scandal", "Jean Paul Gaultier", "Chipre floral"),
    F("J'adore", "Christian Dior", "Frutal floral almizclado"),
    F("Ralph", "Ralph Lauren", "Floral frutal"),
    F("Moon Sparkle", "Escada", "Amaderado aromático"),
    F("Animale", "Animale", "Chipre floral"),
  ];
  const H = (n, h, f) => ({ n, h, f, g: "caballero", img: "assets/f/h-" + n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".webp" });
  fragrances.push(
    H("Invictus", "Paco Rabanne", "Amaderado acuático"),
    H("Invictus Victory", "Paco Rabanne", "Cítrico especiado amaderado"),
    H("One Million", "Paco Rabanne", "Cítrico ámbar acuático"),
    H("One Million Lucky", "Paco Rabanne", "Amaderado acuático"),
    H("XS Pure", "Paco Rabanne", "Cítrico especiado ámbar seco"),
    H("XS Black", "Paco Rabanne", "Ámbar frutal amaderado"),
    H("Phantom", "Paco Rabanne", "Aromático fougère amaderado"),
    H("Hugo Boss Unlimited", "Hugo Boss", "Fresco fougère amaderado"),
    H("Hugo Boss Energise", "Hugo Boss", "Cítrico ozónico especiado"),
    H("Hugo Boss Orange", "Hugo Boss", "Cítrico fougère oriental"),
    H("Hugo Boss Tradicional", "Hugo Boss", "Fresco fougère amaderado"),
    H("Lacoste White", "Lacoste", "Aromático helecho"),
    H("Lacoste Red", "Lacoste", "Ozónico aldehídico almizclado"),
    H("Lacoste Black", "Lacoste", "Amaderado aromático"),
    H("360", "Perry Ellis", "Ozónico fresco amaderado"),
    H("360 Red", "Perry Ellis", "Cítrico fresco almizclado"),
    H("Issey Miyake", "Issey Miyake", "Cítrico fougère especiado"),
    H("212 Clásica", "Carolina Herrera", "Cítrico amaderado"),
    H("212 VIP", "Carolina Herrera", "Oriental amaderado"),
    H("212 VIP Black", "Carolina Herrera", "Aromático fougère especiado"),
    H("212 VIP Heroes", "Carolina Herrera", "Fougère afrutado amaderado"),
    H("Bad Boy", "Carolina Herrera", "Oriental especiado"),
    H("CH", "Carolina Herrera", "Fresco fougère amaderado"),
    H("Paris Hilton", "Paris Hilton", "Amaderado especiado"),
    H("Nautica Voyage", "Nautica", "Fresco verde frutal ozónico"),
    H("Moschino", "Moschino", "Amaderado especiado"),
    H("Swiss Army", "Swiss Army", "Cítrico fresco especiado"),
    H("Silver Mountain Water", "Creed", "Frutal amaderado"),
    H("La Bestia", "Jean Paul Gaultier", "Ámbar fougère"),
    H("Jean Paul", "Jean Paul Gaultier", "Fresco lavanda amaderado"),
    H("Legacy", "Cristiano Ronaldo", "Especiado fougère"),
    H("Eros", "Versace", "Aromático ambarado"),
    H("Sauvage", "Christian Dior", "Aromático cítrico"),
    H("Fahrenheit", "Christian Dior", "Chipre floral"),
    H("Lapidus", "Ted Lapidus", "Oriental amaderado animal"),
    H("Jean Pascal", "Jean Pascal", "Cítrico chipre amaderado"),
    H("Rey de la Seducción", "Antonio Banderas", "Amaderado aromático"),
    H("CK One", "Calvin Klein", "Cítrico floral"),
    H("Starwalker", "Montblanc", "Fresco fougère ámbar"),
    H("Legend", "Montblanc", "Aromático fougère"),
    H("Tommy", "Tommy Hilfiger", "Ozónico fougère amaderado"),
    H("Light Blue", "Dolce & Gabbana", "Cítrico aromático"),
    H("Blue de Chanel", "Chanel", "Cítrico fresco"),
    H("Diesel Tattoo", "Diesel", "Ozónico ámbar amaderado"),
    H("Givenchy Blue", "Givenchy", "Fresco frutal especiado"),
    H("Club de Nuit", "Armaf", "Amaderado especiado"),
    H("Dorsay", "Yanbal", "Amaderado aromático"),
    H("Winner", "Yanbal", "Herbal aromático"),
    H("Ohm", "Yanbal", "Amaderado aromático"),
    H("Solo", "Yanbal", "Amaderado floral fougère"),
    H("Santal 33", "Le Labo", "Amaderado aromático"),
    H("Amber Rouge", "Orientica", "Amaderado especiado"),
    H("Arabian Tonka", "Montale", "Ámbar amaderado"),
    H("Bharara King", "Bharara", "Aromático especiado"),
    H("Amethyst", "Lattafa", "Ámbar vainilla amaderado"),
    H("9 PM Rebel", "Afnan", "Frutal amaderado vainilla"),
    H("Nitro Red", "Dumont Paris", "Frutal ámbar fresco"),
    H("Mandarin Sky", "Armaf", "Cítrico aromático especiado"),
    H("Khamrah", "Lattafa", "Oriental especiado"),
    H("9 AM", "Afnan", "Aromático acuático"),
    H("María Farina", "Roger & Gallet", "Cítrico aromático"),
    H("Asad", "Lattafa", "Oriental especiado"),
    H("In Black", "Bvlgari", "Oriental floral ámbar"),
    H("Scandal Pour Homme", "Jean Paul Gaultier", "Oriental ámbar amaderado"),
    H("Born in Roma", "Valentino", "Amaderado especiado"),
    H("Lacoste Energy", "Lacoste", "Aromático fougère"),
  );
  // Color de la tarjeta según la primera familia
  const famColor = (f) => {
    const k = f.toLowerCase();
    if (k.startsWith("oriental") || k.includes("ámbar")) return ["#5a2e14", "#c9893f"];
    if (k.startsWith("chipre")) return ["#1f3a2a", "#7fa37a"];
    if (k.startsWith("amader")) return ["#3b2716", "#a77b4f"];
    if (k.startsWith("cítrico") || k.startsWith("fresco")) return ["#3b3a12", "#d9c24a"];
    if (k.startsWith("ozónico")) return ["#132c40", "#5fa6cf"];
    if (k.startsWith("dulce") || k.includes("gourmand")) return ["#4a1d33", "#d97aa6"];
    if (k.startsWith("frutal")) return ["#4a1a1f", "#e0717c"];
    return ["#3d1630", "#c9679e"]; // floral
  };

  const sedes = [
    {
      city: "Girardot",
      addr: "Cra. 9 #16-118, Centro",
      tel: "(601) 835 9876",
      maps: "https://www.google.com/maps/search/?api=1&query=Quimicos%20El%20Trebol%20Girardot&query_place_id=ChIJVRcpQY0pP44R1U6UXgcLdBU",
    },
    {
      city: "Ibagué",
      addr: "Cra. 5 #17-50",
      tel: "(608) 261 9637",
      maps: "https://www.google.com/maps/search/?api=1&query=Cra%205%20%2317-50%20Ibagu%C3%A9%20Tolima",
    },
  ];

  const review = "https://search.google.com/local/writereview?placeid=ChIJVRcpQY0pP44R1U6UXgcLdBU";
  const email = "eltrebolquimicosyenvases@gmail.com";
  const waShown = "305 766 0009";

  /* Iconos de línea para productos sin foto */
  const icons = {
    car: '<path d="M10 40l5-13a5 5 0 0 1 4.7-3.3h24.6A5 5 0 0 1 49 27l5 13"/><path d="M8 40h48v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-3H16v3a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/><circle cx="18" cy="44" r="2.5"/><circle cx="46" cy="44" r="2.5"/><path d="M15 34h34"/>',
    bottle: '<path d="M26 8h12v8H26z"/><path d="M24 16h16v4l4 6v28a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V26l4-6z"/><path d="M20 34h24"/>',
    drop: '<path d="M32 8C32 8 16 28 16 40a16 16 0 0 0 32 0C48 28 32 8 32 8z"/><path d="M24 42a8 8 0 0 0 8 8"/>',
    flask: '<path d="M26 8h12M28 8v16L14 50a4 4 0 0 0 3.6 6h28.8A4 4 0 0 0 50 50L36 24V8"/><path d="M19 42h26"/>',
    spray: '<path d="M24 22h16v32a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z"/><path d="M28 22v-8h8v8M36 16h6M46 12l2-2M46 18h3M46 24l2 2"/>',
    jug: '<path d="M22 14h12v6l10 6v28a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V24z"/><path d="M44 30h4a4 4 0 0 1 0 12h-4"/><path d="M16 38h28"/>',
    powder: '<path d="M10 40h44l-4 12a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3z"/><path d="M18 40c2-10 8-16 14-16s12 6 14 16"/><circle cx="50" cy="20" r="1.5"/><circle cx="44" cy="14" r="1"/>',
    flame: '<path d="M32 8c6 10 14 16 14 28a14 14 0 0 1-28 0c0-6 4-10 6-14 2 6 6 8 8 8-2-8 0-16 0-22z"/><path d="M26 58h12"/>',
  };
  const icon = (name, cls) =>
    '<svg class="' + (cls || "ico") + '" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + "</svg>";

  /* Trébol de cuatro hojas */
  const leaf = "M0 0C-20-8-34-30-19-46-9-56 0-48 0-40 0-48 9-56 19-46 34-30 20-8 0 0Z";
  const clover = (cls) =>
    '<svg class="' + (cls || "clover") + '" viewBox="-56 -56 112 112" aria-hidden="true">' +
    '<path d="M2 6C8 24 16 38 26 50" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>' +
    [0, 90, 180, 270].map((r) => '<path d="' + leaf + '" transform="rotate(' + (r + 45) + ') translate(0 -7) scale(.82)" fill="currentColor"/>').join("") +
    "</svg>";

  const catName = (id) => (cats.find((c) => c.id === id) || {}).name;
  const catIcon = (id) => (cats.find((c) => c.id === id) || {}).icon;
  const askProduct = (p, opt) => wa("Hola, El Trébol. Quiero información y precio de: " + p.name + (p.ml ? ", " + p.ml : "") + (opt ? " (" + opt + ")" : ""));
  const askFragrance = (fr) => wa("Hola, El Trébol. Quiero la fragancia inspirada en " + fr.n + (fr.h ? " de " + fr.h : "") + ". ¿Qué presentaciones tienen?");
  const askCat = (c) => wa("Hola, El Trébol. Quiero ver qué tienen en " + c.name.toLowerCase());

  return { WA, wa, cats, products, fragrances, famColor, askFragrance, sedes, review, email, waShown, icon, clover, catName, catIcon, askProduct, askCat };
})();
