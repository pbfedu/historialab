// ==========================================
// BANCO GENERATIVO DE DATOS HISTÓRICOS (questions.js)
// Organizado por capítulos y tipos de juego
// ==========================================

const CHAPTER_DATA = {
  1: {
   id: 1,
   title: "Capítol 1: El segle XVIII – El segle de les Llums",
   desc: "Absolutisme borbònic, Decrets de Nova Planta, Despotisme Il·lustrat i la Il·lustració",
   color: "bg-yellow-500",
   available: true,
   timeline: [
     { id: "t0_1", text: "Guerra de Successió Espanyola", year: "???", icon: "fa-shield-halved", exp: "Conflicte internacional i civil després de la mort de Carles II sense descendència [1, 2]." },
     { id: "t0_2", text: "Decrets de Nova Planta", year: "???", icon: "fa-file-signature", exp: "Abolició dels furs i institucions de la Corona d'Aragó i imposició del model centralista de Castella [3]." },
     { id: "t0_3", text: "Reinat de Carles III", year: "???", icon: "fa-crown", exp: "Etapa de Despotisme Il·lustrat amb reformes econòmiques, educatives i d'infraestructures [4, 5]." },
     { id: "t0_4", text: "Independència dels Estats Units", year: "???", icon: "fa-flag", exp: "Nascuda de la insurrecció de les tretze colònies, crea la primera Constitució escrita de la història [6]." },
     { id: "t0_5", text: "Liberalització del comerç amb Amèrica", year: "???", icon: "fa-ship", exp: "Obertura comercial que va beneficiar l'exportació catalana de vins, aiguardents i indianes [3, 4]." }
   ],
   kahoot: [
     {
       type: 'classic',
       question: "Quin monarca borbònic va accedir al tron espanyol després de la Guerra de Successió?",
       options: [
         { text: "Felip V (Felip d'Anjou)", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Carles III", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Ferran VI", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Carles II", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Felip de Anjou (Felip V) es va instaurar com a monarca de la dinastia borbònica a Espanya [1, 2]."
     },
     {
       type: 'slider',
       question: "En quin any es va proclamar la Independència dels Estats Units d'Amèrica?",
       minYear: 1750, maxYear: 1800, targetYear: 1776,
       exp: "L'any 1776 les tretze colònies d'Amèrica del Nord es van independitzar [6]."
     },
     {
       type: 'multi',
       question: "Quins territoris van perdre els seus furs i institucions amb els Decrets de Nova Planta?",
       options: [
         { id: 'k0_1', text: "Catalunya", correct: true },
         { id: 'k0_2', text: "València", correct: true },
         { id: 'k0_3', text: "Aragó", correct: true },
         { id: 'k0_4', text: "País Basc", correct: false }
       ],
       exp: "Es van suprimir els furs de la Corona d'Aragó (Catalunya, Aragó, València i Mallorca), mentre que es van respectar els del País Basc i Navarra [3]."
     },
     {
       type: 'classic',
       question: "Quin era el lema característic del Despotisme Il·lustrat a Europa?",
       options: [
         { text: "Tot per al poble però sense el poble", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Llibertat, Igualtat, Fraternitat", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Déu, Pàtria, Rei i Furs", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "La sobirania resideix en la Nació", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Les monarquies del Despotisme Il·lustrat buscaven reformar l'administració sense modificar les bases de l'Antic Règim [7]."
     },
     {
       type: 'classic',
       question: "Quin pintor va realitzar l'obra 'La tardor o la verema' (1786-1787)?",
       options: [
         { text: "Francisco de Goya", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Jean-Honoré Fragonard", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Francisco Salzillo", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Ramon Martí i Alsina", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Goya va pintar 'La tardor o la verema' entre 1786 i 1787, conservat al Museu del Prado [8]."
     },
     {
       type: 'slider',
       question: "En quins anys va començar el reinat de Carles III a Espanya?",
       minYear: 1740, maxYear: 1800, targetYear: 1759,
       exp: "El reinat de Carles III, exponent del Despotisme Il·lustrat, va anar de 1759 a 1788 [5]."
     },
     {
       type: 'multi',
       question: "Quins productes exportava principalment la burgesia catalana a Amèrica al segle XVIII?",
       options: [
         { id: 'k0_5', text: "Vi i aiguardent", correct: true },
         { id: 'k0_6', text: "Teixits de cotó estampats (indianes)", correct: true },
         { id: 'k0_7', text: "Fruita seca", correct: true },
         { id: 'k0_8', text: "Argent i or", correct: false }
       ],
       exp: "Catalunya exportava vi, aiguardent, fruita seca i indianes, mentre importava sucre, cotó i cacau [4, 9]."
     },
     {
       type: 'classic',
       question: "Com es coneixia als comerciants retornats d'Amèrica amb capital per invertir a la indústria catalana?",
       options: [
         { text: "Indià", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Crioll", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Afrancesat", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Cacique", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La figura de l'indià amb capital repatriat va afavorir el trànsit cap a una economia industrial a Catalunya [4]."
     },
     {
       type: 'multi',
       question: "Quins filòsofs francesos van destacar dins del moviment de la Il·lustració segons les fonts?",
       options: [
         { id: 'k0_9', text: "Montesquieu", correct: true },
         { id: 'k0_10', text: "Voltaire", correct: true },
         { id: 'k0_11', text: "Rousseau", correct: true },
         { id: 'k0_12', text: "Adam Smith", correct: false }
       ],
       exp: "Montesquieu, Voltaire i Rousseau van ser tres grans pensadors de la Il·lustració [8]."
     },
     {
       type: 'classic',
       question: "Quines entitats es van crear per impulsar l'educació, l'agricultura i la indústria local al s. XVIII?",
       options: [
         { text: "Sociedades Económicas de Amigos del País", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Juntes de Defensa", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Gremis d'Artesans", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Tribunals de la Inquisició", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Les Sociedades Económicas de Amigos del País van ser creades per afavorir el desenvolupament econòmic i educatiu [10]."
     },
     {
       type: 'slider',
       question: "En quin any la revolució anglesa va posar fi a la monarquia absoluta d'Estuard?",
       minYear: 1650, maxYear: 1720, targetYear: 1689,
       exp: "L'any 1689 una revolució va instaurar la monarquia parlamentària amb la dinastia Orange [11]."
     },
     {
       type: 'classic',
       question: "Quina d'aquestes característiques NO pertanyia a la societat i economia de l'Antic Règim?",
       options: [
         { text: "Alta mobilitat social basada en els mèrits individuals", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Elevada natalitat i mortalitat", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Societat estamental i privilegis nobiliaris", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Predomini d'activitats agrícoles de subsistència", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La mobilitat social per mèrits era una idea defensada per la Il·lustració, enfront de la immobilitat estamental de l'Antic Règim [12, 13]."
     }
   ],
   xafarderia: {
     id: "segle18",
     title: "La Cort i la Societat del Segle XVIII",
     desc: "Organitza els actors i grups clau de l'època de les Llums i el Despotisme Il·lustrat.",
     center: "Carles III", centerRole: "Monarca Il·lustrat (1759-1788)", icon: "fa-crown", color: "bg-duoYellow text-slate-900",
     slots: [
       { id: "s1", label: "PRIMER BORBÓ", relation: "Instaura el centralisme i els Decrets de Nova Planta", correct: "Felip V", icon: "fa-scroll" },
       { id: "s2", label: "INSTITUCCIÓ REFORMISTA", relation: "Fomenta la instrucció, l'agricultura i la indústria", correct: "Sociedades Económicas", icon: "fa-book" },
       { id: "s3", label: "PENSADORS IL·LUSTRATS", relation: "Critiquen l'Antic Règim i defensen la Raó", correct: "Montesquieu, Voltaire i Rousseau", icon: "fa-lightbulb" },
       { id: "s4", label: "IMPULS CATALÀ", relation: "Inverteixen en la indústria de les indianes i el comerç", correct: "Comerciants i Indians", icon: "fa-ship" }
     ],
     chars: [
       { name: "Felip V", role: "Rei Centralista" },
       { name: "Sociedades Económicas", role: "" },
       { name: "Montesquieu, Voltaire i Rousseau", role: "" },
       { name: "Comerciants i Indians", role: "" }
     ]
   },
   boe: [
     { id: "b0_1", text: "«Queden abolits i sense efecte tots els furs, privilegis i costums de la Corona d'Aragó, reduint-se a les lleis de Castella.»", type: "absolutisme", sub: "Decrets de Nova Planta de Felip V", exp: "Va suposar la fi de les institucions pròpies de Catalunya i la Corona d'Aragó [3]." },
     { id: "b0_2", text: "«Establiment de les Sociedades Económicas de Amigos del País per fomentar l'educació primària, l'agricultura i les indústries.»", type: "moderat", sub: "Reformes de Carles III", exp: "Mesura del Despotisme Il·lustrat per modernitzar l'economia [10]." },
     { id: "b0_3", text: "«Concessió de la llibertat de comerç directe entre els ports peninsulars, inclòs el de Barcelona, i els territoris d'Amèrica.»", type: "progressista", sub: "Mesures econòmiques del s. XVIII", exp: "Impuls clau per a les exportacions catalanes de vi, aiguardent i indianes [3, 4]." },
     { id: "b0_4", text: "«Sostenim com a veritats evidents que tots els homes són creats iguals i dotats de drets inalienables com la vida i la llibertat.»", type: "progressista", sub: "Declaració d'Independència dels EUA (1776)", exp: "Aplicació de les idees de la Il·lustració en un text legislatiu [6]." },
     { id: "b0_5", text: "«Perquè no es pugui abusar del poder, cal que el poder aturi el poder mitjançant la divisió de poders.»", type: "progressista", sub: "Pensament Il·lustrat (Montesquieu)", exp: "Crítica a la monarquia absoluta pròpia de l'Antic Règim [8, 13]." }
   ],
   conecta: [
     { id: "c0_1", left: "Decrets de Nova Planta", right: "Fi de les lleis i institucions de la Corona d'Aragó", exp: "Instauració d'un sistema centralitzador i uniformista com el francés [3]." },
     { id: "c0_2", left: "Carles III", right: "Monarca representant del Despotisme Il·lustrat a Espanya", exp: "Va introduir reformes per modernitzar el país sense canviar l'absolutisme [4, 5]." },
     { id: "c0_3", left: "Indianes", right: "Teixits de cotó estampats produïts a Catalunya", exp: "Producte clau d'exportació cap als mercats d'Amèrica [3, 4]." },
     { id: "c0_4", left: "Montesquieu, Voltaire i Rousseau", right: "Filòsofs de la Il·lustració", exp: "Intel·lectuals que criticaven la societat estamental i defensaven la Raó [8, 14]." }
   ],
   veritat: [
     { id: "v0_1", statement: "Felip V va respectar les Corts i les lleis pròpies de Catalunya després de la Guerra de Successió.", isTrue: false, exp: "Fals! Va abolir els seus furs mitjançant els Decrets de Nova Planta [3]." },
     { id: "v0_2", statement: "Els furs del País Basc i Navarra van ser respectats després dels Decrets de Nova Planta.", isTrue: true, exp: "Veritat! Aquests furs no van ser suprimits [3]." },
     { id: "v0_3", statement: "El Despotisme Il·lustrat es defensava amb el lema 'Tot per al poble però sense el poble'.", isTrue: true, exp: "Veritat! Buscava afavorir la gestió sense donar poder polític al poble [7]." },
     { id: "v0_4", statement: "Durant el reinat de Carles III es va construir un sistema radial de camins amb centre a Madrid.", isTrue: true, exp: "Veritat! Per impulsar les comunicacions interiors [1]." },
     { id: "v0_5", statement: "La Independència dels Estats Units de 1776 va donar lloc a la primera Constitució escrita de la història.", isTrue: true, exp: "Veritat! Basada en el liberalisme i la Il·lustració [6]." },
     { id: "v0_6", statement: "La liberalització del comerç amb Amèrica no va beneficiar gens l'economia catalana.", isTrue: false, exp: "Fals! Va impulsar les exportacions d'indianes i aiguardents [3, 4]." },
     { id: "v0_7", statement: "La Il·lustració defensava la superstició i la intolerància religiosa com a bases de l'Estat.", isTrue: false, exp: "Fals! Promovia l'ús de la Raó i denunciava la superstició [13, 14]." },
     { id: "v0_8", statement: "Carles II va ser el darrer rei espanyol de la casa d'Àustria i va morir sense descendència.", isTrue: true, exp: "Veritat! Això va provocar la Guerra de Successió Espanyola [1, 2]." }
   ],
   motPerdut: {
     title: "El Segle XVIII i la Il·lustració",
     text: "La mort sense fills de ___ va desencadenar la Guerra de Successió. Posteriorment, els pensadors il·lustrats van confiar en la ___ per modernitzar la societat.",
     blanks: [
       { id: "m0_1", answer: "Carles II", options: ["Carles II", "Felip V", "Carles III"] },
       { id: "m0_2", answer: "Raó", options: ["Raó", "superstició", "tradició"] }
     ],
     exp: "La fi de la dinastia Àustria va portar els Borbons i les idees de la Il·lustració [1, 2, 13]."
   }
 },
   2: {
   id: 2,
   title: "Capítol 2: Crisi de l'Antic Règim i Guerra del Francès (1808-1814)",
   desc: "Invasió Napoleònica, Guerra de la Independència, resistència popular i Corts de Cadis",
   color: "bg-duoGreen",
   available: true,
   timeline: [
     { id: "t1_1", text: "Tractat de Fontainebleau", year: "???", icon: "fa-file-signature", exp: "Permet el pas de les tropes de Napoleó per Espanya cap a Portugal." },
     { id: "t1_2", text: "Motí d'Aranjuez", year: "???", icon: "fa-hand-fist", exp: "Caiguda de Manuel Godoy i abdicació forçada de Carles IV en Ferran VII." },
     { id: "t1_3", text: "Aixecament del 2 de Maig i Abdicacions de Baiona", year: "???", icon: "fa-fire-flame-curved", exp: "Revolta popular a Madrid i cessió forçada de la corona a Josep I Bonaparte." },
     { id: "t1_4", text: "Batalla de Bailèn", year: "???", icon: "fa-shield-halved", exp: "Primera gran derrota de l'exèrcit napoleònic a camp obert a Europa." },
     { id: "t1_5", text: "Setge de Girona", year: "???", icon: "fa-fort-awesome", exp: "Resistència heroica i tres setges consecutius que van devastar la ciutat de Girona." },
     { id: "t1_6", text: "Convocatòria de les Corts de Cadis", year: "???", icon: "fa-building-columns", exp: "La Junta Suprema Central convoca reunió de diputats liberals i absolutistes a Cadis." },
     { id: "t1_7", text: "Promulgació de 'La Pepa'", year: "???", icon: "fa-scroll", exp: "Aprovació de la primera Constitució liberal d'Espanya el dia de Sant Josep." },
     { id: "t1_8", text: "Tractat de Valençay", year: "???", icon: "fa-handshake", exp: "Napoleó reconeix Ferran VII com a rei d'Espanya i retira les seves tropes." }
   ],
   kahoot: [
     {
       type: 'classic',
       question: "Quin tractat va permetre l'entrada de l'exèrcit de Napoleó a Espanya el 1807?",
       options: [
         { text: "Tractat de Fontainebleau", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Tractat de Valençay", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Conveni de Vergara", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Pau de Basilea", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El Tractat de Fontainebleau (1807) va autoritzar les tropes franceses a creuar Espanya per envair Portugal."
     },
     {
       type: 'slider',
       question: "En quin any es va promulgar 'La Pepa' a les Corts de Cadis?",
       minYear: 1800, maxYear: 1820, targetYear: 1812,
       exp: "La Constitució de Cadis es va promulgar el 19 de març de 1812."
     },
     {
       type: 'multi',
       question: "Quines són característiques clau de la Constitució de Cadis de 1812?",
       options: [
         { id: 'k1_1', text: "Sobirania Nacional", correct: true },
         { id: 'k1_2', text: "Monarquia Absoluta", correct: false },
         { id: 'k1_3', text: "Divisió de Poders", correct: true },
         { id: 'k1_4', text: "Confessionalitat Catòlica", correct: true }
       ],
       exp: "La Pepa defensava la Sobirania Nacional, la Divisió de Poders i mantenia el Catolicisme com a religió oficial."
     },
     {
       type: 'classic',
       question: "Com es coneixia popularment la Constitució de Cadis de 1812?",
       options: [
         { text: "La Pepa", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "La Gloriosa", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "La Pragmàtica", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "La Sanfaina", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Es va anomenar popularment 'La Pepa' perquè es va promulgar la diada de Sant Josep (19 de març)."
     },
     {
       type: 'classic',
       question: "Quin fet del març de 1808 va provocar la caiguda de Godoy i l'abdicació de Carles IV?",
       options: [
         { text: "Motí d'Aranjuez", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Aixecament del 2 de Maig", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Pronunciament de Riego", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Batalla d'Alcolea", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El Motí d'Aranjuez (març de 1808) va forçar la destitució de Godoy i la renúncia de Carles IV en el seu fill Ferran VII."
     },
     {
       type: 'slider',
       question: "En quin any va convocar la Junta Suprema Central les Corts de Cadis?",
       minYear: 1805, maxYear: 1815, targetYear: 1810,
       exp: "Les Corts se van convocar el 1810 davant l'avanç de l'ocupació francesa."
     },
     {
       type: 'multi',
       question: "Quines formes de resistència va utilitzar la població espanyola contra els francesos?",
       options: [
         { id: 'k1_5', text: "Organització en Juntes locals i provincials", correct: true },
         { id: 'k1_6', text: "Tàctica de la guerrilla", correct: true },
         { id: 'k1_7', text: "Setges urbans com Saragossa i Girona", correct: true },
         { id: 'k1_8', text: "Aliança militar amb la Santa Aliança", correct: false }
       ],
       exp: "La població va combatre mitjançant la guerrilla, la resistència en setges urbans i la creació de juntes patriòtiques."
     },
     {
       type: 'classic',
       question: "Quin tractat signat el 1813 va restaurar Ferran VII com a rei legítim d'Espanya?",
       options: [
         { text: "Tractat de Valençay", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Tractat de Fontainebleau", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Pau de Basilea", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Tractat de Utrecht", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Amb el Tractat de Valençay (1813), Napoleó va reconèixer Ferran VII com a rei i va retirar el seu exèrcit."
     },
     {
       type: 'multi',
       question: "Quins grups o posicionaments polítics van existir a Espanya durant la Guerra del Francès?",
       options: [
         { id: 'k1_9', text: "Afrancesats (reformistes il·lustrats)", correct: true },
         { id: 'k1_10', text: "Patriotes absolutistes (servils)", correct: true },
         { id: 'k1_11', text: "Patriotes liberals", correct: true },
         { id: 'k1_12', text: "Carlins furs i religió", correct: false }
       ],
       exp: "Durant la guerra van destacar els afrancesats i el bàndol patriota (dividit entre absolutistes i liberals)."
     },
     {
       type: 'slider',
       question: "En quin any va tenir lloc el devastador setge de Girona pintat per Ramon Martí i Alsina?",
       minYear: 1800, maxYear: 1815, targetYear: 1809,
       exp: "El 1809 Girona va patir el seu tercer setge, provocant la mort de prop del 50% de la població civil."
     },
     {
       type: 'classic',
       question: "Com es coneixia als espanyols il·lustrats que van donar suport al govern de Josep I Bonaparte?",
       options: [
         { text: "Afrancesats", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Servils", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Liberalistes", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Emigrats", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Els afrancesats veien en Josep I la possibilitat de modernitzar Espanya sense excessos revolucionaris."
     },
     {
       type: 'classic',
       question: "Quina va ser la primera gran derrota a camp obert de l'exèrcit napoleònic a Europa (juliol 1808)?",
       options: [
         { text: "Batalla de Bailèn", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Batalla d'Alcolea", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Derrota de Trafalgar", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Guerra Gran", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La Batalla de Bailèn (juliol de 1808) va aturar temporalment l'avanç francès i va obligar Josep I a fugir de Madrid."
     }
   ],
   xafarderia: {
     id: "josep1",
     title: "L'Espanya Napoleònica de Josep I",
     desc: "Organitza el cercle de suport i oposició del germà de Napoleó Bonaparte.",
     center: "Josep I Bonaparte", centerRole: "Rei 'Pepe Botella' (1808-1813)", icon: "fa-user-ninja", color: "bg-duoBlue",
     slots: [
       { id: "s1", label: "GERMÀ EMPERADOR", relation: "Li entrega la corona d'Espanya a Baiona", correct: "Napoleó Bonaparte", icon: "fa-crown" },
       { id: "s2", label: "GENERAL SUPREM", relation: "Comanda la repressió de Madrid el 2 de Maig", correct: "Joaquim Murat", icon: "fa-horse" },
       { id: "s3", label: "SUPORT INTEL·LECTUAL", relation: "Espanyols il·lustrats que recolzen el règim", correct: "Afrancesats", icon: "fa-book" },
       { id: "s4", label: "OPOSICIÓ POPULAR", relation: "S'organitzen en juntes de defensa i guerrilles", correct: "Patriotes Espanyols", icon: "fa-flag" }
     ],
     chars: [
       { name: "Napoleó Bonaparte", role: "" },
       { name: "Joaquim Murat", role: "" },
       { name: "Afrancesats", role: "" },
       { name: "Patriotes Espanyols", role: "" }
     ]
   },
   boe: [
     { id: "b1", text: "«La sobirania resideix essencialment en la Nació, de la qual emanen tots els poders de l'Estat.»", type: "progressista", sub: "Corts de Cadis (1812)", exp: "La sobirania nacional és l'eix fonamental del liberalisme." },
     { id: "b2", text: "«Queda restablert el Sant Ofici de la Inquisició i anul·lada tota l'obra de les Corts de Cadis.»", type: "absolutisme", sub: "Decret de 1814", exp: "Ferran VII va restaurar les institucions de l'Antic Règim." },
     { id: "b3", text: "«Espanyols: la vostra religió, la vostra independència i la vostra integritat seran conservades.»", type: "moderat", sub: "Estatut de Baiona (1808)", exp: "Carta atorgada per Josep I amb caràcter reformista moderat." },
     { id: "b4", text: "«Molts dels espanyols més il·lustres s'havien posat del costat de Josep Bonaparte... La Inquisició s'havia d'abolir.»", type: "moderat", sub: "J. M. Blanco White (1808)", exp: "Testimoni del pensament afrancesat que buscava reformes sense revolució." },
     { id: "b5", text: "«S'aboleixen els senyorius jurisdiccionals, els privilegis feudals i la Inquisició a tot el territori.»", type: "progressista", sub: "Decrets de les Corts de Cadis (1810-1812)", exp: "Mesures legislatives per desmantellar les estructures feudals de l'Antic Règim." }
   ],
   conecta: [
     { id: "c1", left: "Afrancesats", right: "Espanyols il·lustrats que recolzaven Josep I", exp: "Buscaven la modernització d'Espanya mitjançant les reformes napoleòniques." },
     { id: "c2", left: "Guerrilles", right: "Lluita de la població civil armada contra els francesos", exp: "Tàctica de petits atacs ràpids en terreny conegut." },
     { id: "c3", left: "La Pepa", right: "Constitució de Cadis de 1812", exp: "Primera constitució liberal espanyola." },
     { id: "c4", left: "Junta Suprema Central", right: "Govern patriota coordinat durant la guerra", exp: "Assumí el poder en absència del rei Ferran VII." }
   ],
   veritat: [
     { id: "v1_1", statement: "Napoleó va posar el seu germà Josep I com a rei d'Espanya el 1808.", isTrue: true, exp: "Exacte, després de les Abdicacions de Baiona." },
     { id: "v1_2", statement: "La Constitució de Cadis establia la llibertat total de religió.", isTrue: false, exp: "Fals! Declarava la religió catòlica com l'única oficial i permesa." },
     { id: "v1_3", statement: "La Batalla de Bailèn (1808) va ser una victòria francesa.", isTrue: false, exp: "Fals! Va ser la primera gran derrota napoleònica a Europa." },
     { id: "v1_4", statement: "El Tractat de Fontainebleau de 1807 va permetre l'entrada de l'exèrcit francès per envair Portugal.", isTrue: true, exp: "Veritat! Va ser signat per Godoy i Napoleó." },
     { id: "v1_5", statement: "Girona va patir tres setges devastadors durant la Guerra del Francès.", isTrue: true, exp: "Veritat! El setge de 1809 va comportar la mort de prop del 50% de la població civil." },
     { id: "v1_6", statement: "Els afrancesats eren absolutistes que s'oposaven a qualsevol reforma política.", isTrue: false, exp: "Fals! Eren il·lustrats que veien en Josep I la via per reformar Espanya." },
     { id: "v1_7", statement: "La Constitució de 1812 reconeixia la sobirania nacional i la divisió de poders.", isTrue: true, exp: "Veritat! Eren els eixos centrals de l'Estat liberal." },
     { id: "v1_8", statement: "El Tractat de Valençay de 1813 va posar fi a la guerra i va retornar la corona a Ferran VII.", isTrue: true, exp: "Veritat! Napoleó va reconèixer la derrota i va restituir el rei." }
   ],
   motPerdut: {
     title: "Text de les Corts de Cadis",
     text: "Les Corts generals i extraordinàries de la Nació espanyola decreten que la ___ resideix en la Nació i la religió oficial serà la ___.",
     blanks: [
       { id: "m1_1", answer: "sobirania", options: ["sobirania", "monarquia", "dictadura"] },
       { id: "m1_2", answer: "catòlica", options: ["catòlica", "protestant", "laica"] }
     ],
     exp: "La Constitució de 1812 proclamava la sobirania nacional i la confessionalitat catòlica de l'Estat."
   }
 },
 3: {
   id: 3,
   title: "Capítol 3: La construcció de l'Estat Liberal (1833-1874)",
   desc: "Regències, Regnat d'Isabel II, Desamortitzacions, Moderats vs Progressistes i Sexenni Democràtic",
   color: "bg-duoPurple",
   available: true,
   timeline: [
     { id: "t3_1", text: "Primera Guerra Carlina i Conveni de Bergara", year: "???", icon: "fa-shield-halved", exp: "Conflicte dinàstic i ideològic entre isabelins (liberals) i carlins; acaba amb el pacte entre Espartero i Maroto que manté els furs bascos." },
     { id: "t3_2", text: "Desamortització de Mendizábal i Constitució de 1837", year: "???", icon: "fa-coins", exp: "Expropiació de béns de l'Església per finançar la guerra i aprovació d'una Constitució de caràcter progressista." },
     { id: "t3_3", text: "Creació de la Guàrdia Civil i Dècada Moderada", year: "???", icon: "fa-user-shield", exp: "Fundació de la Guàrdia Civil pel General Narváez per mantenir l'ordre públic al camp i iniciar el domini moderat." },
     { id: "t3_4", text: "Inauguració del primer ferrocarril peninsular", year: "???", icon: "fa-train", exp: "Obertura de la línia Barcelona-Mataró promoguda per Miquel Biada." },
     { id: "t3_5", text: "La Vicalvarada i inici del Bienni Progressista", year: "???", icon: "fa-bolt", exp: "Pronunciament d'O'Donnell que porta Espartero al poder i obre una etapa de reformes profundes." },
     { id: "t3_6", text: "Llei de Ferrocarrils, Desamortització de Madoz i Vaga General", year: "???", icon: "fa-industry", exp: "Aprovació de la legislació econòmica clau i primera vaga general a Espanya (origina a Barcelona per les selfactines)." },
     { id: "t3_7", text: "La Gloriosa Revolució i exili d'Isabel II", year: "???", icon: "fa-flag", exp: "Pronunciament de Topete, Prim i Serrano, batalla d'Alcolea i destronament de la reina Isabel II." },
     { id: "t3_8", text: "Proclamació de la Primera República Espanyola", year: "???", icon: "fa-building-columns", exp: "Les Corts proclamen la República davant l'abdicació d'Amadeu de Savoia; patirà una forta inestabilitat i el cantonalisme." }
   ],
   kahoot: [
     {
       type: 'classic',
       question: "Quin militar progressista va ser regent d'Espanya (1840-1843) i va ordenar el bombardeig de Barcelona el 1842?",
       options: [
         { text: "Baldomero Espartero", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Ramón María Narváez", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Leopoldo O'Donnell", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Joan Prim", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Espartero va governar de forma autoritària i va bombardejar Barcelona el 1842 per sufocar una insurrecció contra la seva política lliurecanvista."
     },
     {
       type: 'slider',
       question: "En quin any es va inaugurar la primera línia de ferrocarril peninsular entre Barcelona i Mataró?",
       minYear: 1830, maxYear: 1870, targetYear: 1848,
       exp: "La línia Barcelona-Mataró va ser inaugurada el 1848, impulsada per Miquel Biada."
     },
     {
       type: 'multi',
       question: "Quines característiques definien el Partit Moderat durant el regnat d'Isabel II?",
       options: [
         { id: 'k3_1', text: "Sobirania compartida entre el Rei i les Corts", correct: true },
         { id: 'k3_2', text: "Sufragi universal masculí", correct: false },
         { id: 'k3_3', text: "Sufragi censatari molt restringit", correct: true },
         { id: 'k3_4', text: "Confessionalitat catòlica de l'Estat", correct: true }
       ],
       exp: "Els moderats defensaven la sobirania compartida, el sufragi censatari restringit i l'Estat confessional catòlic (Constitució de 1845)."
     },
     {
       type: 'classic',
       question: "Quin cos de seguretat va fundar el General Narváez el 1844 per mantenir l'ordre públic al camp?",
       options: [
         { text: "Guàrdia Civil", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Milícia Nacional", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Mossos d'Esquadra", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Sometent", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La Guàrdia Civil va ser creada el 1844 sota el govern moderat de Narváez per garantir la protecció de la propietat privada i l'ordre rural."
     },
     {
       type: 'slider',
       question: "En quin any va tenir lloc la primera Vaga General a Espanya, originada a Barcelona per l'ús de les selfactines?",
       minYear: 1840, maxYear: 1870, targetYear: 1855,
       exp: "L'any 1855 es va produir la primera vaga general a Espanya com a reacció de la classe obrera a la introducció de noves filadores automàtiques."
     },
     {
       type: 'classic',
       question: "Quin ministre progressista va impulsar la llei de desamortització general de béns comunals i municipals el 1855?",
       options: [
         { text: "Pascual Madoz", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Juan de Dios Mendizábal", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Laureà Figuerola", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Práxedes Mateo Sagasta", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Pascual Madoz va aprovar el 1855 la desamortització civil que va privatitzar béns municipals i comunals per finançar el ferrocarril."
     },
     {
       type: 'multi',
       question: "Quins grups polítics d'oposició van signar el Pacte d'Ostende el 1866 per destronar Isabel II?",
       options: [
         { id: 'k3_5', text: "Progressistes", correct: true },
         { id: 'k3_6', text: "Demòcrates", correct: true },
         { id: 'k3_7', text: "Carlins", correct: false },
         { id: 'k3_8', text: "Partit Moderat", correct: false }
       ],
       exp: "El Pacte d'Ostende (1866) va ser una aliança entre progressistes i demòcrates (a la qual s'afegiria la Unió Liberal) per posar fi a la monarquia isabelina."
     },
     {
       type: 'slider',
       question: "En quin any es va promulgar la Constitució democràtica del Sexenni que reconeixia el sufragi universal masculí?",
       minYear: 1860, maxYear: 1880, targetYear: 1869,
       exp: "La Constitució de 1869 va establir per primer cop a Espanya el sufragi universal masculí per a majors de 25 anys i una àmplia declaració de drets."
     },
     {
       type: 'classic',
       question: "Quin príncep italià va regnar com a monarca constitucional a Espanya durant el Sexenni Democràtic (1870-1873)?",
       options: [
         { text: "Amadeu de Savoia", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Lluís Felip d'Orleans", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Leopold de Hohenzollern", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Víctor Manuel II", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Amadeu de Savoia, fill del rei unificador d'Itàlia Víctor Manuel II, va ser triat per les Corts com a rei constitucional el 1870."
     },
     {
       type: 'classic',
       question: "Com es va anomenar el moviment insurreccional republicà radical de 1873 que proclamava cantons independents?",
       options: [
         { text: "Cantonalisme", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Carlisme", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Ludisme", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Bullangues", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El cantonalisme va ser una revolta dels republicans federals intransigents per construir l'estat federal des de baix."
     },
     {
       type: 'slider',
       question: "En quin any el pronunciament del general Martínez Campos a Sagunt va posar fi a la República i va restaurar els Borbons?",
       minYear: 1865, maxYear: 1880, targetYear: 1874,
       exp: "El desembre de 1874 el cop de Martínez Campos va proclamar Alfons XII rei d'Espanya."
     },
     {
       type: 'multi',
       question: "Quins conflictes armats simultanis van patir els governs durant el Sexenni Democràtic (1868-1874)?",
       options: [
         { id: 'k3_9', text: "Primera Guerra de Cuba (Guerra dels Deu Anys)", correct: true },
         { id: 'k3_10', text: "Tercera Guerra Carlina", correct: true },
         { id: 'k3_11', text: "Insurrecció Cantonalista", correct: true },
         { id: "k3_12", text: "Guerra Gran", correct: false }
       ],
       exp: "El Sexenni va estar marcat per la inestabilitat provocada per la guerra a Cuba, la revolta carlina i el cantonalisme."
     }
   ],
   xafarderia: {
     id: "isabel2",
     title: "Els Generals de la Cort d'Isabel II",
     desc: "Relaciona els espadons i polítics principals del regnat d'Isabel II i el Sexenni Democràtic.",
     center: "Isabel II", centerRole: "Reina dels Espanyols (1833-1868)", icon: "fa-gem", color: "bg-duoPurple",
     slots: [
       { id: "s1", label: "GENERAL PROGRESSISTA", relation: "Regent d'Espanya i impulsor del lliurecanvisme", correct: "Baldomero Espartero", icon: "fa-award" },
       { id: "s2", label: "GENERAL MODERAT", relation: "Home fort de la Dècada Moderada i creador de la Guàrdia Civil", correct: "Ramón Mª Narváez", icon: "fa-shield" },
       { id: "s3", label: "LÍDER CENTRISTA", relation: "Fundador de la Unión Liberal i cap de la Vicalvarada", correct: "Leopoldo O'Donnell", icon: "fa-bolt" },
       { id: "s4", label: "GENERAL REVOLUCIONARI", relation: "Líder de 'La Gloriosa' que va buscar un nou rei constitucional", correct: "Joan Prim", icon: "fa-flag" }
     ],
     chars: [
       { name: "Baldomero Espartero", role: "" },
       { name: "Ramón Mª Narváez", role: "" },
       { name: "Leopoldo O'Donnell", role: "" },
       { name: "Joan Prim", role: "" }
     ]
   },
   boe: [
     { id: "b3_1", text: "«La potestat de fer les lleis resideix en les Corts reunides amb el Rei. La sobirania és compartida i la religió catòlica és l'oficial de l'Estat.»", type: "moderat", sub: "Constitució de 1845", exp: "El liberalisme moderat imposa la sobirania compartida entre la Corona i les Corts." },
     { id: "b3_2", text: "«S'estableix el sufragi universal masculí per a tots els ciutadans majors de 25 anys i la llibertat de culte i de premsa.»", type: "progressista", sub: "Constitució democràtica de 1869", exp: "Text fonamental del Sexenni Democràtic que reconeix una ampli ventall de llibertats individuals." },
     { id: "b3_3", text: "«Sa Majestat la Reina Regent convoca la reunió d'Estaments del Regne mitjançant aquesta Carta Atorgada.»", type: "moderat", sub: "Estatut Reial de 1834", exp: "Text de transició moderada concedit per Maria Cristina sense reconèixer la sobirania nacional." },
     { id: "b3_4", text: "«Es declaren en estat de venda tots els béns comunals dels ajuntaments i del clergat per finançar el ferrocarril.»", type: "progressista", sub: "Llei de Desamortització de Madoz (1855)", exp: "Privatització de terres comunals municipals durant el Bienni Progressista." },
     { id: "b3_5", text: "«¡Viva España con honra y sin Borbones! Abajo la tiranía i viva la libertad.»", type: "progressista", sub: "Proclama de la Revolució de 1868 (La Gloriosa)", exp: "Manifest insurreccional signat per Topete, Prim i Serrano que va forçar l'exili d'Isabel II." }
   ],
   conecta: [
     { id: "c3_1", left: "Desamortització de Madoz (1855)", right: "Expropiació i subhasta pública de béns comunals i municipals", exp: "Va buscar recursos per a la Hisenda i finançar la xarxa ferroviària." },
     { id: "c3_2", left: "Abrazo de Vergara (1839)", right: "Pau entre Espartero i Maroto que posa fi a la 1a Guerra Carlina", exp: "Va incloure el compromís de mantenir els furs bascos." },
     { id: "c3_3", left: "Selfactines", right: "Novetes màquines filadores que van originar la Vaga General de 1855", exp: "La protesta obrera a Barcelona va destruir aquestes màquines per por a l'atur." },
     { id: "c3_4", left: "Cantonalisme", right: "Moviment insurreccional de 1873 per implantar la república federal des de baix", exp: "Proclamava cantons independents a ciutats com Cartagena o Màlaga." }
   ],
   veritat: [
     { id: "v3_1", statement: "La Constitució de 1869 va introduir per primer cop a Espanya el sufragi universal masculí.", isTrue: true, exp: "Veritat! Reconeixia el dret a vot a tots els homes majors de 25 anys." },
     { id: "v3_2", statement: "El Conveni de Bergara (1839) va comportar la pèrdua immediata de tots els furs bascos.", isTrue: false, exp: "Fals! El pacte establia la recomanació de mantenir els furs bascos." },
     { id: "v3_3", statement: "La primera línia de ferrocarril a la península va ser la de Madrid-Aranjuez el 1848.", isTrue: false, exp: "Fals! La primera va ser Barcelona-Mataró (1848); Madrid-Aranjuez va ser el 1851." },
     { id: "v3_4", statement: "Durant la Dècada Moderada (1844-1854) es va crear la Guàrdia Civil i es va signar el Concordat de 1851.", isTrue: true, exp: "Veritat! Totes dues van ser mesures clau de l'etapa moderada de Narváez." },
     { id: "v3_5", statement: "Espartero era un general moderat que va reprimir la Vicalvarada de 1854.", isTrue: false, exp: "Fals! Espartero era el líder del Partit Progressista i va assumir el govern del Bienni Progressista." },
     { id: "v3_6", statement: "El Pacte d'Ostende de 1866 tenia com a objectiu destronar Isabel II i democratitzar el país.", isTrue: true, exp: "Veritat! Signat per progressistes i demòcrates a Bèlgica." },
     { id: "v3_7", statement: "Amadeu de Savoia va comptar amb el suport unànime de tots els partits polítics espanyols.", isTrue: false, exp: "Fals! S'hi van oposar carlins, republicans, moderats alfonsins i l'Església." },
     { id: "v3_8", statement: "La Primera República Espanyola (1873-1874) va tenir 4 presidents diferents en menys d'un any.", isTrue: true, exp: "Veritat! Figueras, Pi i Margall, Salmerón i Castelar van succeir-se ràpidament." }
   ],
   motPerdut: {
     title: "La Desamortització i el Ferrocarril",
     text: "Amb la Llei de Ferrocarrils de 1855 i la desamortització de ___, els liberals buscaven recaptar fons per a la Hisenda i fomentar el desenvolupament de la xarxa ___.",
     blanks: [
       { id: "m3_1", answer: "Madoz", options: ["Madoz", "Mendizábal", "Narváez"] },
       { id: "m3_2", answer: "ferroviària", options: ["ferroviària", "agrària", "colonial"] }
     ],
     exp: "La desamortització civil de Madoz (1855) va privatitzar terrenys comunals per finançar la construcció del ferrocarril a Espanya."
   }
 },
 4: {
   id: 4,
   title: "Capítol 4: El sistema polític de la Restauració Borbònica (1875-1898)",
   desc: "Sistema Canovista, Constitució de 1876, Bipartidisme, Turnisme, Caciquisme i Forces d'Oposició",
   color: "bg-amber-600",
   available: true,
   timeline: [
     { id: "t4_1", text: "Manifest de Sandhurst i cop de Martínez Campos", year: "???", icon: "fa-scroll", exp: "Alfons XII promet una monarquia constitucional i d'ordre; el pronunciament de Sagunt restaura la dinastia borbònica." },
     { id: "t4_2", text: "Constitució de 1876 i fi de la 3a Guerra Carlina", year: "???", icon: "fa-building-columns", exp: "Text doctrinari de Cánovas amb sobirania compartida; paral·lelament es derrota militarment el carlisme." },
     { id: "t4_3", text: "Llei Electoral censatària i Concerts Econòmics bascos", year: "???", icon: "fa-file-signature", exp: "Aprovació del sufragi restrictiu i concessió d'autonomia fiscal al País Basc després de l'abolició foral." },
     { id: "t4_4", text: "Fundació del PSOE per Pablo Iglesias", year: "???", icon: "fa-users", exp: "Naixement del Partit Socialista Obrer Espanyol a Madrid com a organització de classe." },
     { id: "t4_5", text: "Mort d'Alfons XII i Pacte del Pardo", year: "???", icon: "fa-crown", exp: "Acord entre Cánovas i Sagasta per consolidar el torn pacífic i protegir la regència de Maria Cristina." },
     { id: "t4_6", text: "Llei d'Associacions i legalització de la UGT", year: "???", icon: "fa-handshake", exp: "Permet la legalització dels sindicats i partits obrers; escissió integrista del carlisme (Partido Católico Nacional)." },
     { id: "t4_7", text: "Aprovació del Sufragi Universal Masculí", year: "???", icon: "fa-check-to-slot", exp: "El govern liberal de Sagasta aprova el dret a vot masculí, tot i que el caciquisme en neutralitza l'eficàcia." },
     { id: "t4_8", text: "Fundació de la Unió Republicana", year: "???", icon: "fa-landmark", exp: "Coalició de les forces republicanes encapçalada per Nicolás Salmerón que aconsegueix representació parlamentària." }
   ],
   kahoot: [
     {
       type: 'classic',
       question: "Qui va ser el principal dissenyador i arquitecte del sistema polític de la Restauració Borbònica?",
       options: [
         { text: "Antonio Cánovas del Castillo", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Práxedes Mateo Sagasta", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Emilio Castelar", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Manuel Ruiz Zorrilla", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Cánovas del Castillo va dissenyar la Constitució de 1876 i el sistema de bipartidisme basat en el model britànic."
     },
     {
       type: 'slider',
       question: "En quin any es va promulgar la Constitució doctrinària que va establir la sobirania compartida entre el Rei i les Corts?",
       minYear: 1865, maxYear: 1890, targetYear: 1876,
       exp: "La Constitució de 1876 va establir les bases legals del règim canovista, mantenint-se en vigor fins al 1923."
     },
     {
       type: 'multi',
       question: "Quines eren característiques doctrinals de la Constitució de 1876?",
       options: [
         { id: 'k4_1', text: "Sobirania compartida entre el Rei i les Corts", correct: true },
         { id: 'k4_2', text: "Confessionalitat catòlica de l'Estat amb tolerància privada", correct: true },
         { id: 'k4_3', text: "Corts bicamerals (Congrés i Senat)", correct: true },
         { id: 'k4_4', text: "Sufragi universal femení", correct: false }
       ],
       exp: "La Constitució de 1876 negava la sobirania nacional pura, atorgava ampli poder al Rei i establia un Estat confessional catòlic."
     },
     {
       type: 'classic',
       question: "Com s'anomenava el procés mitjançant el qual el Ministeri de Governació assignava prèviament les llistes de candidats que havien de guanyar les eleccions?",
       options: [
         { text: "Encasellat", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Caciquisme", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Tupinada / Pucherazo", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Civilisme", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "L'encasellat consistia a 'encaixar' els candidats afins al govern que havia de guanyar les eleccions des de Madrid."
     },
     {
       type: 'slider',
       question: "En quin any van acordar Cánovas i Sagasta el Pacte del Pardo per protegir la regència de Maria Cristina d'Habsburg?",
       minYear: 1875, maxYear: 1895, targetYear: 1885,
       exp: "A la mort d'Alfons XII el 1885, el Pacte del Pardo va garantir la continuïtat del règim i el traspàs pacífic del poder al Partit Liberal."
     },
     {
       type: 'classic',
       question: "Quin líder del Partit Liberal-Fusionista va aprovar el restabliment del Sufragi Universal masculí l'any 1890?",
       options: [
         { text: "Práxedes Mateo Sagasta", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Antonio Cánovas del Castillo", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Francisco Silvela", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Emilio Castelar", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Sagasta va introduir el sufragi universal masculí el 1890, tot i que el caciquisme en va limitar la capacitat de canvi real."
     },
     {
       type: 'multi',
       question: "Quines pràctiques eren habituals en la tupinada o 'pucherazo' per adulterar els resultats electorals?",
       options: [
         { id: 'k4_5', text: "Falsificació del cens incloent electors difunts", correct: true },
         { id: 'k4_6', text: "Coacció, amenaces i compra de vots als districtes rurals", correct: true },
         { id: 'k4_7', text: "Manipulació i canvi d'urnes o actes electorals", correct: true },
         { id: 'k4_8', text: "Control per observadors internacionals", correct: false }
       ],
       exp: "La tupinada o pucherazo abastava les trampes utilitzades pels cacics i governadors civils per assegurar l'elecció del candidat establert."
     },
     {
       type: 'classic',
       question: "Quina organització política socialista va ser fundada a Madrid l'any 1879 per Pablo Iglesias?",
       options: [
         { text: "PSOE (Partit Socialista Obrer Espanyol)", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "UGT (Unió General de Treballadors)", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "FTRE (Federació de Treballadors de la Regió Espanyola)", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Partit Republicà Federal", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El PSOE es va fundar clandestinament el 1879 com a partit d'orientació marxista en defensa de la classe treballadora."
     },
     {
       type: 'slider',
       question: "En quin any es va aprovar la Llei d'Associacions que va permetre la legalització dels sindicats i partits obrers?",
       minYear: 1880, maxYear: 1895, targetYear: 1887,
       exp: "La Llei d'Associacions de 1887 aprovada pels liberals va permetre l'activitat legal d'organitzacions com la UGT (1888)."
     },
     {
       type: 'classic',
       question: "Com es coneixia el mecanisme polític d'alternança pacífica en el govern entre el Partit Conservador i el Partit Liberal?",
       options: [
         { text: "Torn pacífic", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Pacte Federal", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Bipartidisme obert", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Regeneració parlamentària", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El torn pacífic evitava la necessitat de pronunciaments militars fent alternar conservadors i liberals en el poder."
     },
     {
       type: 'multi',
       question: "Quines forces polítiques es trobaven marginades o excloses del sistema dinàstic de la Restauració?",
       options: [
         { id: 'k4_9', text: "Republicans (federals, unitaris, radicals)", correct: true },
         { id: 'k4_10', text: "Carlins i integristes", correct: true },
         { id: 'k4_11', text: "Socialistes i anarquistes", correct: true },
         { id: 'k4_12', text: "Partido Liberal-Conservador", correct: false }
       ],
       exp: "Tots els grups fora dels dos partits dinàstics (conservadors i liberals) quedaven marginats del poder."
     },
     {
       type: 'classic',
       question: "Quin dirigent del Partit Republicà Possibilista va acceptar participar en les institucions del règim de la Restauració?",
       options: [
         { text: "Emilio Castelar", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Francesc Pi i Margall", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Nicolás Salmerón", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Manuel Ruiz Zorrilla", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Emilio Castelar va liderar els possibilistes, defensant l'entrada a les institucions de la monarquia borbònica."
     }
   ],
   xafarderia: {
     id: "restauracio",
     title: "L'Oligarquia i el Turnisme de la Restauració",
     desc: "Organitza els actors del sistema polític dissenyat per Cánovas del Castillo i el poder local.",
     center: "Alfons XII", centerRole: "Rei 'El Pacificador' (1875-1885)", icon: "fa-crown", color: "bg-amber-600 text-white",
     slots: [
       { id: "s1", label: "LÍDER CONSERVADOR", relation: "Arquitecte del sistema, el civilisme i la Constitució de 1876", correct: "Cánovas del Castillo", icon: "fa-shield" },
       { id: "s2", label: "LÍDER LIBERAL", relation: "Pacta el torn pacífic i aprova el Sufragi Universal el 1890", correct: "Mateo Sagasta", icon: "fa-handshake" },
       { id: "s3", label: "REINA REGENT", relation: "Assumeix la regència a la mort del rei (1885-1902)", correct: "Maria Cristina d'Habsburg", icon: "fa-gem" },
       { id: "s4", label: "PODER LOCAL RURAL", relation: "Controla i coacciona el vot als districtes agraris", correct: "El Cacique", icon: "fa-user-tie" }
     ],
     chars: [
       { name: "Cánovas del Castillo", role: "" },
       { name: "Mateo Sagasta", role: "" },
       { name: "Maria Cristina d'Habsburg", role: "" },
       { name: "El Cacique", role: "" }
     ]
   },
   boe: [
     { id: "b4_1", text: "«En virtut de l'espontània i solemne abdicació de la meva augusta mare... jo sóc l'únic representant del dret monàrquic a Espanya. Només el restabliment de la monarquia constitucional pot posar fi a l'opressió i incertesa.»", type: "moderat", sub: "Manifest de Sandhurst (Alfons de Borbó, 1874)", exp: "Manifest on Alfons XII es presenta com un monarca liberal, constitucional i d'ordre." },
     { id: "b4_2", text: "«La potestat de fer les lleis resideix en les Corts amb el Rei. Les Corts es componen de dos Cossos Colegisladors: el Senat i el Congrés dels Diputats. La religió Catòlica és la de l'Estat.»", type: "moderat", sub: "Constitució de 1876", exp: "Text fonamental del liberalisme doctrinari basat en la sobirania compartida." },
     { id: "b4_3", text: "«Vengo en admitir la dimisión de D. Antonio Cánovas del Castillo... y vengo en nombrar Presidente de mi Consejo de Ministros a D. Práxedes Mateo Sagasta.»", type: "moderat", sub: "Gaceta de Madrid - Pacte del Pardo (1885)", exp: "Decret oficial que exemplifica el funcionament del torn pacífic entre conservadors i liberals." },
     { id: "b4_4", text: "«Entre nosaltres regna la farsa en tota la seva nuesa... Només hi ha un sol elector: el ministre de Governació. Ell prepara, executa i consuma les eleccions... per mitjà de la resurrecció dels morts.»", type: "progressista", sub: "La Campana de Gràcia (Crítica al frau electoral)", exp: "Denúncia de les pràctiques d'adulteració electoral, l'encasellat i el pucherazo." },
     { id: "b4_5", text: "«Defensa del catolicisme, del furisme i de l'autoritat del pretendent carlí, acceptant el nou ordre social però oposant-se a la democràcia liberal.»", type: "absolutisme", sub: "Acta de Loredan - Reorganització carlina (1886)", exp: "Programa redactat per Vázquez de Mella per adaptar el carlisme com a partit d'oposició." }
   ],
   conecta: [
     { id: "c4_1", left: "Encasellat", right: "Assignació prèvia dels candidats a diputat des del Ministeri de Governació", exp: "Llistes de candidats afins al govern confeccionades abans de la votació." },
     { id: "c4_2", left: "Tupinada / Pucherazo", right: "Conjunt de trampes electorals per adulterar el resultat a les urnes", exp: "Incloïa la manipulació d'urnes, la coacció i l'ús de vots de persones mortes." },
     { id: "c4_3", left: "Concerts Econòmics (1878)", right: "Autonomia fiscal atorgada a les províncies basques després de l'abolició foral", exp: "Sistema de pagament anual fix a l'administració central mantingut després de 1876." },
     { id: "c4_4", left: "Pacte del Pardo (1885)", right: "Acord d'alternança pactada entre Cánovas i Sagasta a la mort d'Alfons XII", exp: "Va protegir la regència de Maria Cristina i la continuïtat del règim." }
   ],
   veritat: [
     { id: "v4_1", statement: "La Constitució de 1876 establia la sobirania nacional absoluta i la separació estricta entre Església i Estat.", isTrue: false, exp: "Fals! Establia la sobirania compartida (Rei/Corts) i la confessionalitat catòlica de l'Estat." },
     { id: "v4_2", statement: "En el sistema del turnisme, el rei cridava l'oposició a formar govern i posteriorment es convocaven eleccions per assegurar-ne la majoria.", isTrue: true, exp: "Veritat! El govern fabricava la seva pròpia majoria parlamentària mitjançant l'encasellat i el frau electoral." },
     { id: "v4_3", statement: "El sufragi universal masculí es va restablir l'any 1890 sota el govern liberal de Sagasta.", isTrue: true, exp: "Veritat! Aprovat el 1890, tot i que el caciquisme en limità l'eficàcia democratitzadora." },
     { id: "v4_4", statement: "Després de la derrota de 1876, el carlisme va desaparèixer completament de la vida política espanyola.", isTrue: false, exp: "Fals! Es va reorganitzar com a partit d'oposició (Partit Tradicionalista) i va patir escissions com la del Partido Católico Nacional de Nocedal." },
     { id: "v4_5", statement: "El Partit Socialista Obrer Espanyol (PSOE) va ser fundat per Pablo Iglesias l'any 1879 a Madrid.", isTrue: true, exp: "Veritat! Fundat el 1879 com a partit de classe d'orientació marxista." },
     { id: "v4_6", statement: "El caciquisme exercia la seva principal influència en els grans nuclis urbans industrialitzats.", isTrue: false, exp: "Fals! S'exercia principalment en els districtes rurals i agraris, molt més fàcils de manipular." },
     { id: "v4_7", statement: "La Llei d'Associacions de 1887 va permetre la legalització de sindicats i organitzacions obreres com la UGT.", isTrue: true, exp: "Veritat! Va permetre el desenvolupament legal del moviment obrer." },
     { id: "v4_8", statement: "Cánovas del Castillo buscava evitar l'intervencionisme militar (pronunciaments) establint la supremacia del poder civil.", isTrue: true, exp: "Veritat! El civilisme era un dels pilars fonamentals del disseny canovista." }
   ],
   motPerdut: {
     title: "El Bipartidisme i l'Alternança Pacífica",
     text: "El sistema canovista es basava en el torn pacífic entre el Partit Conservador i el Partit ___, garantit mitjançant l'___ des del Ministeri de Governació.",
     blanks: [
       { id: "m4_1", answer: "Liberal", options: ["Liberal", "Carlista", "Republicà"] },
       { id: "m4_2", answer: "encasellat", options: ["encasellat", "sufragi lliure", "pronunciament"] }
     ],
     exp: "L'encasellat i el pucherazo o tupinada garantien l'alternança establerta entre els dos partits dinàstics."
   }
 },
 5: {
   id: 5,
   title: "Capítol 5: La Guerra d'Ultramar (1868-1898)",
   desc: "Insurreccions a Cuba i Filipines, la resposta espanyola, les quintes, la intervenció dels EUA i el conflicte bélic",
   color: "bg-blue-800",
   available: true,
   timeline: [
     { id: "t5_1", text: "Guerra dels Deu Anys i Pau de Zanjón", year: "???", icon: "fa-shield-halved", exp: "Primer gran conflicte independentista a Cuba; es tanca amb la promesa no complerta d'autonomia i amnistia." },
     { id: "t5_2", text: "La Guerra Chiquita", year: "???", icon: "fa-fire", exp: "Nou intent d'insurrecció cubana frustrat ràpidament per la manca d'armament i suport." },
     { id: "t5_3", text: "Abolició definitiva de l'esclavitud a Cuba", year: "???", icon: "fa-handshake-angle", exp: "El govern liberal de Sagasta decreta la fi de l'esclavitud a l'illa, mesura retardada per la pressió dels latifundistes." },
     { id: "t5_4", text: "Aranzel Cánovas i creixement de la tensió amb els EUA", year: "???", icon: "fa-coins", exp: "L'increment de tarifes aranzelàries als productes no peninsulars perjudica el comerç entre Cuba i els EUA." },
     { id: "t5_5", text: "Fundació de la Liga Filipina i del Partido Revolucionario Cubano", year: "???", icon: "fa-users", exp: "José Rizal organitza el moviment reformista filipí i José Martí encapçala l'independentisme cubà." },
     { id: "t5_6", text: "Inici del 'Grito de Baire' i aixecament del Katipunan", year: "???", icon: "fa-burst", exp: "Comença la darrera Guerra d'Independència a Cuba i la rebel·lió a Filipines; execució de José Rizal el 1896." },
     { id: "t5_7", text: "Politica de 'Reconcentració' de Weyler i Autonomia de 1897", year: "???", icon: "fa-tent-arrow-down-to-line", exp: "Dura repressió de Weyler aïllant camperols; el 1897 el general Blanco decreta tardanament l'autonomia de Cuba." },
     { id: "t5_8", text: "Explosió de l'USS Maine i derrotes de Cavite i Santiago", year: "???", icon: "fa-ship", exp: "L'explosió del cuirassat americà a l'Havana actua de pretext per a la intervenció dels EUA i la desfeta militar espanyola." }
   ],
   kahoot: [
     {
       type: 'classic',
       question: "Quin tractat signat el 1878 va posar fi a la Guerra dels Deu Anys a Cuba prometent amnistia, representació a les Corts i reformes polítiques?",
       options: [
         { text: "Pau de Zanjón", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Tractat de París", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Conveni de Bergara", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Pau de Basilea", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La Pau de Zanjón (1878) va incloure la promesa d'autonomia i la fi de l'esclavitud, tot i que l'incompliment d'aquestes reformes va mantenir el descontentament."
     },
     {
       type: 'slider',
       question: "En quin any va fundar José Martí el 'Partido Revolucionario Cubano' per organitzar la lluita per la independència?",
       minYear: 1885, maxYear: 1898, targetYear: 1893,
       exp: "José Martí va fundar el Partido Revolucionario Cubano el 1893 per unificar els diferents cabdills i aconseguir el reconeixement exterior."
     },
     {
       type: 'multi',
       question: "Quines eren les principals reivindicacions del 'Partido Autonomista' crioll a Cuba després de 1878?",
       options: [
         { id: 'k5_1', text: "Autonomia política i administrativa per a l'illa", correct: true },
         { id: 'k5_2', text: "Llibertat de comerç i reformes econòmiques", correct: true },
         { id: 'k5_3', text: "Representació parlamentària a les Corts espanyoles", correct: true },
         { id: 'k5_4', text: "Manteniment estricte de l'esclavitud i del proteccionisme", correct: false }
       ],
       exp: "El Partido Autonomista (format per criolls) demanava autonomia i llibertat comercial, enfront de la Unión Constitucional (peninsulars latifundistes)."
     },
     {
       type: 'classic',
       question: "Quina mesura econòmica aprovada pel govern espanyol el 1891 va agreujar el conflicte en perjudicar les exportacions de sucre cubà als EUA?",
       options: [
         { text: "Aranzel Cánovas (pujada de tarifes aranzelàries)", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Llei de Desamortització de Madoz", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Supressió del Concordat", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Impost del Tancament de Caixes", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "L'aranzel de 1891 impedia la lliure entrada de productes nord-americans a Cuba, provocation la protesta del president McKinley i l'amenaça de tancar el mercat al sucre cubà."
     },
     {
       type: 'slider',
       question: "En quin any va tenir lloc el 'Grito de Baire', l'aixecament generalitzat que va donar inici a la darrera Guerra d'Independència cubana?",
       minYear: 1888, maxYear: 1898, targetYear: 1895,
       exp: "El 'Grito de Baire' (febrer de 1895) va iniciar la insurrecció armada organitzada per José Martí."
     },
     {
       type: 'classic',
       question: "Quin general espanyol va aplicar a Cuba la polèmica tàctica de la 'reconcentració' de camperols, provocant una altíssima mortalitat civil?",
       options: [
         { text: "Valeriano Weyler", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Arsenio Martínez Campos", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Ramón Blanco", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Camilo Polavieja", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El general Weyler va obligar la població rural a recloure's en poblacions tancades per aïllar els rebels, causant fam i epidèmies."
     },
     {
       type: 'multi',
       question: "Quines causes explicaven l'altíssima mortalitat entre els soldats espanyols enviats a combatre a la Guerra d'Ultramar?",
       options: [
         { id: 'k5_5', text: "Impacte de malalties tropicals com la febre groga i la malària", correct: true },
         { id: 'k5_6', text: "Mal aprovisionament, galetes fets a malbé i manca de pertrets", correct: true },
         { id: 'k5_7', text: "Llevat de nois joves sense entrenament ni preparació militar", correct: true },
         { id: 'k5_8', text: "Ús massiu d'aviació de combat per part dels insurgents", correct: false }
       ],
       exp: "La majoria de les baixes espanyoles no van ser per combat directe, sinó per les penoses condicions d'higiene, alimentació i les malalties tropicals."
     },
     {
       type: 'classic',
       question: "Com es podia evitar el servei militar obligatori (les quintes) en l'exèrcit espanyol a finals del segle XIX?",
       options: [
         { text: "Pagant la redempció en metàl·lic (1.500 pessetes)", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Demostrant coneixements d'anglès", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Inscrivint-se al Partit Conservador", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Acreditant la condició de propietari d'indianes", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La redempció en metàl·lic (1.500 pessetes) permetia a les famílies riques lliurar els seus fills de la guerra, provocant la indignació de les classes populars."
     },
     {
       type: 'slider',
       question: "En quin any es va produir la insurrecció a les Filipines encapçalada per l'organització radical Katipunan i l'execució de José Rizal?",
       minYear: 1890, maxYear: 1900, targetYear: 1896,
       exp: "El 1896 la rebel·lió es va estendre per la província de Manila i el govern espanyol va condemnar a mort el reformista José Rizal."
     },
     {
       type: 'classic',
       question: "Quin esdeveniment febrer de 1898 al port de l'Havana va servir de pretext directe als EUA per declarar la guerra a Espanya?",
       options: [
         { text: "Explosió del cuirassat USS Maine", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Hundiment del creuer Vizcaya", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Batalla naval de Cavite", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Aixecament del Katipunan", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "L'explosió de l'USS Maine (260 morts) va ser utilitzada per la premsa nord-americana ('periodisme groc') per culpar Espanya i exigir la intervenció."
     },
     {
       type: 'multi',
       question: "Quina va ser l'actitud dels diferents sectors socials i polítics a Catalunya davant la Guerra de Cuba?",
       options: [
         { id: 'k5_9', text: "El Foment del Treball i les elits econòmiques van defensar l'espanyolitat per protegir el mercat colonial", correct: true },
         { id: 'k5_10', text: "Les classes populars es van oposar a la guerra pel xoc social del sistema de quintes", correct: true },
         { id: 'k5_11', text: "Republicans federals (Pi i Margall) i socialistes (Pablo Iglesias) es van oposar al conflicte", correct: true },
         { id: 'k5_12', text: "Tots els partits catalans van donar suport incondicional a la reconcentració de Weyler", correct: false }
       ],
       exp: "Mentre les elits burgeses defensaven els seus interessos comercials, les classes populars i l'esquerra denunciaven el sacrifici injust dels soldats."
     },
     {
       type: 'classic',
       question: "Quines dues grans derrotes navals d'Espanya el 1898 van decidir el resultat de la Guerra Hispano-Nord-americana?",
       options: [
         { text: "Cavite (Filipines) i Santiago de Cuba", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Trafalgar i Bailèn", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Alcolea i Sagunt", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Luchana i Manila", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La destrucció de l'esquadra espanyola a Cavite (maig 1898) i a Santiago de Cuba (juliol 1898) va obligar Espanya a demanar l'armistici."
     }
   ],
   xafarderia: {
     id: "ultramar",
     title: "Els Protagonistes de la Guerra d'Ultramar",
     desc: "Identifica els líders militars, polítics i independentistes del conflicte a Cuba, Filipines i els EUA.",
     center: "José Martí", centerRole: "Líder de la Independència Cubana (1853-1895)", icon: "fa-flag", color: "bg-red-700 text-white",
     slots: [
       { id: "s1", label: "GENERAL DE LA RECONCENTRACIÓ", relation: "Aplica la tàctica de recloure camperols en poblacions aïllades", correct: "Valeriano Weyler", icon: "fa-skull" },
       { id: "s2", label: "GENERAL DE L'AUTONOMIA", relation: "Decreta el 1897 el sufragi universal i l'autogovern cubà", correct: "Ramón Blanco", icon: "fa-scroll" },
       { id: "s3", label: "REFORMISTA FILIPÍ", relation: "Fundador de la Liga Filipina executat per les autoritats el 1896", correct: "José Rizal", icon: "fa-book" },
       { id: "s4", label: "PRESIDENT NORD-AMERICÀ", relation: "Envia l'ultimàtum i aprova la intervenció militar dels EUA", correct: "William McKinley", icon: "fa-building-flag" }
     ],
     chars: [
       { name: "Valeriano Weyler", role: "" },
       { name: "Ramón Blanco", role: "" },
       { name: "José Rizal", role: "" },
       { name: "William McKinley", role: "" }
     ]
   },
   boe: [
     { id: "b5_1", text: "«Queda concedida una àmplia amnistia als insurgents, l'abolició progressiva de l'esclavitud i la promès d'atorgar a Cuba la mateixa representació a les Corts i autonomia que a Puerto Rico.»", type: "moderat", sub: "Pau de Zanjón (1878)", exp: "Acord d'armistici negociat pel general Martínez Campos per posar fi a la Guerra dels Deu Anys." },
     { id: "b5_2", text: "«Tots els habitants del camp hauran de reconcentrar-se en els pobles ocupats per les tropes en el terme de vuit dies. Passat el termini, tot individu que es trobi al camp serà considerat rebel.»", type: "absolutisme", sub: "Bando de Reconcentració del General Weyler (1896)", exp: "Mesura de guerra dràstica per tallar els subministraments i el suport rural als mambisos independentistes." },
     { id: "b5_3", text: "«Da tristeza comprobar en qué estado llegan las expediciones españolas. Son chavales de quince y dieciséis años que nunca han empuñado un fusil... El reclutamiento es forzoso, no han podido pagar las mil quinientas pesetas de la redención.»", type: "progressista", sub: "Manuel Leguineche / Testimoni de les Quintes", exp: "Denúncia de la desigualtat social del sistema de lleves que enviava només els joves de les classes populars a la guerra." },
     { id: "b5_4", text: "«El mal estado de la tropa se debe en parte a la dieta: galletas mohosas, cuerpos podridos... El insecto claviger, portador de la malaria, mortificaba a los soldados en la manigua. Santiago Ramón y Cajal levantaba acta de los peligros que acechaban.»", type: "progressista", sub: "Santiago Ramón y Cajal (Doctor Militar a Cuba)", exp: "Relat d'un metge militar sobre el deliri, la malària i les condicions insalubres que van delmar l'exèrcit espanyol." },
     { id: "b5_5", text: "«Se decreta l'Autonomia de la Illa de Cuba: s'estableix la igualtat de drets polítics entre insulars i peninsulars, l'autonomia aranzelària i el sufragi universal masculí.»", type: "progressista", sub: "Reial Decret d'Autonomia (General Ramón Blanco, 1897)", exp: "Intents desesperats de reforma del govern liberal de Sagasta per frenar la intervenció imminent dels EUA." }
   ],
   conecta: [
     { id: "c5_1", left: "Reconcentració de Weyler", right: "Aïllament forçós de camperols en poblacions tancades", exp: "Tàctica militar repressiva que va causar milers de morts per fam i epidèmies." },
     { id: "c5_2", left: "Katipunan", right: "Organització clandestina radical que va iniciar la insurrecció armada a Filipines", exp: "Grup independentista filipí que es va oposar al domini espanyol el 1896." },
     { id: "c5_3", left: "Sistema de Quintes", right: "Reclutament forçós obligatori del qual només s'eximien les classes altes pagant 1.500 pessetes", exp: "Generà un profund sentiment antimilitarista entre la població treballadora." },
     { id: "c5_4", left: "Cuirassat USS Maine", right: "Va explotar al port de l'Havana el febrer de 1898 servint de pretext als EUA per declarar la guerra", exp: "L'esdeveniment va ser utilitzat per la premsa groga nord-americana per justificar la intervenció." }
   ],
   veritat: [
     { id: "v5_1", statement: "La Pau de Zanjón (1878) va posar fi a la Guerra dels Deu Anys prometent l'abolició de l'esclavitud i reformes autònomes.", isTrue: true, exp: "Veritat! Signat per Martínez Campos, tot i que moltes promeses no es van complir." },
     { id: "v5_2", statement: "La Guerra Chiquita (1879) va aconseguir la independència immediata de Cuba gràcies al suport dels EUA.", isTrue: false, exp: "Fals! Va ser una insurrecció ràpidament derrotada per la falta d'armament i suport." },
     { id: "v5_3", statement: "L'aranzel de 1891 imposat per Espanya dificultava el comerç entre Cuba i els EUA, principal comprador del sucre cubà.", isTrue: true, exp: "Veritat! Aquesta mesura proteccionista va provocar la protesta formal del president McKinley." },
     { id: "v5_4", statement: "El general Valeriano Weyler va pacificar Cuba el 1896 decretant l'autonomia immediata i el lliure comerç.", isTrue: false, exp: "Fals! Weyler va aplicar la dura tàctica de la reconcentració; l'autonomia la va decretar el general Ramón Blanco el 1897." },
     { id: "v5_5", statement: "Les classes populars peninsulars s'oposaven a la guerra a causa de la injustícia de les quintes i l'altíssima mortalitat per malalties.", isTrue: true, exp: "Veritat! Els joves pobres no podien pagar la redempció de 1.500 pessetes i morien massivament de febre groga i malària." },
     { id: "v5_6", statement: "José Rizal va liderar el grup armat extremista Katipunan des de l'inici de la rebel·lió a Filipines.", isTrue: false, exp: "Fals! Rizal va fundar la Liga Filipina (de caràcter reformista i pacífic); el Katipunan era l'organització radical insurreccional." },
     { id: "v5_7", statement: "L'explosió del cuirassat USS Maine al port de l'Havana el febrer de 1898 va servir de pretext directe als EUA per a la intervenció militar.", isTrue: true, exp: "Veritat! La premsa nord-americana va acusar Espanya i el president McKinley va enviar l'ultimàtum." },
     { id: "v5_8", statement: "La burgesia industrial catalana es va oposar a la Guerra de Cuba des del primer moment per solidaritat amb els rebels.", isTrue: false, exp: "Fals! Al començament entitats com Foment del Treball defensaven l'espanyolitat de l'illa per mantenir el mercat reservat als seus teixits." }
   ],
   motPerdut: {
     title: "La Insurrecció i la Intervenció dels EUA",
     text: "L'any 1895 el 'Grito de Baire' va iniciar la guerra a Cuba organitzada per José Martí. La dura repressió del general ___ i la posterior explosió del cuirassat ___ van accelerar la intervenció militar dels Estats Units.",
     blanks: [
       { id: "m5_1", answer: "Weyler", options: ["Weyler", "Martínez Campos", "Espartero"] },
       { id: "m5_2", answer: "Maine", options: ["Maine", "Cavite", "Vizcaya"] }
     ],
     exp: "La reconcentració de Weyler i l'enigmàtica explosió de l'USS Maine a l'Havana el 1898 van desencadenar la intervenció directa dels EUA."
   }
 },
 6: {
   id: 6,
   title: "Capítol 6: El Desastre del 98 i el Regeneracionisme (1898-1902)",
   desc: "Conseqüències morals, econòmiques i polítiques de la pèrdua de les colònies, el Regeneracionisme i la Generació del 98",
   color: "bg-stone-700",
   available: true,
   timeline: [
     { id: "t6_1", text: "Tractat de París i impacte del 'Desastre'", year: "???", icon: "fa-dumpster-fire", exp: "Espanya assumeix la pèrdua de Cuba, Puerto Rico i Filipines, desencadenant una profunda crisi moral i ideològica." },
     { id: "t6_2", text: "Publicació de l'Oda a Espanya de Joan Maragall", year: "???", icon: "fa-scroll", exp: "El poeta català expressa el dolor pel sacrifici inútil dels joves i el distanciament respecte a la política centralista." },
     { id: "t6_3", text: "Manifest Regeneracionista del General Polavieja", year: "???", icon: "fa-pen-to-square", exp: "Intent de reforma de l'administració pública i descentralització des del govern conservador de Silvela." },
     { id: "t6_4", text: "Reforma fiscal de Villaverde i Tancament de Caixes", year: "???", icon: "fa-store-slash", exp: "Vaga de tributs dels comerciants de Barcelona, encapçalada per l'alcalde Bartomeu Robert, contra els impostos de la guerra." },
     { id: "t6_5", text: "Venda de les darreres illes del Pacífic a Alemanya", year: "???", icon: "fa-earth-oceania", exp: "Espanya ven les illes Marianes, Carolines i Palau a l'Imperi Alemany, posant fi definitivament a l'imperi colonial." },
     { id: "t6_6", text: "Repatriació de capitals i reconversió econòmica", year: "???", icon: "fa-vault", exp: "El retorn dels capitals colonials finança la creació de nous bancs i la modernització industrial a la Península." },
     { id: "t6_7", text: "Publicació d'Oligarquía y Caciquismo de Joaquín Costa", year: "???", icon: "fa-book-open", exp: "Obra cabdal del Regeneracionisme que proposa la reforma educativa i agrària sota el lema 'Escola i Rebost'." },
     { id: "t6_8", text: "Consolidació de la Generació del 98 i del catalanisme polític", year: "???", icon: "fa-brain", exp: "Intel·lectuals (Unamuno, Baroja, Machado) i forces com la Lliga Regionalista emergeixen com a alternativa al buit del 98." }
   ],
   kahoot: [
     {
       type: 'classic',
       question: "Quina va ser la naturalesa principal de la crisi generada a Espanya arran de la pèrdua de les darreres colònies l'any 1898?",
       options: [
         { text: "Una crisi moral, ideològica i de prestigi internacional", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Un col·lapse econòmic permanent i fallida immediata de l'Estat", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Una revolució social immediata que va destronar la monarquia", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Una invasió militar immediata per part de les potències europees", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El Desastre del 98 va ser fonamentalment una crisi moral i de destrucció del mite de l'imperi, presentant Espanya com una 'nació moribunda'."
     },
     {
       type: 'slider',
       question: "En quin any es va produir el 'Tancament de Caixes', la vaga de tributs dels comerciants de Barcelona contra la puja d'impostos de la postguerra?",
       minYear: 1890, maxYear: 1905, targetYear: 1899,
       exp: "El Tancament de Caixes va tenir lloc el 1899 com a protesta contra la Reforma Fiscal del ministre Fernández Villaverde."
     },
     {
       type: 'multi',
       question: "Quines van ser les principals conseqüències econòmiques immediates del Desastre del 98 a la Península?",
       options: [
         { id: 'k6_1', text: "Pèrdua dels mercats reservats per als teixits catalans i la farina castellana", correct: true },
         { id: 'k6_2', text: "Devaluació de la peseta i fort deute de guerra", correct: true },
         { id: 'k6_3', text: "Encariment dels productes importats", correct: true },
         { id: 'k6_4', text: "Hiperinflació irrecuperable durant dècades", correct: false }
       ],
       exp: "La pèrdua dels mercats coloniar va afectar exportacions clau i va augmentar el deute, tot i que la Hisenda es va recuperar ràpidament a mitjà termini."
     },
     {
       type: 'classic',
       question: "Quin intel·lectual regeneracionista va encunyar el famós lema «Escola i Rebost» per defensar la modernització educativa i agrària?",
       options: [
         { text: "Joaquín Costa", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Miguel de Unamuno", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Francisco Giner de los Ríos", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Joan Maragall", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Joaquín Costa va ser el màxim exponent del Regeneracionisme, reclamant alfabetització ('escola') i desenvolupament econòmic/agrari ('rebost')."
     },
     {
       type: 'slider',
       question: "En quin any va vendre el govern espanyol a l'Imperi Alemany les darreres possessions insulars del Pacífic (Carolines, Marianes i Palau)?",
       minYear: 1895, maxYear: 1905, targetYear: 1899,
       exp: "L'any 1899, incapacitada per defensar-les, Espanya va vendre els arxipèlags del Pacífic a Alemanya."
     },
     {
       type: 'classic',
       question: "Quin general i ministre de la Guerra del govern de Silvela va redactar un Manifest el 1898 proposant reformes regeneracionistes i certa descentralització?",
       options: [
         { text: "Camilo Polavieja", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Valeriano Weyler", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Arsenio Martínez Campos", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Fernando Primo de Rivera", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El general Camilo Polavieja va impulsar un intent regeneracionista des del govern conservador, tot i que va fracassar al cap de pocs mesos."
     },
     {
       type: 'multi',
       question: "Quins grups polítics de l'oposició van intensificar les seves crítiques contra l'exèrcit i el sistema dinàstic arran del Desastre del 98?",
       options: [
         { id: 'k6_5', text: "Republicans", correct: true },
         { id: 'k6_6', text: "Socialistes", correct: true },
         { id: 'k6_7', text: "Nacionalistes i catalanistes", correct: true },
         { id: 'k6_8', text: "Partit Liberal-Conservador", correct: false }
       ],
       exp: "Les forces de l'oposició van utilitzar la derrota colonial per denunciar la corrupció del tornisme i la ineficàcia de l'exèrcit."
     },
     {
       type: 'classic',
       question: "Quin nom rep el grup literari d'intel·lectuals (Baroja, Unamuno, Machado, Azorín) que va analitzar amb pessimitme el 'problema d'Espanya'?",
       options: [
         { text: "Generació del 98", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Generació del 27", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Noucentisme", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Krausistes de la Restauració", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La Generació del 98 va reflexionar sobre l'endarreriment històric d'Espanya i la necessitat d'una regeneració cultural i moral."
     },
     {
       type: 'slider',
       question: "En quin any va escriure Joan Maragall el seu famós poema 'Oda a Espanya', denunciant la sang abocada inútilment a les guerres colonials?",
       minYear: 1890, maxYear: 1905, targetYear: 1898,
       exp: "Joan Maragall va escriure l'Oda a Espanya l'any 1898 com a reacció directa al Desastre i al retorn dels soldats indisposats."
     },
     {
       type: 'classic',
       question: "Quina institució pedagògica fundada per Francisco Giner de los Ríos el 1876 va ser el referent educatiu del moviment regeneracionista?",
       options: [
         { text: "Institución Libre de Enseñanza", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Residencia de Estudiantes", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Ateneu Barcelonès", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Escola del Treball", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La Institución Libre de Enseñanza (basada en el krausisme) va defensar la modernització pedagògica i científica davant el dogmatisme."
     },
     {
       type: 'multi',
       question: "Quins efectes positius va tenir la repatriació de capitals colonials sobre l'economia peninsular a principis del segle XX?",
       options: [
         { id: 'k6_9', text: "Creació de nous bancs i entitats financeres", correct: true },
         { id: 'k6_10', text: "Finançament de noves indústries i empreses", correct: true },
         { id: 'k6_11', text: "Reducció del deute públic i moderació de la inflació", correct: true },
         { id: 'k6_12', text: "Abolició de tots els impostos directes", correct: false }
       ],
       exp: "La repatriació de capitals repatriats pels 'indians' i empresaris va permetre una ràpida recuperació financera i la renovació del teixit productiu."
     },
     {
       type: 'classic',
       question: "Quina conseqüència política clau va derivar de la protesta del Tancament de Caixes a Catalunya l'any 1899?",
       options: [
         { text: "El viratge de la burgesia catalana cap al catalanisme polític organitzat", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "L'abrogació de la Constitució de 1876 a tot l'Estat", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "La proclamació immediata de la República Catalana", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "El retorn de les lleis de la Corona d'Aragó", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El desengany amb els partits dinàstics va fer que la burgesia catalana apostés per noves opcions autonomistes com la Lliga Regionalista (1901)."
     }
   ],
   xafarderia: {
     id: "desastre98",
     title: "La Reacció Intel·lectual i Política al Desastre del 98",
     desc: "Identifica els actors que van analitzar i protestar davant la pèrdua de l'imperi colonial.",
     center: "Joaquín Costa", centerRole: "Líder del Regeneracionisme", icon: "fa-lightbulb", color: "bg-stone-700 text-white",
     slots: [
       { id: "s1", label: "REFORMISTA MILITAR", relation: "Promou un manifest regeneracionista i descentralitzador el 1898", correct: "Camilo Polavieja", icon: "fa-pen-to-square" },
       { id: "s2", label: "PEDAGOG KRAUSISTA", relation: "Fundador de la Institución Libre de Enseñanza per modernitzar la cultura", correct: "Giner de los Ríos", icon: "fa-graduation-cap" },
       { id: "s3", label: "POETA CATALÀ", relation: "Denuncia el sacrifici inútil dels joves a l'Oda a Espanya", correct: "Joan Maragall", icon: "fa-feather" },
       { id: "s4", label: "ALCALDE PROTESTATARI", relation: "Encapçala la vaga de tributs del Tancament de Caixes a Barcelona", correct: "Bartomeu Robert", icon: "fa-building-user" }
     ],
     chars: [
       { name: "Camilo Polavieja", role: "" },
       { name: "Giner de los Ríos", role: "" },
       { name: "Joan Maragall", role: "" },
       { name: "Bartomeu Robert", role: "" }
     ]
   },
   boe: [
     { id: "b6_1", text: "«Tres són els components d'aquest sistema ruïnós: els oligarques, els cacics i el governador civil. Cal desfer aquesta farsa, cal escola i despensa per regenerar la Nació.»", type: "progressista", sub: "Joaquín Costa - Oligarquía y Caciquismo (1901)", exp: "Anàlisi central del Regeneracionisme denunciant que el frau electoral impedeix la modernització d'Espanya." },
     { id: "b6_2", text: "«Es fa necessària una regeneració política, la reforma de l'administració pública i una certa descentralització administrativa que retorni la vitalitat a les províncies.»", type: "moderat", sub: "General Camilo Polavieja - Manifest de 1898", exp: "Proposta de reforma des del sector conservador per evitar la fallida total del règim després de la derrota." },
     { id: "b6_3", text: "«On són els barcos? On són els fills? Pregunta-ho al Ponent i a l'ona brava: tot ho perderes, no tens ningú. Espanya, Espanya, retorna en tu... Adeu, Espanya!»", type: "progressista", sub: "Joan Maragall - Oda a Espanya (1898)", exp: "Poema insígnia de la intel·lectualitat catalana denunciant el sacrifici inútil de les quintes i el tancament d'etapa." },
     { id: "b6_4", text: "«Els militars van desenvolupar un fort sentiment corporatiu, atribuint la responsabilitat del Desastre als polítics i convencent-se que havien de tenir més protagonisme en la vida pública, mentre augmentava l'antimilitarisme popular.»", type: "progressista", sub: "Anàlisi de les conseqüències militars del 98", exp: "Explicació del naixement del sentiment corporatiu militar i la tensió amb la societat civil." },
     { id: "b6_5", text: "«Davant la nova pujada d'impostos sobre les indústries i el comerç decretada per la Hisenda estatal, els gremis de Barcelona decideixen donar-se de baixa dels patens i tancar les caixes.»", type: "progressista", sub: "Actes de la protesta del Tancament de Caixes (1899)", exp: "Resolució de la burgesia i comerciants de Barcelona per negar-se a pagar el deute acumulat per la guerra." }
   ],
   conecta: [
     { id: "c6_1", left: "Joaquín Costa", right: "Líder del Regeneracionisme que va encunyar 'Escola i Rebost'", exp: "Defensava reformes agràries i educatives urgents per superar la crisi." },
     { id: "c6_2", left: "Tancament de Caixes (1899)", right: "Vaga de tributs a Barcelona contra els impostos de la guerra", exp: "Resposta fiscal organitzada pels gremis i l'alcalde Bartomeu Robert." },
     { id: "c6_3", left: "Generació del 98", right: "Grup d'intel·lectuals que analitzaven el 'problema d'Espanya'", exp: "Autors com Unamuno, Baroja o Machado caracteritzats pel seu pessimisme i crítica." },
     { id: "c6_4", left: "Institución Libre de Enseñanza", right: "Centre d'innovació pedagògica d'inspiració krausista", exp: "Fundada per Giner de los Ríos per formar elit cultural moderna i científica." }
   ],
   veritat: [
     { id: "v6_1", statement: "El Desastre del 98 va provocar la col·lapse definitiva i immediata de l'economia peninsular sense possibilitat de recuperació.", isTrue: false, exp: "Fals! Hi va haver una ràpida recuperació financera gràcies a la repatriació de capitals colonials i la baixa inflació." },
     { id: "v6_2", statement: "L'exèrcit espanyol va culpar la classe política civil de la derrota del 98, augmentant el seu sentiment corporatiu i intervenionista.", isTrue: true, exp: "Veritat! Els militars van acusar els polítics de manca de mitjans i van reaccionar enfront de les crítiques de l'antimilitarisme." },
     { id: "v6_3", statement: "El moviment del Regeneracionisme proposava conquerir noves colònies a Àfrica com a principal solució als mals d'Espanya.", isTrue: false, exp: "Fals! Proposava la modernització interna, la reforma de l'ensenyament i el desenvolupament econòmic ('Escola i Rebost')." },
     { id: "v6_4", statement: "L'any 1899 Espanya va vendre les illes Marianes, Carolines i Palau a l'Imperi Alemany.", isTrue: true, exp: "Veritat! Davant la impossibilitat de mantenir-les, es va signar la venda de les darreres illes del Pacífic." },
     { id: "v6_5", statement: "El Tancament de Caixes de 1899 va ser un insurrecció armada organitzada pels camperols d'Andalusia.", isTrue: false, exp: "Fals! Va ser una protesta fiscal pacífica dels comerciants i gremis de Barcelona." },
     { id: "v6_6", statement: "L'Oda a Espanya de Joan Maragall criticava el sacrifici inútil dels joves en les guerres colonials.", isTrue: true, exp: "Veritat! El poema reflectia el sentiment de la societat catalana enfront de la tragèdia de les quintes." },
     { id: "v6_7", statement: "El general Polavieja va aconseguir transformar profundament les estructures de l'Estat canovista.", isTrue: false, exp: "Fals! El seu projecte va rebre l'oposició de la mateixa oligarquia i les seves reformes van ser mínimes." },
     { id: "v6_8", statement: "El Desastre del 98 va impulsar el creixement del catalanisme polític davant la incapacitat de regeneració dels partits dinàstics.", isTrue: true, exp: "Veritat! El fracàs de la regeneració estatal va portar la burgesia catalana cap a opcions autonomistes com la Lliga Regionalista." }
   ],
   motPerdut: {
     title: "El Desastre del 98 i el Regeneracionisme",
     text: "La pèrdua de les colònies va generar una profunda crisi ___ i de prestigi. Per superar l'endarreriment del país, intel·lectuals com Joaquín Costa van impulsar el ___, demanant reformes educatives i agràries.",
     blanks: [
       { id: "m6_1", answer: "moral", options: ["moral", "financera", "militar"] },
       { id: "m6_2", answer: "regeneracionisme", options: ["regeneracionisme", "carlisme", "absolutisme"] }
     ],
     exp: "El Desastre del 98 va fer palesa la feblesa del país i va afavorir el desenvolupament del moviment regeneracionista."
   }
 },
 7: {
   id: 7,
   title: "Capítol 7: El Catalanisme Polític i Cultural (1833-1901)",
   desc: "Banc ampliat de preguntes sobre la Renaixença, el Federalisme, el Memorial de Greuges, les Bases de Manresa, el Tancament de Caixes i la Lliga Regionalista",
   color: "bg-orange-400",
   available: true,
 
   // 1. LÍNIA DEL TEMPS AMPLIADA (14 ESDEVENIMENTS)
   timeline: [
     { id: "t7_1", text: "Oda a la Pàtria (Aribau)", year: "???", icon: "fa-feather", exp: "Inici simbòlic de la Renaixença literària i de la reivindicació de la llengua catalana." },
     { id: "t7_2", text: "La Jamància i Bullangues", year: "???", icon: "fa-fire", exp: "Revoltes populars i urbanes a Barcelona contra el centralisme i el sistema de quintes." },
     { id: "t7_3", text: "Guerra dels Matiners", year: "???", icon: "fa-shield-halved", exp: "Segona Guerra Carlina a Catalunya amb participació de camperols i crisis agràries." },
     { id: "t7_4", text: "Restauració dels Jocs Florals", year: "???", icon: "fa-award", exp: "Consolidació del català com a llengua culta i de prestigi literari." },
     { id: "t7_5", text: "Pacte Federal de Tortosa", year: "???", icon: "fa-handshake", exp: "Acord dels republicans federals dels territoris de la Corona d'Aragó per un Estat federal des de baix." },
     { id: "t7_6", text: "Fundació de La Jove Catalunya", year: "???", icon: "fa-users", exp: "Primera associació cultural catalanista d'orientació reivindicativa." },
     { id: "t7_7", text: "Fundació del Diari Català", year: "???", icon: "fa-newspaper", exp: "Primer periòdic redactat íntegrament en català, creat per Valentí Almirall." },
     { id: "t7_8", text: "1r Congrés Catalanista i Centre Català", year: "???", icon: "fa-landmark", exp: "Organització de la primera entitat política del catalanisme sota el lema 'Catalunya i avant'." },
     { id: "t7_9", text: "Memorial de Greuges", year: "???", icon: "fa-scroll", exp: "Primer manifest polític unitari lliurat al rei Alfons XII en defensa del dret civil i del proteccionisme." },
     { id: "t7_10", text: "Publicació de 'Lo Catalanisme'", year: "???", icon: "fa-book", exp: "Obra doctrinal fonamental de Valentí Almirall que defineix Catalunya com a Nació." },
     { id: "t7_11", text: "Campanya del Dret Civil Català", year: "???", icon: "fa-scale-balanced", exp: "Primera victòria política del catalanisme per preservar el dret civil autòcton davant el Codi Civil estatal." },
     { id: "t7_12", text: "Aprovació de les Bases de Manresa", year: "???", icon: "fa-file-contract", exp: "Projecte d'autogovern regional aprovat per la Unió Catalanista amb ponència d'Enric Prat de la Riba." },
     { id: "t7_13", text: "El Tancament de Caixes", year: "???", icon: "fa-store-slash", exp: "Vaga de tributs dels gremis de Barcelona dirigida pel batlle Bartomeu Robert contra els impostos de la guerra del 98." },
     { id: "t7_14", text: "Victòria de la Lliga Regionalista", year: "???", icon: "fa-check-to-slot", exp: "Fundació del partit i victòria electoral històrica a Barcelona amb la Candidatura dels Quatre Presidents." }
   ],
 
   // 2. BANCO KAHOOT AMPLIAT (12 PREGUNTES: CLÀSSIQUES, SLIDERS I MULTI-OPCIÓ)
   kahoot: [
     {
       type: 'classic',
       question: "Qui va ser el redactor principal del Memorial de Greuges (1885) i teòric de 'Lo Catalanisme' (1886)?",
       options: [
         { text: "Valentí Almirall", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Enric Prat de la Riba", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Josep Torras i Bages", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Francesc Cambó", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Valentí Almirall va ser el precursor del catalanisme polític progressista i fundador del Centre Català."
     },
     {
       type: 'slider',
       question: "En quin any es van aprovar les Bases de Manresa per la Unió Catalanista?",
       minYear: 1880, maxYear: 1905, targetYear: 1892,
       exp: "Les Bases per a la Constitució Regional Catalana es van aprovar el març de 1892 a Manresa."
     },
     {
       type: 'multi',
       question: "Quines de les següents atribucions formaven part del Poder Regional a les Bases de Manresa (1892)?",
       options: [
         { id: 'k7_1', text: "Oficialitat única de la llengua catalana", correct: true },
         { id: 'k7_2', text: "Control exclusiu de l'exèrcit de terra i mar", correct: false },
         { id: 'k7_3', text: "Reserva dels càrrecs públics per als naturals de Catalunya", correct: true },
         { id: 'k7_4', text: "Restabliment de les antigues Corts catalanes", correct: true }
       ],
       exp: "Les Bases de Manresa reservaven a l'Estat central les relacions exteriors i l'exèrcit, i al poder regional les Corts, la llengua i l'administració interior."
     },
     {
       type: 'classic',
       question: "Com es coneix la protesta fiscal de 1899 encapçalada per l'alcalde Bartomeu Robert contra els impostos del 98?",
       options: [
         { text: "El Tancament de Caixes", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "La Jamància", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "La Vicalvarada", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "El Motí d'Aranjuez", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El Tancament de Caixes va ser la vaga de tributs dels comerciants de Barcelona per oposar-se als impostos del ministre Fernández Villaverde."
     },
     {
       type: 'classic',
       question: "Quin diari, fundat l'any 1899, es va convertir en l'òrgan de expressió oficial del catalanisme conservador?",
       options: [
         { text: "La Veu de Catalunya", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Diari Català", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "La Campana de Gràcia", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "L'Esquella de la Torratxa", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "La Veu de Catalunya, dirigida per Prat de la Riba, va ser el diari de referència del Centre Nacional Català i posteriorment de la Lliga Regionalista."
     },
     {
       type: 'slider',
       question: "En quin any es va publicar l'Oda a la Pàtria de Bonaventura Carles Aribau, marcant l'inici simbòlic de la Renaixença?",
       minYear: 1820, maxYear: 1850, targetYear: 1833,
       exp: "L'Oda a la Pàtria es va publicar a la revista El Vapor el 1833."
     },
     {
       type: 'multi',
       question: "Quins d'aquests autors pertanyen al corrent de la Renaixença Popular o teatre satíric català?",
       options: [
         { id: 'k7_5', text: "Frederic Soler 'Pitarra'", correct: true },
         { id: 'k7_6', text: "Josep Anselm Clavé", correct: true },
         { id: 'k7_7', text: "Jacint Verdaguer", correct: false },
         { id: 'k7_8', text: "Abdó Terrades", correct: true }
       ],
       exp: "Clavé (corals), Pitarra (teatre) i Terrades defensaven el 'català que es parla', a diferència del llenguatge medievalitzant dels Jocs Florals."
     },
     {
       type: 'classic',
       question: "Quin pensador va publicar 'La tradició catalana' (1892) sota la màxima 'Catalunya serà cristiana o no serà'?",
       options: [
         { text: "Josep Torras i Bages", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Valentí Almirall", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Sabino Arana", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Pi i Margall", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "El bisbe Torras i Bages va ser el representant del Vigatanisme, el corrent catòlic i tradicionalista del catalanisme."
     },
     {
       type: 'slider',
       question: "En quin any va fundar Sabino Arana el Partit Nacionalista Basc (PNV)?",
       minYear: 1885, maxYear: 1905, targetYear: 1895,
       exp: "El PNV va ser fundat el 1895 a Bilbao en resposta a l'abolició dels furs bascos i a la industrialització."
     },
     {
       type: 'multi',
       question: "Quines forces van formar la Candidatura dels Quatre Presidents de la Lliga Regionalista el 1901?",
       options: [
         { id: 'k7_9', text: "Unió Regionalista (industrials del Tancament de Caixes)", correct: true },
         { id: 'k7_10', text: "Centre Nacional Català (intel·lectuals joves)", correct: true },
         { id: 'k7_11', text: "Partit Liberal Fusionista de Sagasta", correct: false },
         { id: 'k7_12', text: "Comunió Tradicionalista Carlina", correct: false }
       ],
       exp: "La Lliga va néixer de la fusió entre els industrials descontents de l'Unió Regionalista i els joves del Centre Nacional Català."
     },
     {
       type: 'classic',
       question: "Quin escriptor va compondre la famosa 'Oda a Espanya' (1898) denunciant la sang abocada inútilment a les quintes?",
       options: [
         { text: "Joan Maragall", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
         { text: "Santiago Rusiñol", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
         { text: "Àngel Guimerà", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
         { text: "Joaquim Rubió i Ors", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
       ],
       exp: "Joan Maragall, figura del Modernisme, va escriure l'Oda a Espanya ('Adeu, Espanya!') reflectint el dolor pel desastre colonial del 98."
     },
     {
       type: 'slider',
       question: "En quin any es va redactar el Memorial de Greuges lliurat al rei Alfons XII?",
       minYear: 1875, maxYear: 1895, targetYear: 1885,
       exp: "El Memorial de Greuges es va presentar a Madrid a principis de 1885."
     }
   ],
 
   // 3. XAFARDERIA / XARXA DE PERSONATGES (AMPLIADA)
   xafarderia: {
     id: "catalanisme_xarxa",
     title: "La Xarxa de Protagonistes del Catalanisme (1833-1901)",
     desc: "Relaciona cada figura clau amb el seu paper en la construcció del moviment nacional.",
     center: "Valentí Almirall", centerRole: "Precursor del Catalanisme Polític (1841-1904)", icon: "fa-pen-nib", color: "bg-duoYellow text-slate-900",
     slots: [
       { id: "s1", label: "RENAIXENÇA LITERÀRIA", relation: "Autor de l'Oda a la Pàtria (1833)", correct: "B.C. Aribau", icon: "fa-book" },
       { id: "s2", label: "VIGATANISME CATÒLIC", relation: "Autor de 'La tradició catalana' (1892)", correct: "Torras i Bages", icon: "fa-church" },
       { id: "s3", label: "TEÒRIC CONSERVADOR", relation: "Ponent de les Bases de Manresa i ideòleg de la Lliga", correct: "Prat de la Riba", icon: "fa-landmark" },
       { id: "s4", label: "BATLLE DE BARCELONA", relation: "Cap visible del Tancament de Caixes (1899)", correct: "Dr. Bartomeu Robert", icon: "fa-city" },
       { id: "s5", label: "POETA MODERNISTA", relation: "Autor de l'Oda a Espanya (1898)", correct: "Joan Maragall", icon: "fa-feather" },
       { id: "s6", label: "REPUBLICÀ FEDERAL", relation: "President de la I República i teòric del federalisme", correct: "Pi i Margall", icon: "fa-building-columns" }
     ],
     chars: [
       { name: "B.C. Aribau", role: "" },
       { name: "Torras i Bages", role: "" },
       { name: "Prat de la Riba", role: "" },
       { name: "Dr. Bartomeu Robert", role: "" },
       { name: "Joan Maragall", role: "" },
       { name: "Pi i Margall", role: "" }
     ]
   },
 
   // 4. FRAGMENTS DOCUMENTALS (BOE / TEXTOS HISTÒRICS AMPLIATS)
   boe: [
  {
    id: "b7_1",
    text: "«La llengua catalana serà l'única que, amb caràcter oficial, podrà usar-se a Catalunya i en les relacions d'aquesta regió amb lo Poder central.»",
    type: "conservador_regionalista",
    sub: "Bases de Manresa (Base 3a, 1892)",
    exp: "La Unió Catalanista defensava l'oficialitat exclusiva del català i l'autogovern de Catalunya, dins d'un catalanisme conservador i regionalista."
  },
  {
    id: "b7_2",
    text: "«El sentiment catalanista ens diu que l'organització actual de l'Estat espanyol no permetrà mai a Catalunya recobrar el lloc a què el deure la crida.»",
    type: "conservador_regionalista",
    sub: "Lo Catalanisme, Valentí Almirall (1886)",
    exp: "Almirall defensava un catalanisme polític i progressista, contrari al centralisme i partidari de reformar l'Estat espanyol. El seu pensament s'aproxima al federalisme, tot i que no s'ha de confondre amb el tradicionalisme conservador."
  },
  {
    id: "b7_3",
    text: "«Les tres antigues províncies d'Aragó, Catalunya i València, incloses les Illes Balears, estiguin unides i aliades sense pretendre separar-se de la resta d'Espanya.»",
    type: "federal_progressista",
    sub: "Pacte Federal de Tortosa (1869)",
    exp: "Acord d'arrel federalista que defensava la unió dels territoris de l'antiga Corona d'Aragó i una Espanya descentralitzada, sense plantejar la separació."
  },
  {
    id: "b7_4",
    text: "«Catalunya serà cristiana o no serà. La tradició catalana és una tradició d'ordre, de família i de fe catòlica insubstituïble.»",
    type: "tradicionalista_catolic",
    sub: "La tradició catalana, Josep Torras i Bages (1892)",
    exp: "El vigatanisme vinculava la identitat catalana amb el catolicisme, la família, l'ordre social i la preservació de les tradicions."
  },
  {
    id: "b7_5",
    text: "«On són els barcos? — On són els fills? / Pregunta-ho al Ponent i a l'ona brava: / tot ho perderes, — no tens ningú. / Espanya, Espanya, — retorna en tu, / arrenca el plor de mare! / ... Adeu, Espanya!»",
    type: "conservador_regionalista",
    sub: "Oda a Espanya, Joan Maragall (1898)",
    exp: "Poema que expressa la decepció davant la política colonial espanyola i el distanciament entre Catalunya i l'Estat. És una crítica regeneracionista i catalanista, no pròpiament conservadora."
  },
],
 
   // 5. PARELLES DE CONCEPTES (CONECTA AMPLIAT - 8 PARELLES)
   conecta: [
     { id: "c7_1", left: "Valentí Almirall", right: "Fundador del Diari Català i autor de 'Lo Catalanisme'", exp: "Líder del catalanisme progressista i promotor del Memorial de Greuges." },
     { id: "c7_2", left: "Bases de Manresa", right: "Projecte d'autogovern regional aprovat per la Unió Catalanista el 1892", exp: "Fixaren l'estructura del catalanisme conservador i foralista." },
     { id: "c7_3", left: "Tancament de Caixes", right: "Vaga de tributs de comerciants encapçalada pel batlle Robert (1899)", exp: "Protesta fiscal desencadenada per la pujada d'impostos de la guerra del 98." },
     { id: "c7_4", left: "Lliga Regionalista", right: "Partit d'hegemonia catalanista conservadora fundat el 1901 per la burgesia", exp: "Va vèncer les eleccions amb la Candidatura dels Quatre Presidents." },
     { id: "c7_5", left: "Jocs Florals (1859)", right: "Certamen literari per recuperar el català com a llengua culta", exp: "Lema històric: 'Patria, Fides, Amor'." },
     { id: "c7_6", left: "Sabino Arana", right: "Fundador del Partit Nacionalista Basc (PNV) l'any 1895", exp: "Defensor del nacionalisme basc d'arrel foralista i religiosa." },
     { id: "c7_7", left: "Rexurdimento", right: "Moviment de recuperació cultural i lingüística de Galícia", exp: "Liderat per Rosalía de Castro i Manuel Murguía." },
     { id: "c7_8", left: "Modernisme", right: "Moviment cultural que va popularitzar el concepte de Nació enfront de Regió", exp: "Promogut per revistes com L'Avenç i intel·lectuals com Joan Maragall." }
   ],
 
   // 6. VERDADERR O FALS (VERITAT AMPLIAT - 8 DECLARACIONS)
   veritat: [
     { id: "v7_1", statement: "El Diari Català (1879) va ser el primer periòdic redactat íntegrament en llengua catalana.", isTrue: true, exp: "Exacte, creat per Valentí Almirall per estendre el debat polític en català." },
     { id: "v7_2", statement: "Les Bases de Manresa de 1892 van ser redactades per instància del govern central de Madrid.", isTrue: false, exp: "Fals! Van ser aprovades per l'assemblea delegada de la Unió Catalanista." },
     { id: "v7_3", statement: "La campanya en defensa del Dret Civil Català (1889) es considera la primera victòria política del catalanisme.", isTrue: true, exp: "Veritat! La pressió popular va aconseguir que el Codi Civil espanyol respectés el dret civil autòcton." },
     { id: "v7_4", statement: "Valentí Almirall defensava un catalanisme d'estricta confessionalitat catòlica i tradicionalista.", isTrue: false, exp: "Fals! Almirall defensava un catalanisme progressista, laic, democràtic i federalista." },
     { id: "v7_5", statement: "El Tancament de Caixes de 1899 va ser una protesta organitzada pels militars a favor de la guerra.", isTrue: false, exp: "Fals! Va ser una vaga de tributs dels comerciants i industrials de Barcelona contra els impostos del 98." },
     { id: "v7_6", statement: "Sabino Arana va fundar el Partit Nacionalista Basc (PNV) l'any 1895.", isTrue: true, exp: "Veritat, estructurant el nacionalisme basc a Bilbao." },
     { id: "v7_7", statement: "La Lliga Regionalista va guanyar les eleccions de 1901 a Barcelona derrotant els partits dinàstics.", isTrue: true, exp: "Veritat! La Candidatura dels Quatre Presidents va obtenir un triomf històric." },
     { id: "v7_8", statement: "El Modernisme va rebutjar l'ús de la llengua catalana per considerar-la poc moderna.", isTrue: false, exp: "Fals! El Modernisme va normalitzar el català com a llengua de cultura europea i modernitzadora." }
   ],
 
   // 7. TEXT AMB PARAULA PERDUTA (MOT PERDUT AMPLIAT)
   motPerdut: {
     title: "El Memorial de Greuges (1885) i les Bases de Manresa (1892)",
     text: "El Memorial de Greuges de 1885 defensava el dret ___ català i el proteccionisme econòmic. Més tard, les Bases de Manresa de 1892 establien que la llengua ___ seria l'única oficial a la regió i que el poder legislatiu recauria en les antigues ___.",
     blanks: [
       { id: "m7_1", answer: "civil", options: ["civil", "penal", "mercantil"] },
       { id: "m7_2", answer: "catalana", options: ["catalana", "castellana", "francesa"] },
       { id: "m7_3", answer: "Corts", options: ["Corts", "Diputacions", "Juntes"] }
     ],
     exp: "El dret civil, l'oficialitat de la llengua i les Corts pròpies eren els tres pilars bàsics de la reivindicació autonòmica."
   }
  },
  8: {
  id: 8,
  title: "Capítol 8: Agricultura i Economia: De la Fam de Terres a la Febre d'Or (1830-1930)",
  desc: "Banc de preguntes sobre la revolució agrària, la industrialització cotonera i siderúrgica, el ferrocarril, les mines i les transformacions financeres i socials",
  color: "bg-duoGreen",
  available: true,

  // 1. LÍNIA DEL TEMPS COMPLETA (15 ESDEVENIMENTS CLAU)
  timeline: [
    { id: "t8_1", text: "Fàbrica Bonaplata i Cia", year: "1832-1833", icon: "fa-industry", exp: "Primer vapor industrial armat amb telers mecànics a Barcelona, incendiat el 1835 durant revoltes ludites." },
    { id: "t8_2", text: "Desamortització de Mendizábal", year: "1836", icon: "fa-coins", exp: "Expropiació i subhasta de béns de l'Església per finançar la Guerra Carlina i Hisenda." },
    { id: "t8_3", text: "1a Vaga General i Selfactines", year: "1855", icon: "fa-users-slash", exp: "Vaga general a Barcelona com a resposta a la introducció de noves màquines de filar mecàniques." },
    { id: "t8_4", text: "Llei General de Ferrocarrils", year: "1855", icon: "fa-train", exp: "Regulació de la construcció ferroviària radial, atorgant franquícies d'importació de ferro estranger." },
    { id: "t8_5", text: "Desamortització de Madoz", year: "1855", icon: "fa-land-mine-on", exp: "Privatització massiva dels béns comunals dels ajuntaments i de les ordes religioses." },
    { id: "t8_6", text: "Llei de Bancs i Crèdit", year: "1856", icon: "fa-vault", exp: "Autorització per a la creació de societats de crèdit privades i reorganització bancària." },
    { id: "t8_7", text: "La Fam del Cotó", year: "1862-1865", icon: "fa-wheat-awn-circle-exclamation", exp: "Paralització del subministrament de cotó en floca degut al bloqueig a la Guerra de Secessió dels EUA." },
    { id: "t8_8", text: "Crac de la Borsa de Barcelona", year: "1866", icon: "fa-chart-line-down", exp: "Crisi financera i paralització de la construcció ferroviària per manca de rendibilitat." },
    { id: "t8_9", text: "Llei de Mines i Creació Peseta", year: "1868", icon: "fa-gem", exp: "Desamortització del subsol per atorgar concessoins a companyies estrangeres i implantació de la peseta." },
    { id: "t8_10", text: "Creació del Monopoli del Banco de España", year: "1874", icon: "fa-money-bill-1", exp: "Concessió del monopoli exclusiu d'emissió de bitllets al Banco de España." },
    { id: "t8_11", text: "La Febre d'Or a Catalunya", year: "1875-1885", icon: "fa-coins", exp: "Etapa d'eufòria financera, inversió borsària i gran exportació de vi abans de l'arribada de la fil·loxera." },
    { id: "t8_12", text: "Plaga de la Fil·loxera a Catalunya", year: "1879-1907", icon: "fa-bug", exp: "Destrucció de les vinyes catalanes que va desencadenar la crisi del contracte de rabassa morta." },
    { id: "t8_13", text: "Aranzel Proteccionista Cánovas", year: "1891", icon: "fa-shield-halved", exp: "Imposició de tarifes proteccionistes a la importació, reservant el mercat colonial de Cuba i Filipines." },
    { id: "t8_14", text: "Fundació de La Hispanosuiza i Asland", year: "1904", icon: "fa-car", exp: "Mostra de la Segona Revolució Industrial: producció automobilística i de ciment a Catalunya." },
    { id: "t8_15", text: "Vaga de La Canadenca", year: "1919", icon: "fa-bolt", exp: "Vaga històrica del sector elèctric a Barcelona que va aconseguir la jornada laboral de 8 hores." }
  ],

  // 2. BANCO KAHOOT GRADUAT PER DIFICULTAT (16 PREGUNTES)
  kahoot: [
    // --- NIVELL FÀCIL ---
    {
      type: 'classic',
      question: "[FÀCIL] Quin va ser el primer trajecte de ferrocarril peninsular inaugurat l'any 1848?",
      options: [
        { text: "Barcelona - Mataró", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Madrid - Aranjuez", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Langreo - Gijón", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Sevilla - Cadis", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La línia Barcelona-Mataró va ser la primera de la Península, promoguda per Miquel Biada."
    },
    {
      type: 'classic',
      question: "[FÀCIL] Quin ministre del Sexenni Democràtic va introduir la peseta com a moneda única l'any 1868?",
      options: [
        { text: "Laureà Figuerola", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Juan Álvarez Mendizábal", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Pascual Madoz", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Raimundo Fernández Villaverde", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Laureà Figuerola va implantar la peseta el 1868 per unificar el sistema monetari espanyol."
    },
    {
      type: 'slider',
      question: "[FÀCIL] En quin any es va inaugurar la fàbrica de cotó Bonaplata i Cia a Barcelona amb el primer motor de vapor?",
      minYear: 1820, maxYear: 1850, targetYear: 1833,
      exp: "La fàbrica Bonaplata va començar a funcionar amb màquina de vapor el 1833."
    },
    {
      type: 'classic',
      question: "[FÀCIL] Com es deia el contracte agrari de conreu de vinya que es dissolia quan morien dos terços dels ceps?",
      options: [
        { text: "Rabassa Morta", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Emfiteusi", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Masoveria", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Parceria", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La rabassa morta era el contracte tradicional vinícola a Catalunya, font de gran conflictivitat social amb la fil·loxera."
    },

    // --- NIVELL MITJÀ ---
    {
      type: 'multi',
      question: "[MITJÀ] Quines van ser les principals conseqüències de les desamortitzacions de Mendizábal (1836) i Madoz (1855)?",
      options: [
        { id: 'k8_1', text: "La terra va passar a mans de la noblesa i la burgesia terratinent", correct: true },
        { id: 'k8_2', text: "Es va produir un repartiment equitatiu entre els jornalers pobres", correct: false },
        { id: 'k8_3', text: "Els camperols van perdre l'ús tradicional dels recursos comunals", correct: true },
        { id: 'k8_4', text: "Va augmentar la superfície conreada però no la productivitat tècnica", correct: true }
      ],
      exp: "Les desamortitzacions van privatitzar la terra sense beneficiar la pagesia pobra, consolidant el latifundisme."
    },
    {
      type: 'classic',
      question: "[MITJÀ] Per què les empreses cotoneres catalanes van traslladar moltes fàbriques als rius creant colònies industrials a partir dels anys 1860?",
      options: [
        { text: "Per aprofitar l'energia hidràulica davant l'alt cost del carbó importat", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Perquè a la costa estava prohibit l'ús de màquines de vapor", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Perquè els ports estaven bloquejats per la marina britànica", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Per la proximitat a les mines de ferro de la Cerdanya", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La carència de carbó de qualitat a Catalunya va fer que molts fabricants optessin per l'energia hidràulica dels rius (Llobregat, Ter)."
    },
    {
      type: 'slider',
      question: "[MITJÀ] Quin any es va aprovar la Llei General de Ferrocarrils que va desencadenar la 'febre constructora' a Espanya?",
      minYear: 1840, maxYear: 1870, targetYear: 1855,
      exp: "La llei de 1855, sota el Bienni Progressista, va regular la concessió de línies i la importació de materials."
    },
    {
      type: 'classic',
      question: "[MITJÀ] Quin nom va rebre el període d'eufòria financera i borsària a Catalunya entre 1875 i 1885 descrit per Narcís Oller?",
      options: [
        { text: "La Febre d'Or", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "La Jamància", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "El Crac del Cotó", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "L'Era dels Vapors", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La Febre d'Or va ser l'etapa d'expansió econòmica afavorida per l'exportació de vi a França i la prosperitat borsària."
    },

    // --- NIVELL DIFÍCIL ---
    {
      type: 'classic',
      question: "[DIFÍCIL] Quina clàusula de la Llei de Ferrocarrils de 1855 va ser severament criticada pels industrials siderúrgics nacionals el 1862?",
      options: [
        { text: "La lliure importació de rails i material de ferro estranger sense pagar aranzels", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "L'obligació d'utilitzar únicament fusta de les forests estatals", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "La prohibició d'invertir capital estranger a les línies del nord", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "El pagament obligatori de taxes als ajuntaments pel pas de trens", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La franquícia aranzelària va permetre importar ferro britànic i francès més barat, privant la siderúrgia espanyola de proveir el ferrocarril."
    },
    {
      type: 'multi',
      question: "[DIFÍCIL] Quins factors van permetre la consolidació de la siderúrgia basca a Biscaia a partir de la dècada de 1880?",
      options: [
        { id: 'k8_5', text: "Abundància de mineral de ferro de gran qualitat i baix contingut en fòsfor", correct: true },
        { id: 'k8_6', text: "Creació de l'eix comercial Bilbao-Cardiff (exportació de ferro i importació de carbó galès)", correct: true },
        { id: 'k8_7', text: "Troballa de grans mines de carbó de coc a les rodalies de Donostia", correct: false },
        { id: 'k8_8', text: "Acumulació de capitals autòctons procedents de l'exportació minera", correct: true }
      ],
      exp: "Biscaia exportava ferro a Anglaterra i feia tornar els vaixells carregats de carbó de coc galès, més econòmic i de millor poder calorífic."
    },
    {
      type: 'slider',
      question: "[DIFÍCIL] Quin any es va aprovar la Llei de Mines que va permetre la desamortització del subsol i l'entrada massiva de capital estranger?",
      minYear: 1850, maxYear: 1880, targetYear: 1868,
      exp: "La Llei de Mines de 1868 va vendre o concedir explotacions a companyies britàniques (Riotinto) i franceses."
    },
    {
      type: 'classic',
      question: "[DIFÍCIL] Quin esdeveniment internacional va provocar la 'Fam del Cotó' a Catalunya entre 1862 i 1865?",
      options: [
        { text: "La Guerra de Secessió dels Estats Units", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "La Guerra de Crimea", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "La Unificació d'Itàlia", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "La Revolució Taiping a la Xina", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "El bloqueig dels ports del sud dels EUA va tallar l'exportació de cotó en floca, encarint la matèria primera i provocant el tancament de fàbriques."
    },

    // --- NIVELL MOLT DIFÍCIL / EXCEL·LÈNCIA PAU ---
    {
      type: 'classic',
      question: "[EXCEL·LÈNCIA PAU] Quina va ser la raó principal de la fallida del model siderúrgic marcat pels Alts Forns de Màlaga a mitjan segle XIX?",
      options: [
        { text: "L'ús de carbó vegetal com a combustible, ineficient i car comparat amb el carbó mineral nord-europeu", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "La manca total de jaciments de mineral de ferro a Andalusia", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "La destrucció de les fàbriques durant la Segona Guerra Carlina", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "La competència directa de les fàbriques de ferro de Madrid", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Màlaga no disposava de carbó mineral pròxim i utilitzava fusta/carbó vegetal, encarint els costos fins a fer inoperables els alts forns."
    },
    {
      type: 'multi',
      question: "[EXCEL·LÈNCIA PAU] Quines característiques tècniques i estructurals van dificultar que el ferrocarril espanyol articulés un mercat nacional eficient al segle XIX?",
      options: [
        { id: 'k8_9', text: "Disseny d'una xarxa radial amb centre a Madrid que aïllava les zones perifèriques més industrials", correct: true },
        { id: 'k8_10', text: "Implantació d'un ample de via (1,67 m) superior a l'estàndard europeu (1,435 m)", correct: true },
        { id: 'k8_11', text: "Prohibició absoluta del transport de mercaderies agràries en trens públics", correct: false },
        { id: 'k8_12', text: "Baixa rendibilitat de les línies per la modesta capacitat de consum de la població agrària", correct: true }
      ],
      exp: "La xarxa radial, l'ample ibèric i la feble demanda de mercaderies van derivar en la crisi financera de 1866 i en un aïllament amb Europa."
    },
    {
      type: 'slider',
      question: "[EXCEL·LÈNCIA PAU] Quina proporció aproximada de la població activa espanyola continuava treballant en el sector agrícola a l'inici del segle XX (vers 1900)?",
      minYear: 40, maxYear: 85, targetYear: 70,
      exp: "Cap al 1900, prop del 70% de la població activa espanyola encara estava vinculada a l'agricultura tradicional."
    },
    {
      type: 'classic',
      question: "[EXCEL·LÈNCIA PAU] Quina mesura legislativa va permetre a les indústries tèxtils catalanes mantenir un monopoli quasi exclusiu del mercat colonial d'Ultramar entre 1891 i 1898?",
      options: [
        { text: "L'Aranzel Proteccionista de Cánovas de 1891", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "La Llei de Bases del Banc d'Espanya de 1874", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "El Tractat de Lliure Comerç amb Anglaterra de 1885", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "La Reial Cèdula de Comerç Indiano de 1833", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "L'Aranzel Cánovas de 1891 va encarir els productes estrangers a Cuba i Filipines, obligant les colònies a comprar teixits catalans."
    }
  ],

  // 3. XARXA DE CONCEPTES I PROTAGONISTES (XAFARDERIA)
  xafarderia: {
    id: "canvis_economics_xarxa",
    title: "La Xarxa de les Transformacions Econòmiques i Socials",
    desc: "Relaciona cada figura o concepte amb el seu impacte en el desenvolupament econòmic.",
    center: "La Revolució Industrial", centerRole: "Transformació Econòmica i Social (1830-1930)", icon: "fa-industry", color: "bg-duoGreen text-white",
    slots: [
      { id: "s1", label: "DESAMORTITZACIÓ CIVIL", relation: "Llei de 1855 que privatitza els béns comunals dels ajuntaments", correct: "Pascual Madoz", icon: "fa-land-mine-on" },
      { id: "s2", label: "PROMOTOR FERROVIARI", relation: "Impulsor del primer ferrocarril Barcelona-Mataró (1848)", correct: "Miquel Biada", icon: "fa-train" },
      { id: "s3", label: "DESAMORTITZACIÓ ECLESIÀSTICA", relation: "Decret de 1836 que ven propietats del clergat regular", correct: "Juan Á. Mendizábal", icon: "fa-coins" },
      { id: "s4", label: "REFORMA MONETÀRIA", relation: "Implantació de la peseta com a moneda estatal (1868)", correct: "Laureà Figuerola", icon: "fa-money-bill-1" },
      { id: "s5", label: "OBRERISME CATALÀ", relation: "Primer gran sindicat que unificava teixidors, filadors i jornalers", correct: "Tres Classes de Vapor", icon: "fa-users" },
      { id: "s6", label: "LITERATURA DE LA FEBRE D'OR", relation: "Autor de la novel·la 'La febre d'or' sobre l'eufòria borsària", correct: "Narcís Oller", icon: "fa-book" }
    ],
    chars: [
      { name: "Pascual Madoz", role: "Ministre Progressista (1855)" },
      { name: "Miquel Biada", role: "Empresari Indià" },
      { name: "Juan Á. Mendizábal", role: "Ministre d'Hisenda (1836)" },
      { name: "Laureà Figuerola", role: "Economista i Ministre" },
      { name: "Tres Classes de Vapor", role: "Sindicat Cotoner (1868)" },
      { name: "Narcís Oller", role: "Escriptor Realista" }
    ]
  },
  // 5. PARELLES DE CONCEPTES (CONECTA AMPLIAT)
  conecta: [
    { id: "c8_1", left: "Desamortització de Mendizábal (1836)", right: "Venda de propietats eclesiàstiques per finançar la guerra carlina i reduir el deute", exp: "Va expropiar els béns del clergat regular." },
    { id: "c8_2", left: "Desamortització de Madoz (1855)", right: "Privatització dels béns comunals dels ajuntaments per finançar el ferrocarril", exp: "Va privatitzar les terres d'aprofitament veïnal." },
    { id: "c8_3", left: "Eix Bilbao - Cardiff", right: "Exportació de ferro biscaí a Anglaterra i retorn de vaixells amb carbó de coc galès", exp: "Base de la consolidació de la siderúrgia basca." },
    { id: "c8_4", left: "Llei de Mines de 1868", right: "Desamortització del subsol que va atorgar concessions a companyies financeres estrangeres", exp: "Va permetre l'explotació intensiva de jaciments com Riotinto." },
    { id: "c8_5", left: "Colònies Industrials", right: "Recintes fabrils als rius amb habitatges, escola i església sota paternalisme patronal", exp: "Model de producció del tèxtil català per aprofitar l'energia hidràulica." },
    { id: "c8_6", left: "La Canadenca (1919)", right: "Vaga general del sector elèctric a Barcelona que va conquerir la jornada de 8 hores", exp: "Fita històrica del sindicalisme de la CNT." }
  ],

  // 6. VERDADER O FALS (VERITAT AMPLIAT)
  veritat: [
    { id: "v8_1", statement: "El ferrocarril espanyol es va construir amb un ample de via idèntic al de la resta d'Europa per afavorir el comerç.", isTrue: false, exp: "Fals! Es va adoptar un ample ibèric (1,67 m) superior a l'europeu (1,435 m)." },
    { id: "v8_2", statement: "La desamortització agrària va aconseguir convertir la majoria dels jornalers espanyols en petits propietaris pròspers.", isTrue: false, exp: "Fals! La terra va ser comprada per nobles i burgesos, augmentant el nombre de jornalers sense terra." },
    { id: "v8_3", statement: "La 'Fam del Cotó' (1862-1865) va ser provocada per la manca de matèria primera durant la Guerra de Secessió nord-americana.", isTrue: true, exp: "Veritat! El bloqueig dels ports del sud dels EUA va encarir el cotó i va paralitzar les fàbriques catalanes." },
    { id: "v8_4", statement: "La Llei de Mines de 1868 va prohibir la inversió de capital estranger en els jaciments miners espanyols.", isTrue: false, exp: "Fals! Va facilitar la compra i explotació de mines a companyies britàniques, franceses i belgues." },
    { id: "v8_5", statement: "La plaga de la fil·loxera va destruir les vinyes catalanes a finals del segle XIX, provocant un fort conflicte pel contracte de rabassa morta.", isTrue: true, exp: "Veritat! L'arribada de la plaga des de França va arruïnar els conreus i va enfrontar rabassaires i propietaris." },
    { id: "v8_6", statement: "La vaga de La Canadenca de 1919 va aconseguir que Espanya fos un dels primers països a aprovar per llei la jornada de 8 hores.", isTrue: true, exp: "Veritat! La gran vaga liderada per la CNT va forçar el govern a decretar la jornada màxima de 8 hores." }
  ],

  // 7. TEXT AMB PARAULA PERDUDES (MOT PERDUT)
  motPerdut: {
    title: "La Llei General de Ferrocarrils de 1855 i el Mercat Interior",
    text: "La Llei de Ferrocarrils de 1855 va dissenyar una xarxa ___ amb centre a Madrid. Per accelerar les obres, l'Estat va concedir a les empreses privades la lliure importació de material de ___ sense pagar aranzels, mesura que va perjudicar la desenvolupament de la ___ nacional.",
    blanks: [
      { id: "m8_1", answer: "radial", options: ["radial", "circular", "perifèrica"] },
      { id: "m8_2", answer: "ferro", options: ["ferro", "cotó", "fusta"] },
      { id: "m8_3", answer: "siderúrgia", options: ["siderúrgia", "agricultura", "química"] }
    ],
    exp: "El traçat radial i la franquícia aranzelària al ferro estranger van marcar el desenvolupament del ferrocarril a Espanya."
  }
},
9: {
  id: 9,
  title: "Capítol 9: El Món en Moviment: Canvis Demogràfics, Urbanització i Nova Societat de Classes (1800-1930)",
  desc: "Banc ampliat de preguntes sobre la transició demogràfica, l'èxode rural, les transformacions urbanístiques de Barcelona, l'emigració a Amèrica i l'estructura de la societat de classes",
  color: "bg-duoPurple",
  available: true,

  // 1. LÍNIA DEL TEMPS COMPLETA I AMPLIADA (13 ESDEVENIMENTS CLAU)
  timeline: [
    { id: "t9_1", text: "Model Demogràfic Antic", year: "1800-1850", icon: "fa-skull-crossbones", exp: "Elevada mortalitat per epidèmies (còlera, tifus) i crisis de subsistència amb natalitat alta." },
    { id: "t9_2", text: "Llei de Llibertat Migratòria", year: "1853", icon: "fa-ship", exp: "Autorització legal per a l'emigració exterior cap a Amèrica (Argentina, Cuba, Brasil)." },
    { id: "t9_3", text: "Epidèmia de Còlera i 1a Vaga General", year: "1854-1855", icon: "fa-biohazard", exp: "Crisi sanitària i paralització industrial a Barcelona per les condicions de vida i les selfactines." },
    { id: "t9_4", text: "Aprovació del Pla Cerdà", year: "1859", icon: "fa-map-location-dot", exp: "Projecte d'ampliació i eixample urbà de Barcelona després de l'enderrocament de les muralles." },
    { id: "t9_5", text: "Arrelament de l'Anarquisme Urbà i Rural", year: "1870", icon: "fa-hand-fist", exp: "Creixement de la consciència de classe entre el proletariat industrial i els jornalers latifundistes." },
    { id: "t9_6", text: "Agregació de Municipis a Barcelona", year: "1897", icon: "fa-city", exp: "Annexió dels municipis del pla (Sant Martí, Gràcia, Sants, Sant Andreu) per absorbir el creixement." },
    { id: "t9_7", text: "Inici de la Transició Demogràfica", year: "1900", icon: "fa-chart-line", exp: "Espanya arriba als 18,6 milions d'habitants amb una esperança de vida mitjana de 34,8 anys." },
    { id: "t9_8", text: "Obertura de la Via Laietana", year: "1907", icon: "fa-road", exp: "Reforma interior del nucli antic de Barcelona per connectar l'Eixample directament amb el port." },
    { id: "t9_9", text: "Acceleració de les Migracions Interiors", year: "1910-1920", icon: "fa-people-pull", exp: "Èxode rural massiu des del centre peninsular cap a Catalunya, Madrid i el País Basc." },
    { id: "t9_10", text: "Vaga de La Canadenca", year: "1919", icon: "fa-bolt", exp: "Vaga del sector elèctric que va conquerir per llei la jornada laboral de 8 hores." },
    { id: "t9_11", text: "Barris de Barraques a Barcelona", year: "1925", icon: "fa-house-crack", exp: "Proliferació de nucli infrahabitatges (Magòria, Montjuïc) per acollir l'onada d'immigrants." },
    { id: "t9_12", text: "Exposició Internacional de 1929", year: "1929", icon: "fa-landmark-flag", exp: "Remodelació urbanística de la muntanya de Montjuïc i gran impuls als transports (metro, tramvia)." },
    { id: "t9_13", text: "Consolidació del Model Modern", year: "1930", icon: "fa-hospital-user", exp: "Població de 23,6 milions, esperança de vida de 50 anys i alfabetització del 70%." }
  ],

  // 2. BANCO KAHOOT AMPLIAT (16 PREGUNTES GRADUADES PER DIFICULTAT)
  kahoot: [
    // --- NIVELL FÀCIL ---
    {
      type: 'classic',
      question: "[FÀCIL] A quins països d'Amèrica llatina van emigrar majoritàriament els ciutadans espanyols a partir de 1853?",
      options: [
        { text: "Argentina, Cuba i Brasil", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Mèxic, Colòmbia i Xile", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Estats Units, Canadà i Perú", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Veneçuela, Equador i Bolívia", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La llibertat migratòria de 1853 i la millora dels transports marítims van canalitzar l'emigració cap a Argentina, Cuba i Brasil."
    },
    {
      type: 'classic',
      question: "[FÀCIL] Quin percentatge aproximat de la població espanyola vivia al medi rural a l'inici del segle XX (1900)?",
      options: [
        { text: "Al voltant del 70%", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "El 30%", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "El 90%", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "El 50%", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Cap al 1900, prop del 70% de la població residia al medi rural, abans del gran èxode cap a les ciutats industrials."
    },
    {
      type: 'slider',
      question: "[FÀCIL] Quants anys d'esperança de vida mitjana s'havien assolit a Espanya l'any 1930 (enfront dels 34,8 anys del 1900)?",
      minYear: 30, maxYear: 65, targetYear: 50,
      exp: "Gràcies a la reducció de la mortalitat infantil i les millores d'higiene urbana, l'esperança de vida va augmentar fins als 50 anys el 1930."
    },
    {
      type: 'classic',
      question: "[FÀCIL] Quin plànol urbanístic es va aprovar l'any 1859 per dissenyar l'ampliació de Barcelona un cop enderrocades les muralles?",
      options: [
        { text: "Pla Cerdà", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Pla Macià", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Pla Haussmann", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Pla Rovira i Trias", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Ildefons Cerdà va dissenyar la trama en quadrícula de l'Eixample de Barcelona."
    },

    // --- NIVELL MITJÀ ---
    {
      type: 'multi',
      question: "[MITJÀ] Quines d'aquestes malalties epidèmiques van frenar el descens de la mortalitat durant el segle XIX a Espanya?",
      options: [
        { id: 'k9_1', text: "Còlera", correct: true },
        { id: 'k9_2', text: "Pesta negra medieval", correct: false },
        { id: 'k9_3', text: "Tifus", correct: true },
        { id: 'k9_4', text: "Tuberculosi", correct: true }
      ],
      exp: "Les epidèmies de còlera, tifus i tuberculosi, unides a les crisis de subsistència, van mantenir alta la mortalitat del segle XIX."
    },
    {
      type: 'classic',
      question: "[MITJÀ] Quin comportament demogràfic va diferenciar Catalunya de la resta de península durant el segle XIX?",
      options: [
        { text: "Va ser la primera regió a iniciar la transició al model demogràfic modern europeu", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Va patir un estancament demogràfic absolut sense cap creixement", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Va registrar la taxa de mortalitat infantil més alta de tot el continent", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Tota la seva població va emigrar massivament cap a Madrid", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Catalunya va seguir abans que la resta de l'Estat les pautes europees gràcies a les seves transformacions agràries i industrials."
    },
    {
      type: 'slider',
      question: "[MITJÀ] Quin percentatge d'alfabetització femenina s'havia après a Espanya l'any 1930 (enfront del 25% del 1900)?",
      minYear: 20, maxYear: 80, targetYear: 50,
      exp: "L'alfabetització de les dones va passar del 25% el 1900 al 50% el 1930."
    },
    {
      type: 'classic',
      question: "[MITJÀ] Quina era la situació laboral de les dones de les classes baixes urbanes que s'incorporaven a les fàbriques?",
      options: [
        { text: "Compaginaven el treball industrial amb les tasques domèstiques a salaris molt inferiors als dels homes", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Tenien accés exclusiu als càrrecs de direcció i gerència fabril", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Estaven exemptes per llei de pagar impostos directes", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Rebien una pensió de jubilació garantida per l'Estat des dels 40 anys", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Les dones treballadores patien una doble jornada laboral (casa i fàbrica) i una bretxa salarial acusada."
    },

    // --- NIVELL DIFÍCIL ---
    {
      type: 'classic',
      question: "[DIFÍCIL] Quin procés territorial va permetre a Barcelona multiplicar la seva població a finals del segle XIX?",
      options: [
        { text: "L'annexió i agregació de municipis del pla com Sant Martí, Gràcia, Sants o Sant Andreu", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "La compra de terrenys a la província de Girona", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "La construcció d'illes artificials davant la costa del Maresme", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "La repatriació forçosa de tots els ciutadans residents a Filipines", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "L'any 1897 es va decretar l'agregació dels antics municipis independents per unificar l'espai urbà."
    },
    {
      type: 'multi',
      question: "[DIFÍCIL] Quines regions o comunitats van presentar un saldo migratori interior clarament positiu durant el primer terç del segle XX?",
      options: [
        { id: 'k9_5', text: "Catalunya", correct: true },
        { id: 'k9_6', text: "Madrid", correct: true },
        { id: 'k9_7', text: "Galícia i Extremadura", correct: false },
        { id: 'k9_8', text: "País Basc", correct: true }
      ],
      exp: "Catalunya, Madrid, el País Basc i la Comunitat Valenciana van rebre els de fluxos de l'èxode rural."
    },
    {
      type: 'slider',
      question: "[DIFÍCIL] En quin any es van iniciar les grans obres d'obertura de la Via Laietana a Barcelona per connectar l'Eixample amb el port?",
      minYear: 1895, maxYear: 1920, targetYear: 1907,
      exp: "Les obres de la Via Laietana van començar el 1907 per reformar la ciutat vella."
    },
    {
      type: 'classic',
      question: "[DIFÍCIL] Quina ocupació feien aproximadament el 90% de les dones de les classes baixes urbanes que no treballaven al sector fabril?",
      options: [
        { text: "El servei domèstic", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "El funcionariat de correus", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "La mestria d'escola pública", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "El comerç ambulant d'antiguitats", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "El servei domèstic constituïa la font d'ocupació majoritària per a les dones jueves de les classes populars urbanes."
    },

    // --- NIVELL MOLT DIFÍCIL / EXCEL·LÈNCIA PAU ---
    {
      type: 'classic',
      question: "[EXCEL·LÈNCIA PAU] Quins factors principals van accelerar la caiguda de la mortalitat urbana entre 1900 i 1930?",
      options: [
        { text: "La millora de la dieta, la canalització d'aigua potable i la construcció de xarxes de clavegueram", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "El descobriment immediat dels antibiòtics sintètics a totes les comarques rurals", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "La prohibició absoluta del consum de carn de porc a les zones industrials", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "La reducció de la feina a tres hores diàries per decret governamental", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Les infraestructures d'higiene pública (aigua clara, clavegueres) van reduir dràsticament les infeccions intestinal."
    },
    {
      type: 'multi',
      question: "[EXCEL·LÈNCIA PAU] Com es va transformar la distribució de la població activa espanyola entre 1900 i 1930?",
      options: [
        { id: 'k9_9', text: "La població agrícola es va reduir del 70% a un 46%", correct: true },
        { id: 'k9_10', text: "Les ciutats de més de 100.000 habitants van passar a acollir el 15% de la població total", correct: true },
        { id: 'k9_11', text: "El 100% de la població activa va passar a treballar a la siderúrgia", correct: false },
        { id: 'k9_12', text: "Va augmentar la demanda de serveis urbans (transports, comunicacions, sanitat)", correct: true }
      ],
      exp: "El primer terç del segle XX va suposar un canvi estructural en la distribució laboral i urbana de l'Estat."
    },
    {
      type: 'classic',
      question: "[EXCEL·LÈNCIA PAU] Quin efecte van tenir les desamortitzacions liberals (Mendizábal i Madoz) sobre la situació social del proletariat rural?",
      options: [
        { text: "Van empitjorar les seves condicions en privatitzar les terres comunals i suprimir els arrendaments tradicionals", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Van convertir automàticament tots els jornalers en petits propietaris rics", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Van erradicar per complet el fenomen del latifundisme al sud de la Península", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Van eliminar l'ús de la moneda als mercats agrícoles tradicionals", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La privatització de comunals va privar la pagesia pobra dels recursos de llenya i conreu lliure, impulsant el radicalisme rural."
    },
    {
      type: 'slider',
      question: "[EXCEL·LÈNCIA PAU] Quina població registrada en milers d'habitants tenia la ciutat de Barcelona l'any 1930 (enfront dels 529 milers del 1900)?",
      minYear: 600, maxYear: 1400, targetYear: 998,
      exp: "L'any 1930, Barcelona fregava ja el milió d'habitants (998.000 hab.), fre fre amb Madrid (948.000 hab.)."
    }
  ],

  // 3. XARXA DE CONCEPTES I PERSONATGES SOCIALS (XAFARDERIA AMPLIADA)
  xafarderia: {
    id: "canvis_demografics_xarxa",
    title: "La Xarxa de les Transformacions Demogràfiques i Urbans",
    desc: "Relaciona cada figura o fenomen amb el seu paper en la configuració de la societat de classes.",
    center: "La Societat de Classes", centerRole: "Estructura Social i Urbanització (1800-1930)", icon: "fa-users-gear", color: "bg-duoPurple text-white",
    slots: [
      { id: "s1", label: "URBANISME DE L'EIXAMPLE", relation: "Enginyer dissenyador de la trama quadrada de Barcelona (1859)", correct: "Ildefons Cerdà", icon: "fa-map" },
      { id: "s2", label: "PINTURA SOCIAL URBANA", relation: "Pintor del modernisme que retrata les desigualtats i la burgesia", correct: "Ramon Casas", icon: "fa-palette" },
      { id: "s3", label: "PINTURA DEL PROLETARIAT", relation: "Artista que plasma els barris de barraques i la pobresa urbana", correct: "Isidre Nonell", icon: "fa-brush" },
      { id: "s4", label: "PEDAGOGIA I ALFABETITZACIÓ", relation: "Fundador de la Institución Libre de Enseñanza (ILE)", correct: "Giner de los Ríos", icon: "fa-graduation-cap" },
      { id: "s5", label: "FEMINISME I DRETS", relation: "Escriptora i defensora de la millora educativa i legal de les dones", correct: "Concepción Arenal", icon: "fa-venus" },
      { id: "s6", label: "REFORMA AGRIANA I REVOLTA", relation: "Líder de les insurreccions de jornalers a Andalusia (1861)", correct: "Pérez del Álamo", icon: "fa-tractor" }
    ],
    chars: [
      { name: "Ildefons Cerdà", role: "Enginyer i Urbanista" },
      { name: "Ramon Casas", role: "Pintor Modernista" },
      { name: "Isidre Nonell", role: "Pintor de la Marginalitat" },
      { name: "Giner de los Ríos", role: "Pedagog i Filòsof" },
      { name: "Concepción Arenal", role: "Pensadora i Jurista" },
      { name: "Pérez del Álamo", role: "Dirigent Jornaler" }
    ]
  },

  // 4. PARELLES DE CONCEPTES (CONECTA AMPLIAT - 8 PARELLES)
  conecta: [
    { id: "c9_1", left: "Transició Demogràfica", right: "Pas progressiu d'un règim de mortalitat/natalitat altes a taxes baixes modernes", exp: "Procés iniciat a Catalunya al s. XIX i a la resta d'Espanya al s. XX." },
    { id: "c9_2", left: "Èxode Rural", right: "Migració massiva de la pagesia des del camp cap a les ciutats industrials", exp: "Va reduir la població activa agrària del 70% al 46% el 1930." },
    { id: "c9_3", left: "Servi Domèstic", right: "Ocupació majoritària (90%) de les dones de classe baixa no fabrils", exp: "Mostra de la jerarquia social i de les poques opcions laborals femenines." },
    { id: "c9_4", left: "Pla Cerdà (1859)", right: "Projecte d'Eixample de Barcelona dissenyat en illa ortogonal", exp: "Va transformar la ciutat un cop enderrocades les muralles militars." },
    { id: "c9_5", left: "Emigració a Ultramar", right: "Sortida de població cap a Argentina, Cuba i Brasil a partir de 1853", exp: "Desencadenada pel desequilibri entre el creixement demogràfic i els recursos." },
    { id: "c9_6", left: "Proletariat Industrial", right: "Nova classe treballadora sotmesa a la disciplina fabril i sous migrats", exp: "Base de l'arrelament del sindicalisme i de l'anarquisme a Catalunya." },
    { id: "c9_7", left: "Via Laietana (1907)", right: "Gran artèria urbana oberta al nucli antic de Barcelona per millorar el trànsit", exp: "Exemple de reforma interior i destrucció de trama medieval." },
    { id: "c9_8", left: "Doble Jornada Laboral", right: "Càrrega de feina domèstica i fabril suportada per les dones treballadores", exp: "Situació de precarietat agregada per la diferència salarial." }
  ],

  // 5. VERDADER O FALS (VERITAT AMPLIAT - 8 DECLARACIONS)
  veritat: [
    { id: "v9_1", statement: "La població espanyola va créixer ràpidament durant el segle XIX al mateix ritme que a Gran Bretanya o Alemanya.", isTrue: false, exp: "Fals! El creixement va ser molt més lent degut a la persistència d'epidèmies i fams." },
    { id: "v9_2", statement: "L'any 1930, l'esperança de vida a Espanya havia augmentat fins als 50 anys d'edat.", isTrue: true, exp: "Veritat! Les millores en aigua potable, clavegueram i alimentació van eleva l'esperança de vida des dels 34,8 anys del 1900." },
    { id: "v9_3", statement: "A l'inici del segle XX (1900), més del 80% de les dones espanyoles sabien llegir i escriure.", isTrue: false, exp: "Fals! L'any 1900 l'alfabetització femenina era de només el 25%." },
    { id: "v9_4", statement: "L'any 1897 es va decretar l'agregació a Barcelona de municipis veïns com Gràcia, Sants o Sant Martí.", isTrue: true, exp: "Veritat! Aquesta mesura va unificar l'àrea urbana de l'Eixample." },
    { id: "v9_5", statement: "Les migracions interiors del primer terç del segle XX van tenir un saldo positiu a regions com Galícia i Extremadura.", isTrue: false, exp: "Fals! Aquestes zones van ser emissores de població; el saldo positiu va ser per a Catalunya, Madrid i País Basc." },
    { id: "v9_6", statement: "La Constitució i les lleis del segle XIX atorgaven a la dona plena igualtat jurídica i independència econòmica respecte al marit.", isTrue: false, exp: "Fals! La dona estava sotmesa legalment a la tutel·la del pare o del marit per a qualsevol decisió." },
    { id: "v9_7", statement: "El primer terç del segle XX va veure la introducció del servei de tramvia, metro i l'enllumenat públic a gas/electricitat a les ciutats.", isTrue: true, exp: "Veritat! Va ser l'etapa de modernització de les infraestructures urbanes." },
    { id: "v9_8", statement: "A Catalunya la taxa de natalitat va descendir abans i més intensivament que a la resta de l'Estat espanyol.", isTrue: true, exp: "Veritat! A causa de la major urbanització i incorporació de la dona al treball fabril." }
  ],

  // 6. TEXT AMB PARAULA PERDUDES (MOT PERDUT)
  motPerdut: {
    title: "La Transició Demogràfica i l'Urbanisme a Catalunya",
    text: "Durant el primer terç del segle XX, Espanya va passar d'una població majoritàriament ___ a un procés d'urbanització accelerat. A Barcelona, l'enderrocament de les muralles va permetre la construcció de l'___ segons el projecte d'Ildefons Cerdà, mentre que l'any 1897 es va produir l'___ de municipis pla com Gràcia o Sant Martí.",
    blanks: [
      { id: "m9_1", answer: "rural", options: ["rural", "industrial", "marítima"] },
      { id: "m9_2", answer: "Eixample", options: ["Eixample", "Port", "Barri Gòtic"] },
      { id: "m9_3", answer: "agregació", options: ["agregació", "venda", "destrucció"] }
    ],
    exp: "L'èxode rural i l'expansió urbanística van transformar Barcelona en la gran metropoli industrial de la Mediterrània."
  }
},
10: {
id: 10,
  title: "Capítol 10: Lluita de Classes: Anarquisme, Socialisme i Primers Feminismes (1840-1923)",
  desc: "Banc de preguntes sobre els orígens del moviment obrer, les diferències entre anarquisme i socialisme, la vaga de les selfactines, la Vaga de La Canadenca, el pistolerisme i la condició de la dona",
  color: "bg-duoRed",
  available: true,

  // 1. LÍNIA DEL TEMPS COMPLETA (14 ESDEVENIMENTS CLAU)
  timeline: [
    { id: "t10_1", text: "Societat de Teixidors de Cotó", year: "1840", icon: "fa-users-gears", exp: "Naixement de la primera associació de socors mutus i protecció obrera a Barcelona." },
    { id: "t10_2", text: "Vaga de les Selfactines i Vaga General", year: "1854-1855", icon: "fa-users-slash", exp: "Protesta contra les filadores mecàniques que va desembocar en la primera vaga general d'Espanya." },
    { id: "t10_3", text: "Sindicat Les Tres Classes de Vapor", year: "1868", icon: "fa-industry", exp: "Creació del gran sindicat cotoner català que unificava teixidors, filadors i jornalers." },
    { id: "t10_4", text: "Congrés Obrer de Barcelona i FRE", year: "1870", icon: "fa-hand-fist", exp: "Fundació de la Federació Regional Espanyola (FRE) de la I Internacional (AIT)." },
    { id: "t10_5", text: "Clandestinitat de la I Internacional", year: "1874", icon: "fa-user-ninja", exp: "I·legalització del moviment obrer pel cop d'Estat de Pavía i inici de la radicalització anarquista." },
    { id: "t10_6", text: "Fundació del PSOE per Pablo Iglesias", year: "1879", icon: "fa-landmark-flag", exp: "Creació del Partit Socialista Obrer Espanyol a Madrid d'orientació marxista." },
    { id: "t10_7", text: "Llei d'Associacions i Fundació UGT", year: "1887-1888", icon: "fa-building-ngo", exp: "Legalització de sindicats i fundació de la Unión General de Trabajadores a Barcelona." },
    { id: "t10_8", text: "1 de Maig i Jornada de 8 Hores", year: "1890", icon: "fa-calendar-day", exp: "Primera celebració de la Diada dels Treballadors per reclamar la jornada laboral de 8 hores." },
    { id: "t10_9", text: "Atemptat del Liceu i Processos de Montjuïc", year: "1893-1896", icon: "fa-bomb", exp: "Atac terrorista de l'Acció Directa i dura repressió militar contra l'anarquisme." },
    { id: "t10_10", text: "Assassinat de Cánovas del Castillo", year: "1897", icon: "fa-skull", exp: "Execució del president del govern per l'anarquista Michele Angiolillo com a venjança de Montjuïc." },
    { id: "t10_11", text: "Solidaritat Obrera i Fundació de la CNT", year: "1907-1910", icon: "fa-hands-holding-circle", exp: "Naixement de la Confederació Nacional del Treball d'orientació anarcosindicalista." },
    { id: "t10_12", text: "Vaga de La Canadenca", year: "1919", icon: "fa-bolt", exp: "Vaga històrica del sector elèctric a Barcelona que va conquerir per llei la jornada laboral de 8 hores." },
    { id: "t10_13", text: "Epoca del Pistolerisme", year: "1919-1923", icon: "fa-gun", exp: "Violència creuada entre el Sindicat Lliure de la patronal, el Sindicat Únic de la CNT i la policia." },
    { id: "t10_14", text: "Assassinat de Salvador Seguí", year: "1923", icon: "fa-person-falling-burst", exp: "Execució del dirigent anarcosindicalista 'El Noi del Sucre' poc abans del cop de Primo de Rivera." }
  ],

  // 2. BANCO KAHOOT GRADUAT PER DIFICULTAT (16 PREGUNTES)
  kahoot: [
    // --- NIVELL FÀCIL ---
    {
      type: 'classic',
      question: "[FÀCIL] Quina organització socialista va fundar Pablo Iglesias a Madrid l'any 1879?",
      options: [
        { text: "PSOE", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "CNT", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "FRE de l'AIT", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Solidaritat Obrera", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Pablo Iglesias va fundar el PSOE el 1879 i posteriorment el sindicat UGT a Barcelona el 1888."
    },
    {
      type: 'classic',
      question: "[FÀCIL] Quin va ser el principal sindicat anarcosindicalista fundat a Barcelona l'any 1910?",
      options: [
        { text: "CNT (Confederació Nacional del Treball)", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "UGT (Unió General de Treballadors)", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Sindicat Lliure", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Les Tres Classes de Vapor", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "La CNT va esdevenir el gran sindicat de masses de la classe treballadora a Catalunya."
    },
    {
      type: 'slider',
      question: "[FÀCIL] Quantes hores màximes de jornada laboral es van aconseguir decretar per llei després de la Vaga de La Canadenca el 1919?",
      minYear: 4, maxYear: 14, targetYear: 8,
      exp: "Espanya va ser un dels primers països del món a establir per llei la jornada laboral de 8 hores."
    },
    {
      type: 'classic',
      question: "[FÀCIL] Com es deia el fenomen d'atemptats i assassinats creuats entre pistolers de la patronal i radicals anarquistes a Barcelona (1919-1923)?",
      options: [
        { text: "Pistolerisme", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Luddisme", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Caciquisme", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Carlisme", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "El pistolerisme va ser l'etapa de violència social extrema organitzada pel Sindicat Lliure i la policia contra la CNT."
    },

    // --- NIVELL MITJÀ ---
    {
      type: 'multi',
      question: "[MITJÀ] Quines característiques definien la condició social i legal de les dones a l'Espanya del segle XIX?",
      options: [
        { id: 'k10_1', text: "Dependència jurídica total del marit o pare per a decisions econòmiques", correct: true },
        { id: 'k10_2', text: "Salaris significativament inferiors als dels homes per la mateixa feina", correct: true },
        { id: 'k10_3', text: "Accés ple al sufragi polític des de la Constitució de 1876", correct: false },
        { id: 'k10_4', text: "Doble jornada laboral compaginant el treball fabril/domèstic amb la casa", correct: true }
      ],
      exp: "Les dones patiment discriminació legal (Codi Civil), bretxa salarial i doble jornada laboral."
    },
    {
      type: 'classic',
      question: "[MITJÀ] Quin nom va rebre la destrucció de màquines filadores a Barcelona l'any 1854 per por a la pèrdua de llocs de treball?",
      options: [
        { text: "Conflicte de les Selfactines", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Motí de les Quintes", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Setmana Tràgica", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Aixecament de la Jamància", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Les selfactines eren filadores automàtiques que requerien menys mà d'obra i van motivar la Vaga General de 1855."
    },
    {
      type: 'slider',
      question: "[MITJÀ] En quin any es va celebrar el Congrés Obrer de Barcelona que va decidir l'adhesió a la I Internacional (AIT) i crear la FRE?",
      minYear: 1860, maxYear: 1885, targetYear: 1870,
      exp: "El Congrés de 1870 va estructurar l'internacionalisme a Espanya amb majoria anarquista."
    },
    {
      type: 'classic',
      question: "[MITJÀ] Quina era la principal diferència estratègica entre l'Anarcosindicalisme i l'Acció Directa (anarco-comunisme)?",
      options: [
        { text: "L'anarcosindicalisme prioritzava la lluita de masses organitzada en sindicats; l'acció directa utilitzava la violència i la propaganda pel fet", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "L'anarcosindicalisme volia presentar-se a les eleccions generals del sistema canovista", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "L'acció directa defensava la restauració del poder absolut de l'Església Catòlica", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Tots dos grups volien fusionar-se immediatament amb el Partit Conservador de Cánovas", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "L'anarcosindicalisme (sindicat de masses, vaga) s'oposava a la via terrorista individual de l'acció directa."
    },

    // --- NIVELL DIFÍCIL ---
    {
      type: 'classic',
      question: "[DIFÍCIL] Quin dirigent anarcosindicalista, conegut com 'El Noi del Sucre', va ser assassinat per pistolers de la patronal el març de 1923?",
      options: [
        { text: "Salvador Seguí", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Francesc Layret", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Anselmo Lorenzo", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Pablo Iglesias", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Salvador Seguí va ser el gran secretari general de la CNT que defensava el sindicalisme negociador i de formació cultural."
    },
    {
      type: 'multi',
      question: "[DIFÍCIL] Quins fets violents de la dècada de 1890 van desencadenar els Processos de Montjuïc i la Llei Antiterrorista?",
      options: [
        { id: 'k10_5', text: "L'atemptat contra el general Martínez Campos a la Gran Via (1893)", correct: true },
        { id: 'k10_6', text: "La bomba del Gran Teatre del Liceu llançada per Santiago Salvador (1893)", correct: true },
        { id: 'k10_7', text: "L'assassinat del rei Alfons XII al Palau Reial", correct: false },
        { id: 'k10_8', text: "La bomba contra la processó del Corpus Christi al carrer Canvis Nous (1896)", correct: true }
      ],
      exp: "Aquests atemptats van provocar una repressió indisriminada a Montjuïc contra tot el moviment obrer català."
    },
    {
      type: 'slider',
      question: "[DIFÍCIL] Quin any va tenir lloc la Vaga de La Canadenca que va paralitzar l'electricitat i l'aigua de Barcelona durant 44 dies?",
      minYear: 1910, maxYear: 1925, targetYear: 1919,
      exp: "La vaga de 1919 a la companyia Riegos y Fuerzas del Ebro (La Canadenca) va ser un model d'organització sindical."
    },
    {
      type: 'classic',
      question: "[DIFÍCIL] Quina dirigent anarquista i feminista va destacar a Barcelona per l'organització de les dones treballadores i la revista 'El Productor'?",
      options: [
        { text: "Teresa Claramunt", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Concepción Arenal", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Federica Montseny", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Emilia Pardo Bazán", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Teresa Claramunt va ser una de les pioneres de l'anarcofeminisme i de la vaga de teixidores a Sabadell."
    },

    // --- NIVELL MOLT DIFÍCIL / EXCEL·LÈNCIA PAU ---
    {
      type: 'classic',
      question: "[EXCEL·LÈNCIA PAU] Quin advocat laboralista i polític republicà va ser assassinat el 1920 quan anava a defensar els dirigents de la CNT detinguts?",
      options: [
        { text: "Francesc Layret", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Alejandro Lerroux", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Lluís Companys", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Eduardo Dato", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Francesc Layret, defensor acèrrim dels drets dels treballadors, va ser afusellat per pistolers del Sindicat Lliure."
    },
    {
      type: 'multi',
      question: "[EXCEL·LÈNCIA PAU] Quins factors principals van diferenciar la implantació territorial del Socialisme (PSOE/UGT) i de l'Anarquisme (CNT/FRE) a Espanya?",
      options: [
        { id: 'k10_9', text: "El Socialisme va tenir el seu nucli fort a Madrid, Biscaia i Astúries", correct: true },
        { id: 'k10_10', text: "L'Anarquisme va predominar clarament entre el proletariat industrial català i els jornalers andalusos", correct: true },
        { id: 'k10_11', text: "L'Anarquisme va participar activament en totes les eleccions del tornisme canovista", correct: false },
        { id: 'k10_12', text: "El Socialisme defensava la creació d'un partit polític de classe per conquerir el poder de l'Estat", correct: true }
      ],
      exp: "El socialisme seguia la via marxista (partit i acció política) mentre l'anarquisme rebutjava l'Estat i l'electoralisme."
    },
    {
      type: 'slider',
      question: "[EXCEL·LÈNCIA PAU] Quin any va aprovar el govern la Llei de la Cadena i la Llei de Fugues utilitzada per la policia per executar sumaríssimament els anarquistes detinguts?",
      minYear: 1915, maxYear: 1925, targetYear: 1921,
      exp: "La Llei de Fugues de 1921 permetia a la policia disparar als detinguts al·legant que intentaven fugir."
    },
    {
      type: 'classic',
      question: "[EXCEL·LÈNCIA PAU] Quin paper van tenir les Cases del Poble creades pel PSOE des de la dècada de 1890?",
      options: [
        { text: "Eren seus d'agrupació política, ateneus d'instrucció laica, alfabetització i cooperativa per als obrers", color: "bg-duoGreen hover:bg-green-600 border-duoGreenDark text-white", correct: true },
        { text: "Eren convents religiosos destinats a acollir capellans sense parròquia", color: "bg-duoBlue hover:bg-blue-600 border-duoBlueDark text-white", correct: false },
        { text: "Eren oficines de recaptació d'impostos de la Hisenda estatal", color: "bg-duoRed hover:bg-red-600 border-duoRedDark text-white", correct: false },
        { text: "Eren casernes militars per al reclutament de quintes de guerra", color: "bg-duoYellow hover:bg-amber-500 border-duoYellowDark text-slate-900", correct: false }
      ],
      exp: "Les Cases del Poble van complir una tasca essencial d'alfabetització, formació cultural i cohesió social obrera."
    }
  ],

  // 3. XARXA DE CONCEPTES I PERSONATGES (XAFARDERIA AMPLIADA)
  xafarderia: {
    id: "moviment_obrer_xarxa",
    title: "La Xarxa dels Límits i Victòries de la Lluita Obrera",
    desc: "Relaciona cada figura amb la seva aportació a la història del moviment sindical i feminista.",
    center: "El Moviment Obrer", centerRole: "Lluita de Classes i Emancipació (1840-1923)", icon: "fa-hand-fist", color: "bg-duoRed text-white",
    slots: [
      { id: "s1", label: "FUNDADOR DEL SOCIALISME", relation: "Fundador del PSOE (1879) i del sindicat UGT (1888)", correct: "Pablo Iglesias", icon: "fa-landmark-flag" },
      { id: "s2", label: "ANARCOSINDICALISME CATALÀ", relation: "Secretari general de la CNT i líder de La Canadenca", correct: "Salvador Seguí", icon: "fa-users" },
      { id: "s3", label: "PIONERA ANARCOFEMINISTA", relation: "Líder obrera, teixidora i organitzadora de vagues femenines", correct: "Teresa Claramunt", icon: "fa-venus" },
      { id: "s4", label: "ADVOCAT DELS TREBALLADORS", relation: "Advocat republicà assassinat pel pistolerisme el 1920", correct: "Francesc Layret", icon: "fa-scale-balanced" },
      { id: "s5", label: "PROPAGANDISTA INTERNACIONAL", relation: "Enviat de Bakunin que va introduir l'anarquisme a Espanya (1868)", correct: "Giuseppe Fanelli", icon: "fa-globe" },
      { id: "s6", label: "PENSADORA SOCIAL I DRETS", relation: "Jurista i visitadora de presons defensora dels drets de la dona", correct: "Concepción Arenal", icon: "fa-book-open" }
    ],
    chars: [
      { name: "Pablo Iglesias", role: "Dirigent Socialista" },
      { name: "Salvador Seguí", role: "Dirigent Anarcosindicalista" },
      { name: "Teresa Claramunt", role: "Líder Anarcofeminista" },
      { name: "Francesc Layret", role: "Advocat Laboralista" },
      { name: "Giuseppe Fanelli", role: "Anarquista Italià" },
      { name: "Concepción Arenal", role: "Penitenciarista i Pensadora" }
    ]
  },

  // 4. PARELLES DE CONCEPTES (CONECTA AMPLIAT - 8 PARELLES)
  conecta: [
    { id: "c10_1", left: "Les Tres Classes de Vapor (1868)", right: "Gran sindicat del tèxtil català que unificava teixidors, filadors i jornalers", exp: "Exemple de la primera consolidació sindical sectorial a Barcelona." },
    { id: "c10_2", left: "Acció Directa (Propaganda pel fet)", right: "Estratègia terrorista individual (bombes, atemptats) de l'anarco-comunisme", exp: "Va provocar els atemptats del Liceu, Corpus i assassinats de polítics." },
    { id: "c10_3", left: "Vaga de La Canadenca (1919)", right: "Protesta del sector elèctric que va conquerir per llei la jornada de 8 hores", exp: "Gran victòria organitzativa de la CNT a Catalunya." },
    { id: "c10_4", left: "Sindicat Lliure", right: "Organització finançada per la patronal per assassinar dirigents de la CNT", exp: "Protagonista de la violència del Pistolerisme a Barcelona." },
    { id: "c10_5", left: "Cases del Poble", right: "Ateneus d'instrucció, alfabetització i cooperativa del PSOE", exp: "Centres de trobada i cultura per a la classe treballadora." },
    { id: "c10_6", left: "Processos de Montjuïc (1896)", right: "Judici militar i execució d'anarquistes després de la bomba del Corpus", exp: "Desencadenà l'assassinat de Cánovas del Castillo el 1897." },
    { id: "c10_7", left: "Llicència Marital", right: "Permís legal del marit indispensable perquè la dona pugués treballar o comerciar", exp: "Exemple de la submissió jurídica femenina al Codi Civil de 1889." },
    { id: "c10_8", left: "Llei de Fugues (1921)", right: "Mecanisme policial per afusellar detinguts simulant un intent d'evasió", exp: "Eina de repressió estatal durant el pistolerisme." }
  ],

  // 5. VERDADER O FALS (VERITAT AMPLIAT - 8 DECLARACIONS)
  veritat: [
    { id: "v10_1", statement: "La Vaga de les Selfactines de 1854 va ser provocada per la introducció de filadores mecàniques.", isTrue: true, exp: "Exacte! Els obrers temien perdre llocs de feina per l'automatització." },
    { id: "v10_2", statement: "El PSOE i la UGT van ser fundats originàriament a la ciutat de Barcelona.", isTrue: false, exp: "Fals! El PSOE es va fundar a Madrid (1879), tot i que la UGT sí que va néixer a Barcelona (1888)." },
    { id: "v10_3", statement: "Espanya va ser un dels primers països del món a decretar per llei la jornada màxima de 8 hores el 1919.", isTrue: true, exp: "Veritat! Després de la triumphant Vaga de La Canadenca dirigida per la CNT." },
    { id: "v10_4", statement: "L'anarquisme va ser el corrent sindical majoritari entre els treballadors industrials de Madrid i Biscaia.", isTrue: false, exp: "Fals! En aquestes zones va predominar el socialisme (PSOE/UGT); l'anarquisme dominava a Catalunya i Andalusia." },
    { id: "v10_5", statement: "El Codi Civil de 1889 atorgava a les dones casades plena autonomia per administrar el seu patrimoni.", isTrue: false, exp: "Fals! La dona necessitava la llicència marital del marit per a qualsevol gestió econòmica." },
    { id: "v10_6", statement: "Salvador Seguí ('El Noi del Sucre') defensava la necessitat d'alfabetitzar i formar culturalment els obrers abans de la revolució.", isTrue: true, exp: "Veritat! Seguí considerava la cultura i l'educació eines indispensables d'emancipació." },
    { id: "v10_7", statement: "El Sindicat Lliure era una organització revolucionària d'estricta ideologia marxista.", isTrue: false, exp: "Fals! Era un grup de xoc pistolers finançat per la patronal i la policia contra la CNT." },
    { id: "v10_8", statement: "La Llei d'Associacions de 1887 va permetre la legalització dels sindicats i partits obrers durant el govern liberal de Sagasta.", isTrue: true, exp: "Veritat! Aquesta llei va treure el moviment obrer de la clandestinitat." }
  ],

  // 6. TEXT AMB PARAULA PERDUDES (MOT PERDUT)
  motPerdut: {
    title: "Anarquisme, Socialisme i la Jornada de 8 Hores",
    text: "El moviment obrer espanyol es va dividir entre el corrent marxista o ___, que va fundar el PSOE i la UGT, i el corrent ___, que va crear la CNT a Barcelona. L'any 1919, la gran Vaga de ___ va aconseguir conquerir per llei la jornada laboral de ___ hores.",
    blanks: [
      { id: "m10_1", answer: "socialista", options: ["socialista", "carlista", "absolutista"] },
      { id: "m10_2", answer: "anarquista", options: ["anarquista", "monàrquic", "militar"] },
      { id: "m10_3", answer: "La Canadenca", options: ["La Canadenca", "les Selfactines", "la Jamància"] },
      { id: "m10_4", answer: "8", options: ["8", "12", "14"] }
    ],
    exp: "La divisió ideològica entre anarquistes i socialistes va marcar la història sindical fins a la II República."
  }
},
 };
 
 // Funció d'extracció d'elements aleatoris
 function getRandomItems(array, count) {
   if (!array || array.length === 0) return [];
   const shuffled = [...array].sort(() => Math.random() - 0.5);
   return count ? shuffled.slice(0, count) : shuffled;
 }
 
 // Interfície pública accessible globalment
 window.QuestionBank = {
   getChapter: function(chapterId) {
     return CHAPTER_DATA[chapterId] || null;
   },
   getTimeline: function(chapterId, count = 5) {
     const chap = CHAPTER_DATA[chapterId];
     return chap ? getRandomItems(chap.timeline, count) : [];
   },
   getKahoot: function(chapterId, count = 3) {
     const chap = CHAPTER_DATA[chapterId];
     return chap ? getRandomItems(chap.kahoot, count) : [];
   },
   getXafarderia: function(chapterId) {
     const chap = CHAPTER_DATA[chapterId];
     return chap ? chap.xafarderia : null;
   },
   getBOE: function(chapterId, count = 2) {
     const chap = CHAPTER_DATA[chapterId];
     return chap ? getRandomItems(chap.boe, count) : [];
   },
   getConecta: function(chapterId, count = 4) {
     const chap = CHAPTER_DATA[chapterId];
     return chap ? getRandomItems(chap.conecta, count) : [];
   },
   getVeritat: function(chapterId, count = 3) {
     const chap = CHAPTER_DATA[chapterId];
     return chap ? getRandomItems(chap.veritat, count) : [];
   },
   getMotPerdut: function(chapterId) {
     const chap = CHAPTER_DATA[chapterId];
     return chap ? chap.motPerdut : null;
   },
   getRandomItems: getRandomItems,
   CHAPTER_DATA: CHAPTER_DATA
 };
