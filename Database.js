// ==================== DATABASE INTEGRATO ====================
const DB_GIOCO = {
    fazioni: {
        "Roma": 
        {
            colore: "#a02020",
            logo: "Immagini/Logo Roma.png",
            puntiFazione: 10,
            limiti: { minB: 6, maxV_ratio: 0.5, maxE_ratio: 0.34, maxM_peso: 4, maxS: 3, maxL_peso: 2 },
            soldati: [
                { nome: "Senatore", costo: 2140, rango: "S", pesoM: 0, max: 3, stats: ["-1", "/", "/", "/", "+1", "3"], regole: "Stratega" },
                { nome: "Legionario", costo: 1500, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "/", "0"], regole: "Calciatore Base"},
                { nome: "Centurione", costo: 1730, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "+1", "1"], regole: "Calciatore Base"},
                { nome: "Equites", costo: 2295, rango: "V", pesoM: 0, max: 18, stats: ["+1", "/", "/", "+1", "+1", "2"] },
                { nome: "Pretoriano", costo: 2465, rango: "E", pesoM: 0, max: 18, stats: ["/", "+1", "+1", "+1", "+2", "1"] },
                { nome: "Furia", costo: 2730, rango: "L", pesoM: 0, pesoL: 1, stats: ["/", "/", "+2", "/", "+1", "2"], regole: "Volo"},
                { nome: "Lucius", costo: 4345, rango: "L", pesoM: 0, pesoL: 2, max: 1, stats: ["/", "/", "+1", "+1", "+2", "2"], regole: "Personaggio" }
            ]
        },
        "Bizantium": {
            colore: "#2040a0",
            logo: "Immagini/Logo Bizantium.png",
            puntiFazione: "6+2d3",
            limiti: { minB: 5, maxV_ratio: 1, maxE_ratio: 0.5, maxM_peso: 3, maxS: 3, maxL_peso: 2 },
            soldati: [
                { nome: "Strategos", costo: 2030, rango: "S", pesoM: 0, max: 3, stats: ["/", "-1", "/", "/", "+1", "2"], regole: "Stratega" },
                { nome: "Doryphori", costo: 1500, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "/", "0"], regole: "Calciatore Base"},
                { nome: "Catafratto", costo: 2365, rango: "V", pesoM: 0, max: 18, stats: ["-1", "+1", "+1", "+1", "+2", "1"] },
                { nome: "Guardia Variaga", costo: 2600, rango: "E", pesoM: 0, max: 18, stats: ["/", "/", "/", "+2", "+2", "3"] },
                { nome: "Automa Bronzeo", costo: 2715, rango: "L", pesoM: 0, pesoL: 1, stats: ["-2", "+2", "-1", "+1", "+3", "-1"], regole: "Ruggito" },
                { nome: "Belisario", costo: 3935, rango: "L", pesoM: 0, pesoL: 2, max: 1, stats: ["/", "+2", "-1", "+2", "+2", "3"], regole: "Personaggio, Stratega" }
            ]
        },
        "Alexandria": {
            colore: "#d3ca20",
            logo: "Immagini/Logo Alexandria.png",
            puntiFazione: 8,
            limiti: { minB: 5, maxV_ratio: 1, maxE_ratio: 0.5, maxM_peso: 2, maxS: 2, maxL_peso: 2, minS: 1  },
            soldati: [
                { nome: "Khereb", costo: 1935, rango: "S", pesoM: 0, max: 2, stats: ["-1", "-1", "/", "/", "+1", "2"], regole: "Stratega" },
                { nome: "Scriba", costo: 1500, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "/", "0"], regole: "Calciatore Base"},
                { nome: "Maryannu", costo: 1995, rango: "V", pesoM: 0, max: 18, stats: ["+1", "-1", "+1", "+1", "0", "1"] },
                { nome: "Medjay", costo: 2430, rango: "E", pesoM: 0, max: 18, stats: ["/", "/", "+1", "+1", "+2", "3"] },
                { nome: "Mummia", costo: 2340, rango: "L", pesoM: 0, pesoL: 1, stats: ["+1", "-1", "/", "+1", "+2", "0"], regole: "Bende" },
                { nome: "Smenkhara", costo: 3830, rango: "L", pesoM: 0, pesoL: 2, max: 1, stats: ["+1", "+1", "+2", "/", "/", "2"], regole: "Personaggio" }
            ]
        },
        "Persepolis": {
            colore: "#b7732b",
            logo: "Immagini/Logo Persepolis.png",
            puntiFazione: 10,
            limiti: { minB: 5, maxV_ratio: 0.5, maxE_ratio: 0.34, maxM_peso: 3, maxS: 3, maxL_peso: 3 },
            soldati: [
                { nome: "Satrapo", costo: 2455, rango: "S", pesoM: 0, max: 3, stats: ["-1", "+1", "+1", "/", "+1", "2"], regole: "Stratega" },
                { nome: "Daylami", costo: 1500, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "/", "0"], regole: "Calciatore Base"},
                { nome: "Saravan", costo: 1960, rango: "V", pesoM: 0, max: 18, stats: ["+1", "-1", "/", "/", "+1", "2"] },
                { nome: "Immortale", costo: 2755, rango: "E", pesoM: 0, max: 18, stats: ["/", "+1", "+1", "/", "+2", "2"], regole: "Maschera degli Immortali" },
                { nome: "Zahi", costo: 2665, rango: "L", pesoM: 0, pesoL: 1, stats: ["/", "/", "/", "+1", "+2", "3"], regole: "Malia" },
                { nome: "Clearco di Sparta", costo: 3945, rango: "L", pesoM: 0, pesoL: 2, max: 1, stats: ["+1", "+1", "+2", "+1", "+2", "3"], regole: "Personaggio, Stratega" }
            ]
        },
        "Kattegat": {
            colore: "#18573d",
            logo: "Immagini/Logo Kattegat.png",
            puntiFazione: 7,
            limiti: { minB: 4, maxV_ratio: 0.5, maxE_ratio: 1, maxM_peso: 0, maxS: 1, maxL_peso: 3, minS: 1 },
            soldati: [
                { nome: "Jarl", costo: 2770, rango: "S", pesoM: 0, max: 3, stats: ["+1", "/", "/", "+1", "+2", "2"], regole: "Sommo Stratega" },
                { nome: "Drengr", costo: 1620, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "+1", "0"], regole: "Calciatore Base"},
                { nome: "Skyalmaer", costo: 1855, rango: "V", pesoM: 0, max: 18, stats: ["-1", "/", "+1", "/", "+1", "1"] },
                { nome: "Berserk", costo: 2530, rango: "E", pesoM: 0, max: 18, stats: ["/", "/", "/", "+2", "/", "3"], regole: "Furioso" },
                { nome: "Seidkona", costo: 2225, rango: "L", pesoM: 0, pesoL: 1, stats: ["-1", "/", "/", "/", "+1", "2"], regole: "Strega" },
                { nome: "Jeda e Isùlfr", costo: 4530, rango: "L", pesoM: 0, pesoL: 2, max: 1, stats: ["/", "/", "+1", "/", "+1", "3"], regole: "Personaggio"}
            ]
        },
        "Karakorum": {
            colore: "rgb(39, 207, 67)",
            logo: "Immagini/Logo Karakorum.png",
            puntiFazione: 9,
            limiti: { minB: 6, maxV_ratio: 0.5, maxE_ratio: 0.5, maxM_peso: 3, maxS: 2, maxL_peso: 3 },
            soldati: [
                { nome: "Noyan", costo: 2570, rango: "S", pesoM: 0, max: 3, stats: ["-1", "/", "+1", "+1", "/", "3"], regole: "Sommo Stratega" },
                { nome: "Imam", costo: 1500, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "/", "0"], regole: "Calciatore Base"},
                { nome: "Hajaly", costo: 1770, rango: "V", pesoM: 0, max: 18, stats: ["/", "-1", "/", "+1", "+1", "1"] },
                { nome: "Keshig", costo: 2315, rango: "E", pesoM: 0, max: 18, stats: ["/", "-1", "+1", "+2", "+1", "2"] },
                { nome: "Almas", costo: 2625, rango: "L", pesoM: 0, pesoL: 1, stats: ["+1", "-1", "-1", "+2", "+2", "1"], regole: "Aura di Gelo" },
                { nome: "Ermel", costo: 1930, rango: "L", pesoM: 0, pesoL: 1, stats: ["-1", "/", "/", "/", "/", "0"], regole: "Strega" },
                { nome: "Erlik Khan", costo: 3080, rango: "L", pesoM: 0, pesoL: 2, max: 1, stats: ["/", "/", "+1", "+1", "+2", "1"], regole: "Personaggio" }
            ]
        },
        "Carthagine": {
            colore: "rgb(159, 36, 142)",
            logo: "Immagini/Logo Carthagine.png",
            puntiFazione: 5,
            limiti: { minB: 5, maxV_ratio: 0, maxE_ratio: 0, maxM_peso: 18, maxS: 2, maxL_peso: 2, minS: 1 },
            soldati: [
                { nome: "Reges", costo: 2250, rango: "S", pesoM: 0, max: 3, stats: ["-1", "/", "/", "/", "+2", "2"], regole: "Sommo Stratega" },
                { nome: "Sacro", costo: 1500, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "/", "0"] },
                { nome: "Azrul", costo: 3080, rango: "L", pesoM: 0, pesoL: 2, max: 1, stats: ["/", "/", "+2", "/", "+1", "1"], regole: "Personaggio" },
                { nome: "Bimil", costo: 0, rango: "L", pesoM: 0, pesoL: 0, max: 1, stats: ["/", "/", "/", "+2", "+1", "1"], regole: "Personaggio" }
            ]
        },
        "Enclaves Celtiche": {
            colore: "rgb(55, 202, 172)",
            logo: "Immagini/Logo Enclaves.png",
            puntiFazione: 12,
            limiti: { minB: 4, maxV_ratio: 1, maxE_ratio: 1, maxM_peso: 1, maxS: 1, maxL_peso: 2, minS: 1 },
            soldati: [
                { nome: "Rix", costo: 2995, rango: "S", pesoM: 0, max: 3, stats: ["/", "+1", "/", "+1", "+2", "3"], regole: "Stratega, Carnix" },
                { nome: "Fiann", costo: 0, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "/", "/", "/", "0"], regole: "Calciatore Base"},
                { nome: "Ambactus", costo: 0, rango: "B", pesoM: 0, max: 18, stats: ["/", "/", "-1", "+1", "/", "0"], regole: "Calciatore Base"},
                { nome: "Tràill", costo: 0, rango: "B", pesoM: 0, max: 18, stats: ["-1", "/", "/", "-1", "/", "0"], regole: "Calciatore Base"},
                { nome: "Bansidhe", costo: 0, rango: "V", pesoM: 0, max: 18, stats: ["-1", "+1", "/", "/", "+1", "1"] },
                { nome: "Geseat", costo: 0, rango: "V", pesoM: 0, max: 18, stats: ["/", "/", "/", "+1", "/", "2"], regole: "Tatuaggi Runici"},
                { nome: "Tohrann", costo: 0, rango: "E", pesoM: 0, max: 18, stats: ["/", "/", "/", "+1", "+1", "1"], regole: "Tatuaggi Runici, Torque" },
                { nome: "Druido", costo: 0, rango: "E", pesoM: 0, max: 18, stats: ["-1", "/", "+1", "/", "+1", "1"], regole: "Carnix, Idolo, Stegone" },
                { nome: "Banshee", costo: 0, rango: "L", pesoM: 0, pesoL: 1, stats: ["/", "/", "1", "-1", "/", "2"], regole: "Strega, Presagio di Morte, Semi-Eterea" }
            ]
        },
        "Mercenari": {
            soldati: [
                { nome: "Gladiatore", costo: 2470, rango: "M", pesoM: 1, max: 2, stats: ["/", "/", "/", "+1", "+2", "2"], regole: "Armato" },
                { nome: "Skythikon", costo: 2315, rango: "M", pesoM: 1, max: 2, stats: ["/", "-1", "+1", "/", "+2", "2"], regole: "Idolo della Curva" },
                { nome: "Hyksos", costo: 2370, rango: "M", pesoM: 2, max: 1, stats: ["-1", "+1", "+1", "/", "/", "0"], regole: "Maestro dell'Infiltrazione" },
                { nome: "Guardia Alana", costo: 2750, rango: "M", pesoM: 1, max: 2, stats: ["/", "/", "/", "+1", "+3", "1"], regole: "Guardia del Corpo" },
                { nome: "Oplita", costo: 3160, rango: "M", pesoM: 2, max: 2, stats: ["-1", "+1", "+1", "+2", "+3", "0"], regole: "Forza d'urto" },
                { nome: "Imohar", costo: 2465, rango: "M", pesoM: 1, max: 2, stats: ["+2", "/", "+1", "/", "/", "1"], regole: "Ombra del Deserto" }
            ]
        },
        "Speciali": {
    soldati: [
        { nome: "Schiavo", costo: 900, rango: "B", pesoM: 0, max: 3, stats: ["-1", "/", "-1", "-1", "/", "0"], regole: "Servitore" }
    ]
}
    },
    schemi: [
        "Pressing Alto (5 p.a.)", "Forcing Offensivo (6 p.a.)", "Fuorigioco (4 p.a.)",
        "Raddoppio di marcatura (3 p.a.)", "Giro Palla (3 p.a.)", "Contropiede (6 p.a.)"
    ],
    fascia: {
        tipi: [
            { nome: "Straccio sdrucito", costo: 0, slot: 0 },
            { nome: "Pezzo di cuoio", costo: 850, slot: 1 },
            { nome: "Fascia di velluto", costo: 1200, slot: 2 },
            { nome: "Drappo di seta dell'est", costo: 1550, slot: 3 }
        ],
        incanti: [
            { nome: "Carisma", desc: "Aggiunge +1d3 al fervore del pubblico" },
            { nome: "Persuasione", desc: "Trasforma un cartellino rosso in uno giallo oppure annulla un giallo" },
            { nome: "Sadismo", desc: "Fino a fine turno il giocatore può ripetere il tiro per ferire in tutti gli scontri" },
            { nome: "Dissuasione", desc: "Può far ritirare una volta il dado arbitro" },
            { nome: "Vigoria", desc: "Il movimento tattico concesso è fissato a due caselle per tutto il turno" },
            { nome: "Tempra", desc: "Recupera 1d3 p. An" }
        ]
    },
    abilita: {
        Habilitas: {
            Portiere: [
                { nome: "Tempestivo", desc: "+1(M) su intervento a valanga", costo: 280 },
                { nome: "Bravo nelle uscite", desc: "+1 nelle uscite", costo: 280 }
            ],
            Difensore: [
                { nome: "Picchiatore", desc: "Ripete dado per ferire", costo: 385 },
                { nome: "Crossatore", desc: "+1 (P) al passaggio in area", costo: 280 }
            ],
            Centrocampista: [
                { nome: "Incontrista", desc: "+1 ala prova di contrasto", costo: 280 },
                { nome: "Tiratore", desc: "+1 al tiro fuori area", costo: 280 }
            ],
            Attaccante: [
                { nome: "Fantasista", desc: "+1 alla prova di dribbling", costo: 280 },
                { nome: "Assist-man", desc: "+1 alla prova di passaggio in area", costo: 280 }
            ],
            Tutti: [
                { nome: "Sempre pronto", desc: "+1 tiro di iniziativa", costo: 245 },
                { nome: "Infaticabile", desc: "+2 An", costo: 210 },
                { nome: "Esterno", desc: "Può compiere 2 volte lo scatto (+1 p.a.)", costo: 350 }
            ]
        },
        Ingenium: {
            Portiere: [
                { nome: "Pararigori", desc: "+1 casella al token portiere", costo: 385 }
            ],
            Difensore: [
                { nome: "Muro", desc: "+1 casella per movimento tattico", costo: 280 },
                { nome: "Cattivo", desc: "+1 al tiro sulla tabella delle ferite", costo: 280 }
            ],
            Centrocampista: [
                { nome: "Attento", desc: "Muove oltre d3+1 su rimessa veloce", costo: 245 },
                { nome: "Doppio passo", desc: "Su dribbling riuscito +1 casella ulteriore", costo: 315 },
                { nome: "Playmaker", desc: "Se muove M-1 ha +1 alla prova di passaggio", costo: 245 }
            ],
            Attaccante: [
                { nome: "Sempre in linea", desc: "+1 casella al movimento tattico", costo: 280 },
                { nome: "Scavetto", desc: "Portiere deve parare su casella destinazione", costo: 420 },
                { nome: "Tiro a giro", desc: "Ripete il dado porta se tira su II palo", costo: 420 }
            ],
            Tutti: [
                { nome: "Rigorista", desc: "+1 casella al token palla", costo: 385 },
                { nome: "Simulatore", desc: "Conosce l'azione Simulazione", costo: 315 },
                { nome: "Immarcabile", desc: "Conosce l'azione Stop a seguire", costo: 315 },
                { nome: "Cassaforte", desc: "Conosce l'azione Scarico palla", costo: 315 },
                { nome: "Isùlfr", desc: "M+3/Pn.a./T-2/F+1/An0", costo: 0 }
            ]
        }
    },
    comitatus: {
        sempre: [
            { id: "veggente", nome: "Veggente", tipo: "multi", max: 3, label: "x", stato: 0, moltiplicaPosti: true, c1: 1000, c2: 2000, c3: 3000 },
            { id: "stregone", nome: "Stregone", tipo: "toggle", stato: false, costo: 1000 },
            { id: "capoultras", nome: "Capo Ultras", tipo: "icona-cambia", max: 3, label: "x", stato: 1, moltiplicaPosti: false, c1: 0, c2: 750, c3: 1500 },
            { id: "magister", nome: "Magister", tipo: "multi", max: 3, label: "Liv. ", stato: 0, moltiplicaPosti: false, c1: 1500, c2: 2500, c3: 4000 },
            { id: "medico", nome: "Medico", tipo: "toggle", stato: false, costo: 1500 },
            { id: "p_forza", nome: "Forza", tipo: "toggle", stato: false, costo: 1000 },
            { id: "p_tecnica", nome: "Tecnica", tipo: "toggle", stato: false, costo: 2000 },
            { id: "p_velocita", nome: "Velocità", tipo: "toggle", stato: false, costo: 300 },
            { id: "p_armatura", nome: "Armatura", tipo: "toggle", stato: false, costo: 500 }
        ],
        torneo: [
            { id: "patricius", nome: "Patricius", tipo: "toggle", stato: false, costo: 500 },
            { id: "insidiator", nome: "Insidiator", tipo: "toggle", stato: false, costo: 800 },
            { id: "lanista", nome: "Lanista", tipo: "toggle", stato: false, costo: 1200 },
            { id: "aleator", nome: "Aleator", tipo: "multi", max: 2, label: "x", stato: 0, moltiplicaPosti: true, c1: 400, c2: 800 }
        ],
        effimeri: [
            { id: "meretrice", nome: "Meretrice", costo: 500, stato: false, torneo: false },
            { id: "peculator1", nome: "Peculator", costo: 150, stato: false, torneo: true },
            { id: "peculator2", nome: "Peculator", costo: 150, stato: false, torneo: true },
            { id: "homicida", nome: "Homicida", costo: 1500, stato: false, torneo: true },
            { id: "necromante", nome: "Necromante", costo: 1500, stato: false, torneo: true }
        ]
    }
};
const database = {
    Roma: DB_GIOCO.fazioni.Roma.soldati,
    Bizantium: DB_GIOCO.fazioni.Bizantium.soldati,
    Alexandria: DB_GIOCO.fazioni.Alexandria.soldati,
    Persepolis: DB_GIOCO.fazioni.Persepolis.soldati,
    Kattegat: DB_GIOCO.fazioni.Kattegat.soldati,
    Karakorum: DB_GIOCO.fazioni.Karakorum.soldati,
    Carthagine: DB_GIOCO.fazioni.Carthagine.soldati,
    "Enclaves Celtiche": DB_GIOCO.fazioni["Enclaves Celtiche"].soldati,
    Mercenari: DB_GIOCO.fazioni.Mercenari.soldati,
    Speciali: DB_GIOCO.fazioni.Speciali.soldati,
};