// ─── BASE DE DATOS BOTÁNICA — PARQUE OMAR ────────────────────────────────────
export const data = [
  {
    id: "palmas",
    name: "Palmas",
    subtitle: "Monocotiledóneas",
    color: "#eab308",
    iconType: "palm",
    children: [
      {
        id: "arecaceae",
        name: "Arecaceae",
        subtitle: "Familia Botánica",
        color: "#ca8a04",
        children: [
          { id: "chrysalidocarpus", name: "Chrysalidocarpus", subtitle: "Género", children: [
            { id: "s_ch_lut", name: "Chrysalidocarpus lutescens", common: "Palma múltiple", type: "Palma amarilla; exótica ornamental", hoja: "Compuestas, pinnadas, con pecíolos amarillentos.", flor: "Racimos con flores blancas." }
          ]},
          { id: "cocos", name: "Cocos", subtitle: "Género", children: [
            { id: "s_co_nuc", name: "Cocos nucifera", common: "Cocotero", type: "Palma exótica de uso industrial", hoja: "Compuestas, pinnadas y arqueadas.", flor: "Racimos amarillos con flores cremas." }
          ]},
          { id: "phoenix", name: "Phoenix", subtitle: "Género", children: [
            { id: "s_ph_roe", name: "Phoenix roebelenii", common: "Robelina", type: "Palma exótica ornamental", hoja: "Compuestas, pinnadas; los folíolos basales son espinas.", flor: "Racimos con flores amarillas." }
          ]},
          { id: "pritchardia", name: "Pritchardia", subtitle: "Género", children: [
            { id: "s_pr_pac", name: "Pritchardia pacifica", common: "Palma de abanico", type: "Palma exótica ornamental", hoja: "Simples, grandes y en forma de abanico.", flor: "Racimos con flores amarillas." }
          ]},
          { id: "roystonea", name: "Roystonea", subtitle: "Género", children: [
            { id: "s_ro_reg", name: "Roystonea regia", common: "Palma real cubana", type: "Palma exótica ornamental", hoja: "Compuestas, pinnadas, con base envainadora lisa y brillante.", flor: "Racimos envueltos en una espata, con flores blancas aromáticas." }
          ]}
        ]
      }
    ]
  },
  {
    id: "coniferas",
    name: "Coníferas",
    subtitle: "Gimnospermas",
    color: "#059669",
    iconType: "pine",
    children: [
      {
        id: "pinaceae",
        name: "Pinaceae",
        subtitle: "Familia Botánica",
        color: "#047857",
        children: [
          { id: "pinus", name: "Pinus", subtitle: "Género", children: [
            { id: "s_pi_car", name: "Pinus caribaea var. Hondurensis", common: "Pino caribe", type: "Árbol exótico maderable", hoja: "Tienen forma de aguja y se agrupan de 3 a 4 formando fascículos.", flor: "Semillas contenidas en conos ovoides, carece de flores verdaderas." }
          ]}
        ]
      }
    ]
  },
  {
    id: "frondosas",
    name: "Frondosas",
    subtitle: "Latifoliadas",
    color: "#65a30d",
    iconType: "leaf",
    children: [
      {
        id: "anacardiaceae", name: "Anacardiaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
          { id: "anacardium", name: "Anacardium", subtitle: "Género", children: [
            { id: "s_an_exc", name: "Anacardium excelsum", common: "Espavé", type: "Árbol nativo (madera y protección)", hoja: "Simples y alternas.", flor: "Inflorescencias en panículas grandes con flores verdosas." },
            { id: "s_an_occ", name: "Anacardium occidentalis", common: "Marañón", type: "Árbol exótico de fruta comercial", hoja: "Simples y alternas.", flor: "Panículas con muchas flores blancas o verde-pálidas, líneas rosadas al abrir." }
          ]},
          { id: "mangifera", name: "Mangifera", subtitle: "Género", children: [
            { id: "s_ma_ind", name: "Mangifera indica", common: "Mango", type: "Árbol exótico de fruta comercial", hoja: "Simples, alternas, agrupadas hacia los extremos.", flor: "Panículas terminales con flores pequeñas blanco-amarillentas." }
          ]},
          { id: "spondia", name: "Spondias", subtitle: "Género", children: [
            { id: "s_sp_mom", name: "Spondias mombin", common: "Jobo", type: "Árbol nativo de fruta silvestre", hoja: "Compuestas, pinnadas y alternas, con folíolos asimétricos.", flor: "Inflorescencias en panículas con flores pequeñas y blancas." },
            { id: "s_sp_pur", name: "Spondias purpurea", common: "Ciruela", type: "Árbol nativo de fruta silvestre", hoja: "Compuestas, pinnadas y alternas.", flor: "Pequeñas, rojas o rosadas agrupadas en las ramas gruesas." }
          ]}
        ]
      },
      {
        id: "annonaceae", name: "Annonaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
          { id: "annona", name: "Annona", subtitle: "Género", children: [
            { id: "s_an_pur", name: "Annona purpurea", common: "Guanábana Toreta", type: "Árbol nativo para conservación de biodiversidad", hoja: "Simples, alternas, grandes con pubescencia ferrugínea.", flor: "Grandes, solitarias, de color amarillento-verdoso a púrpura por dentro." },
            { id: "s_an_mur", name: "Annona muricata", common: "Guanábana", type: "Árbol nativo de fruta comercial", hoja: "Simples y alternas, aromáticas y lustrosas en el haz.", flor: "Solitarias, terminales, de color verde-amarillentas." }
          ]}
        ]
      },
      { id: "araleaceae", name: "Araliaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "sciadodendron", name: "Sciadodendron", subtitle: "Género", children: [
          { id: "s_sc_exc", name: "Sciadodendron excelsum", common: "Jobo lagarto", type: "Árbol nativo para cercas vivas y biodiversidad", hoja: "Muy grandes, compuestas (bipinnadas o tripinnadas).", flor: "Pequeñas, verdosas, dispuestas en umbelas que forman panículas." }
        ]}
      ]},
      { id: "bignoniaceae", name: "Bignoniaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "jacaranda", name: "Jacaranda", subtitle: "Género", children: [
          { id: "s_ja_cop", name: "Jacaranda copaia", common: "Jacaranda", type: "Árbol nativo ornamental", hoja: "Compuestas bipinnadas, opuestas y muy grandes.", flor: "Tubulares, de color azul a lila-purpúreo, en panículas." }
        ]},
        { id: "kigelia", name: "Kigelia", subtitle: "Género", children: [
          { id: "s_ki_pin", name: "Kigelia pinnata", common: "Árbol salchicha", type: "Árbol exótico ornamental", hoja: "Compuestas, pinnadas, opuestas.", flor: "Grandes, campanuladas, rojo oscuro, en racimos colgantes." }
        ]},
        { id: "parmentiera", name: "Parmentiera", subtitle: "Género", children: [
          { id: "s_pa_cer", name: "Parmentiera cereifera", common: "Árbol vela", type: "Arbusto exótico ornamental", hoja: "Compuestas trifolioladas, opuestas.", flor: "Tubulares, blanco-verdosas, nacen del tronco (caulifloria)." }
        ]},
        { id: "spathodea", name: "Spathodea", subtitle: "Género", children: [
          { id: "s_sp_cam", name: "Spathodea campanulata", common: "Tulipán africano", type: "Árbol nativo ornamental", hoja: "Compuestas, pinnadas y opuestas.", flor: "Racimos con grandes flores rojo-anaranjadas y márgenes amarillos." }
        ]},
        { id: "tabebuia", name: "Tabebuia", subtitle: "Género", children: [
          { id: "s_ta_chr", name: "Tabebuia chrysantha", common: "Guayacán de montaña", type: "Árbol nativo ornamental", hoja: "Digitado-compuestas y opuestas.", flor: "Vistosas flores de color amarillo intenso." },
          { id: "s_ta_guy", name: "Tabebuia guayacán", common: "Guayacán", type: "Árbol nativo ornamental y maderable", hoja: "Digitado-compuestas y opuestas.", flor: "Panículas con flores grandes y vistosas de color amarillo." },
          { id: "s_ta_pen", name: "Tabebuia pentaphylla", common: "Roble", type: "Árbol nativo ornamental y maderable", hoja: "Compuestas digitadas y opuestas, folíolos basales de menor tamaño.", flor: "Inflorescencias en racimos con flores rosadas a blancas." },
          { id: "s_ta_ros", name: "Tabebuia rosea", common: "Roble sabanero", type: "Árbol nativo de corteza clara y floración vistosa", hoja: "Compuestas digitadas y opuestas.", flor: "Inflorescencias en racimos con flores rosadas." }
        ]}
      ]},
      { id: "bombacaceae", name: "Bombacaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "ochroma", name: "Ochroma", subtitle: "Género", children: [
          { id: "s_oc_lag", name: "Ochroma pyramidale", common: "Balsa", type: "Árbol nativo ornamental", hoja: "Simples, frecuentemente trilobuladas, alternas.", flor: "Solitarias, blanco-opacas a amarillentas." }
        ]},
        { id: "pseudobombax", name: "Pseudobombax", subtitle: "Género", children: [
          { id: "s_ps_sep", name: "Pseudobombax septenatum", common: "Barrigón", type: "Árbol nativo para conservación de biodiversidad", hoja: "Compuestas digitadas, alternas.", flor: "Cimas con pocas flores de color crema a chocolate claro." }
        ]}
      ]},
      { id: "burseraceae", name: "Burseraceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "bursera", name: "Bursera", subtitle: "Género", children: [
          { id: "s_bu_tom", name: "Bursera tomentosa", common: "Almácigo blanco", type: "Árbol nativo para cercas vivas y agroforestería", hoja: "Compuestas, pinnadas, con folíolos pubescentes y aromáticos.", flor: "Pequeñas, blancas, agrupadas en racimos axilares." },
          { id: "s_bu_sim", name: "Bursera simaruba", common: "Almácigo colorado", type: "Árbol nativo para cercas vivas y agroforestería", hoja: "Compuestas, pinnadas, con folíolos ovados de color verde brillante, base asimétrica.", flor: "Pequeñas, blanco-verdosas, en panículas terminales." }
        ]}
      ]},
      { id: "casuarinaceae", name: "Casuarinaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "casuarina", name: "Casuarina", subtitle: "Género", children: [
          { id: "s_ca_equ", name: "Casuarina equisetifolia", common: "Casuarina", type: "Árbol exótico energético y para conservación de suelo", hoja: "Ramitas verdes articuladas que parecen agujas; escamas diminutas.", flor: "Frutos que parecen conos; es angiosperma a pesar de su apariencia." }
        ]}
      ]},
      { id: "cochlospermaceae", name: "Cochlospermaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "cochlospermum", name: "Cochlospermum", subtitle: "Género", children: [
          { id: "s_co_vit", name: "Cochlospermum vitifolium", common: "Poro poro", type: "Árbol nativo de uso medicinal y biodiversidad", hoja: "Simples, alternas, palmatilobuladas con 5–7 lóbulos, similares a hojas de vid.", flor: "Flores grandes y vistosas de color amarillo intenso; florece sin hojas." }
        ]}
      ]},
      { id: "combretaceae", name: "Combretaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "terminalia", name: "Terminalia", subtitle: "Género", children: [
          { id: "s_te_cat", name: "Terminalia catapa", common: "Almendra", type: "Árbol exótico frutal para conservación de biodiversidad", hoja: "Simples y alternas, obovadas muy grandes, agrupadas en los extremos.", flor: "Inflorescencias en espigas con flores blancas pequeñas." }
        ]}
      ]},
      { id: "dilleniaceae", name: "Dilleniaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "curatella", name: "Curatella", subtitle: "Género", children: [
          { id: "s_cu_ame", name: "Curatella americana", common: "Chumico", type: "Arbusto nativo para artesanía y biodiversidad", hoja: "Simples, alternas, obovadas, con superficie áspera como lija; nervadura prominente.", flor: "Pequeñas, blancas, en panículas axilares; frutos capsulares con semillas rojas." }
        ]}
      ]},
      { id: "elaeocarpaceae", name: "Elaeocarpaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "muntingia", name: "Muntingia", subtitle: "Género", children: [
          { id: "s_mu_cal", name: "Muntingia calabura", common: "Pacito", type: "Arbusto nativo para restauración de suelos", hoja: "Simples y alternas, con estípulas; lanceoladas, base asimétrica y superficie pubescente.", flor: "Usualmente solitarias de color blanco; frutos pequeños rojizos comestibles." }
        ]}
      ]},
      { id: "euphorbiaceae", name: "Euphorbiaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "jatropha", name: "Jatropha", subtitle: "Género", children: [
          { id: "s_ja_cur", name: "Jatropha curcas", common: "Coquillo", type: "Arbusto nativo para cerca viva, uso medicinal y biodiversidad", hoja: "Simples, alternas, palmatilóbadas con 3–5 lóbulos; pecíolo largo con glándulas en la base.", flor: "Cimas con flores pequeñas verde-amarillentas; plantas monoicas." }
        ]},
        { id: "sapium", name: "Sapium", subtitle: "Género", children: [
          { id: "s_sa_spp", name: "Sapium spp", common: "Olivo", type: "Árbol nativo para conservación de la biodiversidad", hoja: "Simples, alternas, con nervio principal de color violáceo y pecíolos rojos con dos glándulas.", flor: "Racimos con flores pequeñas y poco vistosas." }
        ]}
      ]},
      { id: "fabaceae_mimosoideae", name: "Fabaceae Mimosoideae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "enterolobium", name: "Enterolobium", subtitle: "Género", children: [
          { id: "s_en_cyc", name: "Enterolobium cyclocarpum", common: "Corotú", type: "Árbol nativo de gran porte", hoja: "Compuestas bipinnadas y alternas, con numerosos folíolos pequeños.", flor: "Solitarias o en fascículos con flores blancas en cabezuelas esféricas." }
        ]}
      ]},
      { id: "fabaceae_caesalpinaceae", name: "Fabaceae Caesalpinaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "brownea", name: "Brownea", subtitle: "Género", children: [
          { id: "s_br_mac", name: "Brownea macrophylla", common: "Rosa de monte", type: "Arbusto nativo ornamental", hoja: "Compuestas, paripinnadas; folíolos oblongo-lanceolados, verde lustroso; hojas jóvenes péndulas con tintes morados.", flor: "Inflorescencias globosas con 30–50 flores rojas a anaranjadas muy densas; polinizadas por colibríes." }
        ]},
        { id: "caesalpinia", name: "Caesalpinia", subtitle: "Género", children: [
          { id: "s_ca_pul", name: "Caesalpinia pulcherrima", common: "Gallito", type: "Arbusto nativo ornamental", hoja: "Compuestas, bipinnadas y alternas; folíolos verde-pálidos en el envés.", flor: "Racimos con numerosas flores amarillas a anaranjadas." }
        ]},
        { id: "cassia", name: "Cassia", subtitle: "Género", children: [
          { id: "s_ca_fis", name: "Cassia fistula", common: "Lluvia de oro", type: "Árbol nativo ornamental y energético", hoja: "Compuestas, pinnadas y alternas.", flor: "Racimos pendulares que llevan flores amarillas." },
          { id: "s_ca_mos", name: "Cassia moschata", common: "Acacia dorada", type: "Árbol exótico ornamental y energético", hoja: "Compuestas, pinnadas, con 10–17 pares de folíolos oblongos, glabros y lustrosos en el haz.", flor: "Racimos péndulos con flores doradas o amarillo-bronce, a veces con venas rojizas." }
        ]},
        { id: "copaifera", name: "Copaifera", subtitle: "Género", children: [
          { id: "s_co_aro", name: "Copaifera aromatica", common: "Cabimo", type: "Árbol nativo maderable", hoja: "Compuestas, paripinnadas y alternas; 8–12 folíolos alternos, ovado-oblongos, con puntos translúcidos.", flor: "Apétalas, blancas a blanco-crema, muy pequeñas, en panículas terminales." }
        ]},
        { id: "delonix", name: "Delonix", subtitle: "Género", children: [
          { id: "s_de_reg", name: "Delonix regia", common: "Flamboyán", type: "Árbol exótico ornamental y maderable", hoja: "Compuestas, bipinnadas y alternas.", flor: "Racimos llevando flores rojas con manchas anaranjadas." }
        ]},
        { id: "erythrophleum", name: "Erythrophleum", subtitle: "Género", children: [
          { id: "s_er_gui", name: "Erythrophleum guineenses", common: "Ordeal", type: "Árbol exótico ornamental y maderable", hoja: "Compuestas bipinnadas con 2–3 pares de pinnas; folíolos ovados de color verde.", flor: "Espigas esponjosas con flores de color amarillo-crema, muy fragantes." }
        ]},
        { id: "ormosia", name: "Ormosia", subtitle: "Género", children: [
          { id: "s_or_mac", name: "Ormosia macrocalys", common: "Peronil", type: "Árbol exótico ornamental", hoja: "Compuestas, imparipinnadas y alternas; folíolos ovado-oblongos, glabros y verde lustrosos en el haz.", flor: "Panículas terminales con flores rosadas a púrpura; semillas rojas llamativas." }
        ]},
        { id: "peltophorum", name: "Peltophorum", subtitle: "Género", children: [
          { id: "s_pe_ine", name: "Peltophorum inermis", common: "Acacia amarilla", type: "Árbol exótico ornamental", hoja: "Compuestas, bipinnadas y alternas; folíolos ovales pequeños, pubescentes-ferrugíneos cuando jóvenes.", flor: "Panículas terminales vistosas con flores amarillas de 5 pétalos." }
        ]},
        { id: "tamaridus", name: "Tamarindus", subtitle: "Género", children: [
          { id: "s_ta_ind", name: "Tamarindus indica", common: "Tamarindo", type: "Árbol exótico de fruta comercial", hoja: "Compuestas pinnadas, alternas y de color verde pálido.", flor: "Racimos con flores amarillas y tonos rosados." }
        ]}
      ]},
      { id: "fabaceae_papilionaceae", name: "Fabaceae Papilionaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "erythrina", name: "Erythrina", subtitle: "Género", children: [
          { id: "s_er_sp", name: "Erythrina sp", common: "Palo santo", type: "Árbol con corteza marrón y gambas medianas con espinas", hoja: "Compuestas trifolioladas y alternas; folíolos ovados, haz verde oscuro; tronco con espinas cónicas.", flor: "Racimos terminales con flores anaranjadas o rojo-escarlata." }
        ]},
        { id: "gliricidia", name: "Gliricidia", subtitle: "Género", children: [
          { id: "s_gl_sep", name: "Gliricidia sepium", common: "Balo", type: "Árbol nativo usado en agroforestería", hoja: "Compuestas pinnadas, alternas y con estípulas caducas.", flor: "Racimos con flores rosadas a lila." }
        ]},
        { id: "swartzia", name: "Swartzia", subtitle: "Género", children: [
          { id: "s_sw_sim", name: "Swartzia simplex", common: "Naranjito", type: "Arbusto nativo ornamental", hoja: "Simples (unifoliadas), alternas, lanceoladas a elípticas; haz liso y brillante.", flor: "Racimos cortos con flores amarillas vistosas; frutos anaranjados llamativos." }
        ]}
      ]},
      { id: "meliaceae", name: "Meliaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "swietenia", name: "Swietenia", subtitle: "Género", children: [
          { id: "s_sw_mac", name: "Swietenia macrophylla", common: "Caoba", type: "Árbol nativo maderable; identificado para repoblación nacional", hoja: "Compuestas pinnadas y alternas; folíolos oblicuamente lanceolados, asimétricos en la base.", flor: "Cimas con flores pequeñas verdes o amarillentas." }
        ]}
      ]},
      { id: "myrtaceae", name: "Myrtaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "eucalyptus", name: "Eucalyptus", subtitle: "Género", children: [
          { id: "s_eu_cam", name: "Eucalyptus camaldulensis", common: "Eucalipto", type: "Árbol exótico de usos múltiples", hoja: "Simples y alternas en plantas adultas; lanceoladas, coriáceas y aromáticas.", flor: "Umbelas con flores blancas; pétalos fusionados formando un opérculo." },
          { id: "s_eu_gra", name: "Eucalyptus grandis", common: "Eucalipto", type: "Árbol exótico de usos múltiples", hoja: "Simples, alternas, lanceoladas a ovado-lanceoladas, glaucas cuando jóvenes.", flor: "Umbelas axilares con flores blancas." }
        ]},
        { id: "eugenia", name: "Eugenia", subtitle: "Género", children: [
          { id: "s_eu_jam", name: "Eugenia jambos", common: "Poma rosa", type: "Árbol nativo para conservación de cuerpos de agua", hoja: "Simples y opuestas, lanceoladas; rojizas cuando jóvenes.", flor: "Cimosas, llevando de 2 a 8 flores blancas fragantes con numerosos estambres." },
          { id: "s_eu_mal", name: "Eugenia malacensis", common: "Marañón curazao", type: "Árbol nativo de fruta comercial y biodiversidad", hoja: "Simples, opuestas, elípticas a obovadas, coriáceas y lustrosas.", flor: "Flores rosadas a rojas con numerosos estambres, nacen directamente del tronco." }
        ]},
        { id: "melaleuca", name: "Melaleuca", subtitle: "Género", children: [
          { id: "s_me_leu", name: "Melaleuca leucadendron", common: "Árbol de papel", type: "Árbol exótico de usos múltiples", hoja: "Simples, alternas, lanceoladas, con nervios paralelos y textura coriácea.", flor: "Espigas cilíndricas con flores blancas o crema; estambres muy largos y vistosos." }
        ]},
        { id: "syzygium", name: "Syzygium", subtitle: "Género", children: [
          { id: "s_sy_syz", name: "Syzygium syzygioides", common: "Falso sauco", type: "Árbol exótico ornamental y rompevientos", hoja: "Simples, opuestas, de color rojizo cuando son jóvenes.", flor: "Racimos con flores blancas." }
        ]}
      ]},
      { id: "moraceae", name: "Moraceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "cecropia", name: "Cecropia", subtitle: "Género", children: [
          { id: "s_ce_pel", name: "Cecropia peltata", common: "Guarumo", type: "Árbol nativo para restauración de suelo y biodiversidad", hoja: "Peltadas dispuestas en espiral con 9 a 11 lóbulos; estípula grande terminal rojiza.", flor: "Grupos digitiformes de espigas, con flores muy pequeñas." }
        ]},
        { id: "ficus", name: "Ficus", subtitle: "Género", children: [
          { id: "s_fi_ben", name: "Ficus benjamina", common: "Laurel de la India", type: "Árbol exótico ornamental", hoja: "Simples, alternas, con una estípula terminal verde.", flor: "Contenidas en una estructura globosa conocida como sicono." },
          { id: "s_fi_ela", name: "Ficus elastica", common: "Higo / Árbol de caucho", type: "Árbol exótico para conservación de la biodiversidad", hoja: "Simples y alternas, de color rojo cuando jóvenes, con una estípula roja terminal.", flor: "Encerradas en una estructura globosa carnosa llamada sicono." },
          { id: "s_fi_pri", name: "Ficus princides", common: "Matapalo", type: "Árbol exótico para conservación de la biodiversidad", hoja: "Simples, alternas, coriáceas y de ápice acuminado.", flor: "Encerradas en siconos globosos, axilares, solitarios o en pares." },
          { id: "s_fi_ret", name: "Ficus retusa", common: "Matapalo laurel", type: "Árbol exótico para conservación de la biodiversidad", hoja: "Simples, alternas, obovadas, con ápice retuso (escotado).", flor: "Siconos globosos de color verde a amarillento, en pares axilares." },
          { id: "s_fi_spp", name: "Ficus spp", common: "Matapalo", type: "Árbol exótico para biodiversidad", hoja: "Simples y alternas; forma variable según la especie.", flor: "Flores encerradas en siconos; polinización por avispas específicas." }
        ]}
      ]},
      { id: "nyctaginaceae", name: "Nyctaginaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "bougainvillea", name: "Bougainvillea", subtitle: "Género", children: [
          { id: "s_bo_gla", name: "Bougainvillea glabra", common: "Veranera", type: "Arbusto exótico ornamental", hoja: "Simples, alternas, ovadas a elípticas, glabras.", flor: "Flores pequeñas y blancas rodeadas por 3 brácteas de color fucsia, morado o rojo intenso." }
        ]},
        { id: "guapira", name: "Guapira", subtitle: "Género", children: [
          { id: "s_gu_cos", name: "Guapira costaricana", common: "Mala sombra", type: "Árbol nativo para conservación de la biodiversidad", hoja: "Simples, opuestas, elípticas u obovadas, coriáceas, verde brillante.", flor: "Panículas con flores pequeñas verdosas o blanquecinas; frutos carnosos rojos al madurar." }
        ]}
      ]},
      { id: "polygonaceae", name: "Polygonaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "coccoloba", name: "Coccoloba", subtitle: "Género", children: [
          { id: "s_co_uvi", name: "Coccoloba uvifera", common: "Uvita de playa", type: "Árbol nativo para conservación de la biodiversidad", hoja: "Simples, alternas, con estípula envolvente; lámina coriácea, haz verde azuloso y envés verde pálido.", flor: "Racimos con flores blancas; frutos en racimos color verde a morado." }
        ]}
      ]},
      { id: "rubiaceae", name: "Rubiaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "genipa", name: "Genipa", subtitle: "Género", children: [
          { id: "s_ge_ame", name: "Genipa americana", common: "Jagua", type: "Árbol nativo maderable y para biodiversidad", hoja: "Simples y opuestas, obovadas a elípticas, de gran tamaño.", flor: "De color blanco-amarillentas, aromáticas, en cimas terminales." }
        ]}
      ]},
      { id: "rutaceae", name: "Rutaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "citrus", name: "Citrus", subtitle: "Género", children: [
          { id: "s_ci_aur", name: "Citrus aurantifolia", common: "Limón", type: "Arbusto exótico de fruta comercial", hoja: "Simples (unifoliadas), alternas, ovadas, con pecíolo ligeramente alado y aroma cítrico.", flor: "Solitarias o en pequeños racimos, blancas y muy fragantes." }
        ]},
        { id: "zanthoxylum", name: "Zanthoxylum", subtitle: "Género", children: [
          { id: "s_za_spp", name: "Zanthoxylum spp", common: "Alcabú", type: "Árbol nativo maderable y artesanal", hoja: "Compuestas, pinnadas y alternas; folíolos con glándulas translúcidas y aroma cítrico al estrujarse.", flor: "Panículas terminales o axilares con flores pequeñas y verdosas." }
        ]}
      ]},
      { id: "sapindaceae", name: "Sapindaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "matayba", name: "Matayba", subtitle: "Género", children: [
          { id: "s_ma_spp", name: "Matayba spp", common: "Palo montón", type: "Arbusto nativo de uso múltiple", hoja: "Compuestas, pinnadas y alternas; folíolos alternos.", flor: "Panículas con flores blanco-verdosas." }
        ]},
        { id: "melicoccus", name: "Melicoccus", subtitle: "Género", children: [
          { id: "s_me_bij", name: "Melicoccus bijuga", common: "Mamón", type: "Árbol exótico de fruta comercial", hoja: "Compuestas, alternas y pinnadas; raquis a veces alado.", flor: "Racimos terminales con numerosas flores blancas fragantes." }
        ]}
      ]},
      { id: "sapotaceae", name: "Sapotaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "manilkara", name: "Manilkara", subtitle: "Género", children: [
          { id: "s_ma_zap", name: "Manilkara zapota", common: "Níspero", type: "Árbol nativo de fruta silvestre", hoja: "Simples, alternas, agrupadas en los extremos de las ramas, obovadas a elípticas y coriáceas.", flor: "Solitarias o en fascículos, pequeñas, blancas, en axilas foliares." }
        ]}
      ]},
      { id: "simaroubaceae", name: "Simaroubaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "simarouba", name: "Simarouba", subtitle: "Género", children: [
          { id: "s_si_gla", name: "Simarouba glauca", common: "Aceituno", type: "Árbol nativo ornamental", hoja: "Compuestas pinnadas, alternas; folíolos verdes oscuro y brillantes arriba, grisáceos en el envés.", flor: "Panículas con flores verdes o amarillentas." }
        ]}
      ]},
      { id: "sterculiaceae", name: "Sterculiaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "guazuma", name: "Guazuma", subtitle: "Género", children: [
          { id: "s_gu_ulm", name: "Guazuma ulmifolia", common: "Guácimo", type: "Árbol nativo forrajero y energético", hoja: "Simples y alternas, ovadas, con base asimétrica y margen aserrado.", flor: "Cimas axilares con flores verde-amarillentas pequeñas." }
        ]},
        { id: "sterculia", name: "Sterculia", subtitle: "Género", children: [
          { id: "s_st_ape", name: "Sterculia apetala", common: "Árbol Panamá", type: "Árbol nativo maderable y ornamental", hoja: "Simples, alternas, palmatilobuladas.", flor: "Racimos con flores amarillo-púrpuras." }
        ]}
      ]},
      { id: "verbenaceae", name: "Verbenaceae", subtitle: "Familia Botánica", color: "#4d7c0f", children: [
        { id: "gmelina", name: "Gmelina", subtitle: "Género", children: [
          { id: "s_gm_arb", name: "Gmelina arborea", common: "Melina", type: "Árbol exótico de corteza clara para pulpa maderable", hoja: "Simples y opuestas, con la superficie inferior blancuzca.", flor: "Conjunto de cimas con flores aromáticas, amarillo-anaranjadas." }
        ]},
        { id: "tectona", name: "Tectona", subtitle: "Género", children: [
          { id: "s_te_gra", name: "Tectona grandis", common: "Teca", type: "Árbol exótico maderable de porte mediano", hoja: "Simples, opuestas, membranáceas y con envés tomentoso.", flor: "Racimos con flores blancas." }
        ]}
      ]}
    ]
  }
];
