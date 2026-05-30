// ==================== OPZIONI FAZIONE ====================
const OPZIONI_FAZIONE = {
    "Roma": {
    schemiEsclusivi: ["Assalto della Legione - 5 p.a."],
    incantiEsclusivi: [
        { nome: "Vigore dell'Impero", desc: "La squadra usare uno schema gratis" },
        { nome: "Gloria Eterna", desc: "Recupero 3 punti Animus" }
    ],
    rivalita: ["Carthagine"],
    regoleFazione: [
        "Vocazione Romana"
    ],
    html: `
    <div id="opzioni-roma" style="width: 100%; display: flex; gap: 15px;">
        <div style="width: 200px; display: flex; flex-direction: column; gap: 8px;">
            <div style="background: var(--primary); color: white; padding: 15px 10px; border-radius: 4px; font-weight: bold; text-align: center;">Vocazione</div>
            <select id="roma-vocazione" onchange="aggiornaVocazioneRoma()" style="padding: 4px; border-radius: 4px; border: 1px solid #ccc; width: 100%;">
                <option value="Repubblica">Repubblica</option>
                <option value="Impero">Impero</option>
            </select>
            <div id="roma-promozioni-titolo" style="font-size: 0.8em; font-weight: bold; display: none;">Promuovi a Centurione:</div>
        </div>
        <div id="roma-promozioni" style="display: none; flex: 1; gap: 10px; padding-left: 50px;"></div>
    </div>
`,
},
    "Bizantium": {
        puoEssereCapitano: function(soldato, rosaScelta, database, fazione, indice) {
    if (!soldato) return false;
    if (soldato.nome === "Belisario") return true;
    const haBelisario = rosaScelta.some(s => s.nome === "Belisario");
    if (haBelisario) return false;
    return false;
},
    rivalita: ["Persepolis"],
    regoleFazione: [
        "Concilio di Bizantium",
        "Catena di Comando"
    ],
    html: `
    <div id="opzioni-bizantium" style="width: 100%; display: flex; gap: 30px; align-items: center; height: 100%;">
        <div style="display: flex; align-items: center; gap: 60px; padding-left: 30px;">
            <span style="font-weight: bold; color: var(--primary); font-size: 1.5em;">Capitano</span>
            <div style="width: 70px; height: 70px; border-radius: 50%; border: 3px solid var(--primary); background: white;"></div>
        </div>
        <div style="display: flex; align-items: center; gap: 40px; padding-left: 400px;">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 3px;">
                <span style="font-weight: bold; color: var(--primary); font-size: 1.2em;">Fuoco Greco</span>
                <span style="font-weight: bold; color: var(--primary); font-size: 1.2em;">Evento del Pubblico (14)</span>
            </div>
            <img src="Immagini/Fuoco Greco.png" alt="Fuoco Greco" style="width: 230px; height: 160px; object-fit: contain;" onerror="this.style.display='none'">
        </div>
    </div>
`,
    },
    "Persepolis": {
    ingeniumEsclusivi: {
        Tutti: [
            { nome: "Attraversare il Chinvat", desc: "Conosce l'omonima att. di risp.", costo: 315, max: 2 }
        ]
    },
    incantiEsclusivi: [
        { nome: "Dualismo dello spirito", desc: "Vedi regole" }
    ],
    puoEssereCapitano: function(soldato, rosaScelta, database, fazione, indice) {
        if (!soldato) return false;
        return soldato.rango !== "M";
    },
    rivalita: ["Bizantium,", "Alexandria"],
    regoleFazione: ["Nessuna"],
    html: `
    <div id="opzioni-persepolis" style="width: 100%; display: flex; gap: 30px; align-items: center; height: 100%; padding-left: 700px;">
        <div style="display: flex; align-items: center; gap: 20px;">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 3px;">
                <span style="font-weight: bold; color: var(--primary); font-size: 1.2em;">Torce di Zolfo</span>
                <span style="font-weight: bold; color: var(--primary); font-size: 1.2em; white-space: nowrap;">Evento del Pubblico (10)</span>
            </div>
            <img src="Immagini/Torce di Zolfo.jpg" alt="Torce di Zolfo" style="width: 230px; height: 160px; padding-left: 30px; object-fit: contain;" onerror="this.style.display='none'">
        </div>
    </div>
`,
},
    "Alexandria": {
    incantiEsclusivi: [
        { nome: "Furia del deserto", desc: "Evoca tempesta di sabbia" }
    ],
    minStratega: 1,
    puoEssereCapitano: function(soldato, rosaScelta, database, fazione, indice) {
    if (!soldato) return false;
    if (soldato.nome === "Smenkhara") return true;
    const haSmenkhara = rosaScelta.some(s => s.nome === "Smenkhara");
    if (haSmenkhara) return false;
    return soldato.nome === "Khereb";
},
    rivalita: ["Bizantium"],
    regoleFazione: ["Marchi degli Dei"],
    html: `
        <div id="opzioni-alexandria" style="width: 100%;">
            <h4 style="margin: 0 0 10px 100px; color: #333;">Marchio degli Dei</h4>
            <div id="marchio-degli-dei-container">
                <div style="color: #999; text-align: center; padding: 20px;">Caricamento...</div>
            </div>
        </div>
    `,
    init: function() {
        if (!window.marchiScelti) window.marchiScelti = {};
        
        function getEffettoMarchio(marchio) {
            if (marchio === 'Amon-Ra') return '(x1) +1 Punti Fazione / (x2) +3 Punti Fazione';
            if (marchio === 'Anubi') return '(x1) Il Khereb ignora la Ia ferita / (x2) La squadra ignora una ferita subita per ogni ferita inflitta';
            if (marchio === 'Iside') return '(x1) Converti ogni p.An. in 3 p.a. una volta / (x2) Una volta per tempo tempo';
            return '';
        }
        
        function getCostoMarchio(marchio, attivo) {
            if (!attivo) return '0';
            if (marchio === 'Amon-Ra') return '350';
            if (marchio === 'Anubi') return '400';
            if (marchio === 'Iside') return '400';
            return '0';
        }
        
        function getDioScelto() {
            for (let key in window.marchiScelti) {
                if (window.marchiScelti[key].attivo && window.marchiScelti[key].scelta) {
                    return window.marchiScelti[key].scelta;
                }
            }
            return null;
        }
        
        function aggiornaContainer() {
            const container = document.getElementById('marchio-degli-dei-container');
            if (!container) return;
            
            if (typeof rosaScelta === 'undefined' || typeof database === 'undefined') {
                container.innerHTML = '<div style="color: #999; text-align: center; padding: 20px;">Caricamento...</div>';
                return;
            }
            
            const fazioneCorrente = document.getElementById('fazione-select')?.value || 'Alexandria';
            const sGiocatori = [];
            
            for (let i = 0; i < rosaScelta.length; i++) {
                const slot = rosaScelta[i];
                if (slot && slot.nome) {
                    const tuttiGiocatori = [...database[fazioneCorrente], ...database.Mercenari];
                    const giocatore = tuttiGiocatori.find(g => g.nome === slot.nome);
                    if (giocatore && giocatore.rango === 'S') {
                        if (!window.marchiScelti[i]) {
                            window.marchiScelti[i] = { attivo: false, scelta: '' };
                        }
                        sGiocatori.push({
                            numero: i + 1,
                            nome: slot.nome,
                            indice: i,
                            attivo: window.marchiScelti[i].attivo,
                            scelta: window.marchiScelti[i].scelta
                        });
                    }
                }
            }
            
            if (sGiocatori.length === 0) {
                container.innerHTML = '<div style="color: #999; text-align: center; padding: 20px;">Nessun calciatore di rango S nella squadra</div>';
                return;
            }
            
            let html = '<div style="display: flex; flex-direction: column; gap: 4px;">';
            
            for (let g of sGiocatori) {
                const checkedAttr = g.attivo ? 'checked' : '';
                const selectDisabled = g.attivo ? '' : 'disabled';
                const raSelected = g.scelta === 'Amon-Ra' ? 'selected' : '';
                const isideSelected = g.scelta === 'Iside' ? 'selected' : '';
                const anubiSelected = g.scelta === 'Anubi' ? 'selected' : '';
                const effettoTesto = getEffettoMarchio(g.scelta);
                const costoTesto = getCostoMarchio(g.scelta, g.attivo);
                
                html += `
                    <div class="marchio-riga" data-indice="${g.indice}" style="display: flex; align-items: center; padding: 2px 0;">
                        <div style="width: 40px; display: flex; justify-content: center;">
                            <div style="width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--primary); background: white; color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.95em;">${g.numero}</div>
                        </div>
                        <div style="width: 80px; font-weight: bold; margin-left: 5px;">${g.nome}</div>
                        <div style="width: 40px; text-align: center; margin-left: 5px;">
                            <input type="checkbox" class="marchio-checkbox" style="accent-color: var(--primary); width: 18px; height: 18px; cursor: pointer;" ${checkedAttr}>
                        </div>
                        <select class="marchio-select" style="width: 150px; padding: 5px; border-radius: 4px; margin-left: 5px; border: 1px solid #ccc; background: white; font-size: 1.2em;" ${selectDisabled}>
                            <option value="">-- Scegli --</option>
                            <option value="Amon-Ra" ${raSelected}>Amon-Ra</option>
                            <option value="Anubi" ${anubiSelected}>Anubi</option>
                            <option value="Iside" ${isideSelected}>Iside</option>
                        </select>
                        <div class="effetto-marchio" style="width: 850px; height: 24px; border: 1px solid #ccc; border-radius: 3px; background: #f9f9f9; font-size: 1.2em; color: #666; display: flex; align-items: center; padding: 0 5px; margin-left: 10px;">${effettoTesto || ''}</div>
                        <div class="costo-marchio" style="width: 60px; height: 24px; border: 1px solid #ccc; border-radius: 3px; background: #f9f9f9; font-weight: bold; color: #333; display: flex; align-items: center; justify-content: center; margin-left: 10px;">${costoTesto ? costoTesto + ' c' : ''}</div>
                    </div>
                `;
            }
            
            html += '</div>';
            container.innerHTML = html;
            
            const righe = document.querySelectorAll('.marchio-riga');
            for (let riga of righe) {
                const indice = parseInt(riga.dataset.indice);
                const checkbox = riga.querySelector('.marchio-checkbox');
                const select = riga.querySelector('.marchio-select');
                const effettoDiv = riga.querySelector('.effetto-marchio');
                const costoDiv = riga.querySelector('.costo-marchio');
                
                checkbox.addEventListener('change', function() {
                    if (this.checked) {
                        const dioScelto = getDioScelto();
                        if (dioScelto) {
                            window.marchiScelti[indice].scelta = dioScelto;
                            select.value = dioScelto;
                        }
                        select.disabled = false;
                        window.marchiScelti[indice].attivo = true;
                        const scelta = select.value;
                        if (scelta) {
                            effettoDiv.innerHTML = getEffettoMarchio(scelta);
                            costoDiv.innerHTML = getCostoMarchio(scelta, true) + ' c';
                        }
                    } else {
                        select.disabled = true;
                        select.value = '';
                        window.marchiScelti[indice].attivo = false;
                        window.marchiScelti[indice].scelta = '';
                        effettoDiv.innerHTML = '';
                        costoDiv.innerHTML = '0 c';
                    }
                    aggiornaContainer();
                    if (typeof aggiornaValidazione !== 'undefined') aggiornaValidazione();
                });
                
                select.addEventListener('change', function() {
                    const scelta = this.value;
                    for (let key in window.marchiScelti) {
                        if (window.marchiScelti[key].attivo) {
                            window.marchiScelti[key].scelta = scelta;
                        }
                    }
                    aggiornaContainer();
                    if (typeof aggiornaValidazione !== 'undefined') aggiornaValidazione();
                });
            }
        }
        
        let ultimoStato = '';
        setInterval(function() {
            if (typeof rosaScelta !== 'undefined') {
                const statoCorrente = JSON.stringify(rosaScelta.map(function(s) { return s ? s.nome : null; }));
                if (statoCorrente !== ultimoStato) {
                    ultimoStato = statoCorrente;
                    aggiornaContainer();
                }
            }
        }, 500);
        
        setTimeout(aggiornaContainer, 500);
    }
},
    "Kattegat": {
    ingeniumEsclusivi: {
        Tutti: [
            { nome: "Veggenter Runico", desc: "Scommetti esito dado DERBI", costo: 280, max: 2, soloRango: "V" }
        ]
    },
    minStratega: 1,
    puoEssereCapitano: function(soldato, rosaScelta, database, fazione, indice) {
        if (!soldato) return false;
        return soldato.nome === "Jarl";
    },
    rivalita: ["Speciale"],
    regoleFazione: ["Sete di Sangue", "Favore degli Dei"],
     html: `
    <div id="opzioni-kattegat" style="width: 100%; display: flex; gap: 20px; align-items: center; height: 100%;">
        <div style="display: flex; flex-direction: column; align-items: center; gap: 3px;">
            <img src="Immagini/Favore degli Dei.jpg" alt="Favore degli Dei" style="width: 230px; height: 160px; object-fit: contain;" onerror="this.style.display='none'">
        </div>
        <div style="display: flex; flex-direction: column; gap: 3px; font-size: 0.9em; color: #333;">
            <span style="font-weight: bold; color: var(--primary); font-size: 1.2em;">Favore degli Dei</span>
            <span><b>Odino</b> - +1(T) ad un calciatore fino a fine turno</span>
            <span><b>Loki</b> - Ogni gioc. obbliga l'avversario a ritirare un dado entro fine turno</span>
            <span><b>Thor</b> - +2(F) ad un calciatore fino a fine fase</span>
            <span><b>Freya</b> - Ignora effetti di una ferita, alla prox. l'avv. tira 2x e sceglie</span>
            <span><b>Tyr</b> - +1d3 p. Fazione</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 3px;">
            <span style="font-weight: bold; color: var(--primary); font-size: 1.2em;">Urlo di Guerra</span>
            <span style="font-weight: bold; color: var(--primary); font-size: 1.2em;">Evento del Pubblico (11)</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 3px;">
            <img src="Immagini/Urlo di Guerra.jpg" alt="Urlo di Guerra" style="width: 230px; height: 160px; object-fit: contain;" onerror="this.style.display='none'">
        </div>
    </div>
`,
},
    "Karakorum": {
    incantiEsclusivi: [
        { nome: "Richiamo di Tulpar", desc: "Vedi regole" }
    ],
    rivalita: ["Persepolis"],
    regoleFazione: ["Nessuna"],
    html: ""
},
    "Carthagine": {
    minStratega: 1,
    puoEssereCapitano: function(soldato, rosaScelta, database, fazione, indice) {
        if (!soldato) return false;
        return soldato.rango === "B";
    },
    rivalita: ["Roma,", "Alexandria"],
    regoleFazione: ["Maestri di Reclutamento", "Maestri del Conio"],
    html: `
    <div id="opzioni-carthagine" style="width: 100%;">
        <h4 style="margin: 0 0 10px 100px; color: #333;">Maschera di Riso Sardonico - Oggetto Incantato</h4>
        <div id="maschera-container">
            <div style="color: #999; text-align: center; padding: 20px;">Caricamento...</div>
        </div>
    </div>
`,
init: function() {
    if (!window.maschereScelte) window.maschereScelte = {};
    
    function getEffettoMaschera() {
        return '-2(M) a tutti gli avversari entro 2 caselle';
    }
    
    function getCostoMaschera(attivo) {
        return attivo ? '385' : '0';
    }
    
    function aggiornaContainer() {
        const container = document.getElementById('maschera-container');
        if (!container) return;
        
        const fazioneCorrente = document.getElementById('fazione-select')?.value || 'Carthagine';
        const regesList = [];
        
        for (let i = 0; i < rosaScelta.length; i++) {
            const slot = rosaScelta[i];
            if (slot && slot.nome === 'Reges') {
                if (!window.maschereScelte[i]) {
                    window.maschereScelte[i] = { attivo: false };
                }
                regesList.push({
                    numero: i + 1,
                    indice: i,
                    attivo: window.maschereScelte[i].attivo
                });
            }
        }
        
        if (regesList.length === 0) {
            container.innerHTML = '<div style="color: #999; text-align: center; padding: 20px;">Nessun Reges in squadra</div>';
            return;
        }
        
        let html = '<div style="display: flex; flex-direction: column; gap: 4px;">';
        
        for (let g of regesList) {
            const checkedAttr = g.attivo ? 'checked' : '';
            const effettoTesto = getEffettoMaschera();
            const costoTesto = getCostoMaschera(g.attivo);
            
            html += `
                <div class="maschera-riga" data-indice="${g.indice}" style="display: flex; align-items: center; padding: 2px 0;">
                    <div style="width: 40px; display: flex; justify-content: center;">
                        <div style="width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--primary); background: white; color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.95em;">${g.numero}</div>
                    </div>
                    <div style="width: 80px; font-weight: bold; margin-left: 5px;">Reges</div>
                    <div style="width: 40px; text-align: center; margin-left: 5px;">
                        <input type="checkbox" class="maschera-checkbox" style="accent-color: var(--primary); width: 18px; height: 18px; cursor: pointer;" ${checkedAttr}>
                    </div>
                    <div class="effetto-maschera" style="width: 650px; height: 28px; border: 1px solid #ccc; border-radius: 3px; background: #f9f9f9; font-size: 1.2em; color: #666; display: flex; align-items: center; padding: 0 8px; margin-left: 10px;">${effettoTesto || ''}</div>
                    <div class="costo-maschera" style="width: 60px; height: 24px; border: 1px solid #ccc; border-radius: 3px; background: #f9f9f9; font-weight: bold; color: #333; display: flex; align-items: center; justify-content: center; margin-left: 10px;">${costoTesto ? costoTesto + ' c' : ''}</div>
                </div>
            `;
        }
        
        html += '</div>';
        container.innerHTML = html;
        
        const righe = document.querySelectorAll('.maschera-riga');
        for (let riga of righe) {
            const indice = parseInt(riga.dataset.indice);
            const checkbox = riga.querySelector('.maschera-checkbox');
            const effettoDiv = riga.querySelector('.effetto-maschera');
            const costoDiv = riga.querySelector('.costo-maschera');
            
            checkbox.addEventListener('change', function() {
                window.maschereScelte[indice].attivo = this.checked;
                effettoDiv.innerHTML = getEffettoMaschera();
                costoDiv.innerHTML = getCostoMaschera(this.checked) + (this.checked ? ' c' : '');
                if (typeof aggiornaValidazione !== 'undefined') aggiornaValidazione();
            });
        }
    }
    
    let ultimoStato = '';
    setInterval(function() {
        if (typeof rosaScelta !== 'undefined') {
            const statoCorrente = JSON.stringify(rosaScelta.map(function(s) { return s ? s.nome : null; }));
            if (statoCorrente !== ultimoStato) {
                ultimoStato = statoCorrente;
                aggiornaContainer();
            }
        }
    }, 500);
    
    setTimeout(aggiornaContainer, 500);
}
    },
    "Enclaves Celtiche": {
    clann: [
    {
        nome: "Clann Arduinna",
        costo: 7495,
        membri: ["Ambactus", "Geseat", "Tràill", "Druido"]
    },
    {
        nome: "Clann Belenoi",
        costo: 7090,
        membri: ["Fiann", "Fiann", "Fiann", "Druido"]
    },
    {
        nome: "Clann Lugos",
        costo: 7760,
        membri: ["Ambactus", "Bansidhe", "Bansidhe", "Tohrann"]
    },
    {
        nome: "Clann Mathon",
        costo: 7500,
        membri: [ "Ambactus", "Tràill", "Bansidhe", "Banshee"]
    },
    {
        nome: "Clann Carnutes",
        costo: 6365,
        membri: ["Tràill", "Druido", "Tohrann"]
    },
    {
        nome: "Clann Branoc",
        costo: 7395,
        membri: ["Geseat", "Geseat", "Ambactus", "Fiann"]
    },
    {
        nome: "Clann Drus",
        costo: 7420,
        membri: ["Druido", "Bansidhe", "Bansidhe", "Tràill"]
    },
    {
        nome: "Clann Formori",
        costo: 8170,
        membri: ["Tohrann", "Tohrann", "Fiann", "Fiann"]
    },
    {
        nome: "Clann Galian",
        costo: 7860,
        membri: ["Geseat", "Ambactus", "Tràill", "Banshee"]
    },
    {
        nome: "Clann Nemeton",
        costo: 7800,
        membri: ["Tohrann", "Geseat", "Ambactus", "Fiann"]
    }
],
puoEssereCapitano: function(soldato, rosaScelta, database, fazione, indice) {
        return false;
    },
rivalita: ["Tutte le Fazioni"],
    regoleFazione: ["Adunata dei Clann"],
    html: `
    <div id="opzioni-enclaves" style="width: 100%; display: flex; align-items: flex-start;">
        <button class="btn-apri-clann" onclick="apriPopupClann()"><span class="piu-grande">+</span><br><span class="testo-clann">Raduna<br>Clann</span></button>
        <div class="clann-selezionati-area" id="clann-selezionati-area"></div>
    </div>
`,
    init: function() {
        aggiornaContatoriClann();
    }
}
};