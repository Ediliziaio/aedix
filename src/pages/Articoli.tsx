import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import TiltCard from "@/components/TiltCard";
import SEO from "@/components/SEO";
import { articleTopics } from "@/data/articleTopics";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

const categories = ["Tutti", "Enterprise", "AI", "PMI", "Automazione", "Marketing", "Strategia"];

const articles = [
  {
    "title": "Assistente AI lento: come misurare il tempo di risposta che conta davvero",
    "category": "Automazione",
    "date": "23 Dic 2026",
    "readTime": "13 min",
    "image": "https://www.aedix.it/images/articoli/assistente-ai-lento-misurare-tempo-risposta-p95.webp",
    "imageAlt": "Cronometro digitale accanto alla tastiera e alla schermata sfocata di una chat su un portatile.",
    "slug": "assistente-ai-lento-misurare-tempo-risposta-p95",
    "excerpt": "Misura prima risposta utile, completamento, p50, p95 ed errori di un assistente AI con due prove dimostrative e criteri di qualità."
  },
  {
    "title": "Assistente AI aziendale: come verificare che ogni ruolo veda solo i documenti autorizzati",
    "category": "Automazione",
    "date": "23 Dic 2026",
    "readTime": "13 min",
    "image": "https://www.aedix.it/images/articoli/assistente-ai-permessi-documenti-ruoli.webp",
    "imageAlt": "Un armadietto metallico aperto con una cartellina e uno chiuso accanto a una chiave.",
    "slug": "assistente-ai-permessi-documenti-ruoli",
    "excerpt": "Collauda i permessi documentali di un assistente AI con due ruoli, quattro documenti fittizi, la stessa domanda e una prova di revoca."
  },
  {
    "title": "Automazione AI: quante eccezioni riesce a chiudere il revisore entro la scadenza?",
    "category": "Automazione",
    "date": "22 Dic 2026",
    "readTime": "12 min",
    "image": "https://www.aedix.it/images/articoli/automazione-ai-capacita-revisore-eccezioni-scadenza.webp",
    "imageAlt": "Una mano si avvicina a un orologio da tavolo, con due schede di lavoro e un portatile chiuso.",
    "slug": "automazione-ai-capacita-revisore-eccezioni-scadenza",
    "excerpt": "Calcola se il revisore autorizzato riesce a chiudere le eccezioni prima della scadenza, con un esempio di 20 pratiche e 75 minuti disponibili."
  },
  {
    "title": "Assistente AI aziendale: ricerca senza risultati o fonte non raggiungibile?",
    "category": "Automazione",
    "date": "22 Dic 2026",
    "readTime": "12 min",
    "image": "https://www.aedix.it/images/articoli/assistente-ai-ricerca-vuota-fonte-indisponibile.webp",
    "imageAlt": "Tre vaschette portadocumenti, una vuota, una coperta e una con un foglio e una lente.",
    "slug": "assistente-ai-ricerca-vuota-fonte-indisponibile",
    "excerpt": "Distingui una ricerca vuota da un archivio non raggiungibile e da una risposta non sostenuta: quattro prove e indicazioni per progettare la schermata."
  },
  {
    "title": "Tabelle PDF su più pagine con AI: quando unire le righe?",
    "category": "Automazione",
    "date": "21 Dic 2026",
    "readTime": "10 min",
    "image": "https://www.aedix.it/images/articoli/tabelle-pdf-piu-pagine-ai-verifica-righe.webp",
    "imageAlt": "Due pagine affiancate e una matita che indica il punto di passaggio di una riga.",
    "slug": "tabelle-pdf-piu-pagine-ai-verifica-righe",
    "excerpt": "Controlla se una tabella PDF continua davvero, escludi riporti e totali e conserva i riferimenti alle pagine prima di importare le righe."
  },
  {
    "title": "Approvazione di un’azione AI: quando va chiesta di nuovo?",
    "category": "Automazione",
    "date": "21 Dic 2026",
    "readTime": "10 min",
    "image": "https://www.aedix.it/images/articoli/approvazione-azione-ai-quando-chiederla-di-nuovo.webp",
    "imageAlt": "Cartoncini sovrapposti, separati da una linguetta arancione, accanto a un timbro.",
    "slug": "approvazione-azione-ai-quando-chiederla-di-nuovo",
    "excerpt": "Un’azione AI è stata approvata, ma nel frattempo cambiano importo, sede o permessi. Quali modifiche richiedono un nuovo via libera, con sei casi di prova."
  },
  {
    "slug": "passaggio-chatbot-ai-operatore-presa-in-carico",
    "title": "Dal chatbot AI all’operatore: quando la pratica è davvero presa in carico?",
    "category": "Automazione",
    "date": "20 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/passaggio-chatbot-ai-operatore-presa-in-carico.webp",
    "imageAlt": "Due persone afferrano la stessa cartellina mentre se la passano tra due scrivanie.",
    "excerpt": "Un passaggio richiesto, una pratica in coda e un operatore che la accetta sono tre eventi distinti. Ecco come verificarli."
  },
  {
    "slug": "ai-importare-date-importi-formati-locali",
    "title": "AI e importazione dati: come verificare date e importi con formati diversi",
    "category": "Automazione",
    "date": "19 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/ai-importare-date-importi-formati-locali.webp",
    "imageAlt": "Due ruote a dischi di rame e smalto in ordine invertito, separate da una striscia di carta.",
    "excerpt": "Date e importi possono essere trascritti bene e interpretati male. Un test su sei righe per controllare i formati locali prima dell’importazione."
  },
  {
    "slug": "cache-risposte-ai-quando-riusare",
    "title": "Cache delle risposte AI: quando puoi riusare una risposta?",
    "category": "Automazione",
    "date": "19 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/cache-risposte-ai-quando-riusare.webp",
    "imageAlt": "Una mano solleva una scheda con linguetta color ruggine da un archivio metallico, accanto a una scheda chiara.",
    "excerpt": "Domande simili non bastano per riusare una risposta AI. Verifica contesto, versione delle fonti e dati aggiornati con un test su 40 richieste fittizie."
  },
  {
    "slug": "schede-prodotto-ai-varianti-catalogo",
    "title": "Come usare l’AI per le schede prodotto senza confondere le varianti",
    "category": "Automazione",
    "date": "18 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/schede-prodotto-ai-varianti-catalogo.webp",
    "imageAlt": "Tre zaini di tela in verde oliva e blu, in due diverse dimensioni.",
    "excerpt": "Come controllare descrizioni AI, SKU, foto e pagina della variante prima di pubblicare schede prodotto: un test ripetibile su sei articoli fittizi."
  },
  {
    "slug": "revisione-umana-ai-suggerimento-prima-dopo",
    "title": "Revisione umana dell’AI: mostrare il suggerimento prima o dopo?",
    "category": "Automazione",
    "date": "18 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/revisione-umana-ai-suggerimento-prima-dopo.webp",
    "imageAlt": "Una revisora confronta documenti e appunti davanti a un portatile in ufficio.",
    "excerpt": "Mostrare subito il suggerimento o raccogliere un primo giudizio? Confronta errori accettati, decisioni corrette e tempi con una prova aziendale."
  },
  {
    "slug": "kpi-flusso-ai-confronto-mix-pratiche",
    "title": "KPI di un flusso AI in calo: come confrontare lo stesso mix di pratiche",
    "category": "Automazione",
    "date": "17 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/kpi-flusso-ai-confronto-mix-pratiche.webp",
    "imageAlt": "Cronometro e due pile di cartelline su un tavolo di lavoro.",
    "excerpt": "Le consegne puntuali possono diminuire anche se ogni classe migliora. Confronta risultati effettivi e risultati a mix fisso prima di cambiare il modello o assegnare più capacità."
  },
  {
    "slug": "cambiare-fornitore-ai-prova-ripristino",
    "title": "Cambiare fornitore AI: come provare il ripristino prima della migrazione",
    "category": "Automazione",
    "date": "17 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/cambiare-fornitore-ai-prova-ripristino.webp",
    "imageAlt": "Unità di archiviazione e cartelline accanto a un portatile su una scrivania",
    "excerpt": "Come provare un export prima di cambiare fornitore AI: allegati, cronologia, permessi e un esempio su 24 pratiche sintetiche."
  },
  {
    "slug": "ai-batch-o-risposta-immediata",
    "title": "AI in batch o risposta immediata? Come scegliere per un flusso aziendale",
    "category": "Automazione",
    "date": "16 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/ai-batch-o-risposta-immediata.webp",
    "imageAlt": "Cartelline di carta in un vassoio e un portatile chiuso su una scrivania",
    "excerpt": "Risposta immediata, coda o batch AI? Scegli in base alla scadenza, con un esempio di 600 schede, esiti parziali e controlli prima della consegna."
  },
  {
    "slug": "output-json-ai-campi-mancanti-aggiornare-record",
    "title": "Output JSON dell’AI: campi mancanti, null e zero nel gestionale",
    "category": "Automazione",
    "date": "16 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/output-json-ai-campi-mancanti-aggiornare-record.webp",
    "imageAlt": "Schede cartacee in fila con uno spazio vuoto su un tavolo di lavoro",
    "excerpt": "Come distinguere assenza, null e zero negli output JSON dell’AI, prima di aggiornare il gestionale. Un test ripetibile su dodici operazioni simulate."
  },
  {
    "slug": "assistente-ai-procedure-aziendali-verifica-fonti",
    "title": "Assistente AI per procedure aziendali: come verificare le fonti",
    "category": "Automazione",
    "date": "15 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/assistente-ai-procedure-aziendali-verifica-fonti.webp",
    "imageAlt": "Raccoglitori d’archivio con una cartellina verde estratta sul ripiano",
    "excerpt": "Come collaudare un assistente AI per procedure aziendali: revisione applicabile, citazioni verificabili e risposte prudenti. Esempio pratico con 20 domande."
  },
  {
    "slug": "trascrizione-ai-verbali-aziendali",
    "title": "Trascrizione AI per verbali aziendali: come valutarla",
    "category": "Automazione",
    "date": "14 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/trascrizione-ai-verbali-aziendali.webp",
    "imageAlt": "Microfono da riunione su un tavolo con appunti e un portatile",
    "excerpt": "Come testare la trascrizione AI per verbali aziendali: parole, impegni, responsabilità e tempo di revisione. Esempio verificabile su otto riunioni simulate."
  },
  {
    "slug": "estrarre-dati-pdf-ai-gestionale",
    "title": "Estrarre dati dai PDF con l’AI prima di importarli nel gestionale",
    "category": "Automazione",
    "date": "14 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/estrarre-dati-pdf-ai-gestionale.webp",
    "imageAlt": "Una persona controlla un ordine stampato accanto al portatile in un ufficio",
    "excerpt": "Come verificare campi, pagina fonte e soglie prima di importare dati da PDF nel gestionale. Esempio con 40 documenti fittizi."
  },
  {
    "slug": "flussi-ai-evitare-azioni-doppie",
    "title": "Come evitare azioni doppie quando un flusso AI riprova",
    "category": "Automazione",
    "date": "13 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/flussi-ai-evitare-azioni-doppie.webp",
    "imageAlt": "Due documenti di lavoro accanto a un unico collo in un ufficio logistico",
    "excerpt": "Come usare un identificativo stabile e verificare gli esiti prima di riprovare un’azione con l’AI. Esempio: otto tentativi per cinque ritiri."
  },
  {
    "slug": "aggiornare-modello-ai-test-regressione",
    "title": "Aggiornare un modello AI: come testare le regressioni",
    "category": "Automazione",
    "date": "13 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/aggiornare-modello-ai-test-regressione.webp",
    "imageAlt": "Mani che confrontano due documenti su un tavolo da lavoro in un ufficio",
    "excerpt": "Confronta due versioni di un modello AI sulle stesse richieste. Una prova con 80 casi mostra quando un punteggio migliore non basta per il rilascio."
  },
  {
    "slug": "costo-flusso-ai-per-pratica-conclusa",
    "title": "Costo di un flusso AI: come misurarlo per pratica conclusa",
    "excerpt": "Confronta il costo di due flussi AI sulle pratiche concluse in tempo: un esempio con 120 schede, ripetizioni, controlli umani e calcoli replicabili.",
    "category": "AI",
    "date": "12 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/costo-flusso-ai-per-pratica-conclusa.webp",
    "imageAlt": "Tecnico alla scrivania con portatile e schede prodotto in un piccolo ufficio industriale"
  },
  {
    "slug": "smistare-ticket-ai-test-prima-attivazione",
    "title": "Smistare i ticket con l’AI: come testare il flusso prima di attivarlo",
    "excerpt": "Come collaudare lo smistamento dei ticket con l’AI: 40 casi fittizi, criteri di revisione umana e tre misure prima dell’attivazione.",
    "category": "Automazione",
    "date": "12 Dic 2026",
    "readTime": "11 min",
    "image": "https://www.aedix.it/images/articoli/smistare-ticket-ai-test-prima-attivazione.webp",
    "imageAlt": "Cuffie da assistenza accanto a uno schermo e a un taccuino blu"
  },
  {
    slug: "ai-act-agosto-2026-cosa-e-cambiato-davvero",
    title: "AI Act: cosa è cambiato davvero il 2 agosto 2026 (e cosa è stato rinviato)",
    excerpt: "Il Digital Omnibus ha riscritto il calendario poche settimane prima della scadenza. Cosa è scattato davvero, cosa slitta al 2027 e al 2028, e perché leggere 'rinviato' come 'non devo fare niente' è un errore costoso.",
    category: "Strategia",
    date: "8 Ago 2026",
    readTime: "11 min",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "incentivi-ai-imprese-italiane-2026-guida",
    title: "Incentivi AI per le imprese italiane nel 2026: iperammortamento, voucher e cosa è cambiato",
    excerpt: "Transizione 5.0 chiusa ai nuovi progetti, iperammortamento al suo posto, Voucher Doppia Transizione da 150 milioni con scadenze decise dalle singole Camere. Quale spesa AI è davvero agevolabile.",
    category: "PMI",
    date: "8 Ago 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "consulenza-intelligenza-artificiale-guida",
    title: "Consulenza intelligenza artificiale: cosa fa un consulente AI, costi e come sceglierlo nel 2026",
    excerpt: "Il mercato della consulenza AI è spaccato in due: chi consegna slide e chi consegna sistemi funzionanti. Cosa fa un consulente serio, le fasce di prezzo reali, quando serve davvero e i 5 criteri per sceglierlo.",
    category: "Strategia",
    date: "4 Ago 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1552664688-cf412ec27db2?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "intelligenza-artificiale-in-azienda-esempi",
    title: "Intelligenza artificiale in azienda: 12 esempi concreti che funzionano nel 2026",
    excerpt: "Dalla risposta ai lead 24/7 al controllo margini in tempo reale: 12 applicazioni AI in produzione oggi nelle aziende italiane, con risultati tipici e le 3 regole che separano i sistemi veri dai giocattoli.",
    category: "AI",
    date: "4 Ago 2026",
    readTime: "13 min",
    image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "come-implementare-intelligenza-artificiale-azienda",
    title: "Come implementare l'intelligenza artificiale in azienda: la guida passo passo 2026",
    excerpt: "I 6 passi che separano i progetti AI che vanno in produzione da quelli che muoiono in demo: processo prima della tecnologia, baseline, architettura ibrida, pilota con le persone a bordo e misura continua.",
    category: "Strategia",
    date: "3 Ago 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "quanto-costa-sviluppare-software-ai",
    title: "Quanto costa sviluppare un software AI nel 2026: prezzi reali per aziende italiane",
    excerpt: "Da 5.000 euro per un agente AI a oltre 200.000 per un SaaS completo: le fasce di costo reali del mercato italiano, le voci che i preventivi nascondono e i 4 segnali d'allarme per riconoscere un'offerta gonfiata.",
    category: "Strategia",
    date: "4 Ago 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "sviluppare-saas-ai-mvp-prodotto",
    title: "Sviluppare un SaaS con AI: da MVP a prodotto che scala, la guida completa",
    excerpt: "Validare prima di costruire, un MVP minimo ma vendibile, l'architettura ibrida che regge la produzione e i costi veri a 24 mesi. La guida di chi i SaaS li sviluppa e li gestisce ogni giorno.",
    category: "AI",
    date: "3 Ago 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "sistema-ai-ibrido-cose-e-come-funziona",
    title: "Sistema AI ibrido: cos'è, come funziona e perché le aziende lo scelgono nel 2026",
    excerpt: "Il 95% dei pilot di AI generativa non produce impatto sul conto economico. La soluzione non è un modello più grande: è un'architettura migliore. Definizione, tre strati, costi e ROI dei sistemi AI ibridi.",
    category: "AI",
    date: "16 Lug 2026",
    readTime: "13 min",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "human-in-the-loop-guida-aziende",
    title: "Human-in-the-loop: cosa significa e perché l'AI in azienda ha bisogno di supervisione umana",
    excerpt: "L'AI esegue, le persone garantiscono. Cosa significa human-in-the-loop in pratica: i tre pattern operativi, l'obbligo dell'articolo 14 dell'AI Act, e come progettare il controllo senza rallentare i processi.",
    category: "Strategia",
    date: "15 Lug 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "rag-retrieval-augmented-generation-spiegato",
    title: "RAG aziendale nel 2027: dati, fonti e controlli prima di partire",
    excerpt: "Come valutare un RAG aziendale nel 2027: fonti aggiornate, permessi, citazioni e prove concrete. Con una scheda CSV gratuita per confrontare il progetto e il fornitore.",
    category: "AI",
    date: "14 Lug 2026",
    readTime: "14 min",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ai-grandi-aziende-italia-2026",
    title: "AI per grandi aziende in Italia: governance, ROI e scalabilità nel 2026",
    excerpt: "Il mercato AI italiano ha superato 1,2 miliardi, ma solo 1 progetto enterprise su 3 supera il pilota. La differenza tra chi scala e chi no non è la tecnologia: è la governance.",
    category: "Enterprise",
    date: "8 Lug 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "enterprise-ai-build-vs-buy-2026",
    title: "AI enterprise nel 2027: sviluppare o acquistare la soluzione?",
    excerpt: "Confronta sviluppo e prodotti AI con requisiti verificabili, costi complessivi, prove pilota e una scheda di decisione per il 2027.",
    category: "Enterprise",
    date: "5 Lug 2026",
    readTime: "14 min",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ai-act-grandi-imprese-governance-2026",
    title: "AI Act per grandi imprese: come strutturare la governance della compliance",
    excerpt: "Per una grande impresa l'AI Act non è una checklist: è un sistema di governance da mantenere. Mappatura, risk management, ruoli, shadow AI e integrazione con il GDPR.",
    category: "Enterprise",
    date: "2 Lug 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "piano-nazionale-ai-italia-miliardo-pmi",
    title: "Italia AI: il piano nazionale da 1 miliardo e cosa cambia per le PMI",
    excerpt: "L'Italia investe 1 miliardo in intelligenza artificiale. Fondi, incentivi fiscali e hub regionali: cosa possono ottenere concretamente le PMI italiane dal piano nazionale AI.",
    category: "PMI",
    date: "18 Giu 2026",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "claude-gpt-gemini-quale-ai-scegliere-azienda-2026",
    title: "Claude, GPT-4o, Gemini 2.0: quale AI scegliere per la tua azienda",
    excerpt: "Confronto tecnico e pratico tra i 3 modelli AI dominanti del 2026. Prezzi, capacità, privacy, integrazione: quale conviene per ogni tipo di PMI italiana.",
    category: "AI",
    date: "15 Giu 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "caso-studio-impresa-edile-200-lead-ai",
    title: "Da 0 a 200 lead al mese: caso studio di un'impresa edile con l'AI",
    excerpt: "Come un'impresa di ristrutturazioni a Milano è passata da 12 a 200 lead qualificati al mese usando agenti AI, WhatsApp e marketing automatizzato. Numeri reali.",
    category: "Marketing",
    date: "12 Giu 2026",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "come-costruire-agente-ai-aziendale-7-giorni",
    title: "Come costruire il tuo primo agente AI aziendale in 7 giorni",
    excerpt: "Guida passo-passo per creare un agente AI che risponde ai clienti, qualifica lead e prenota appuntamenti. Da zero a operativo in una settimana.",
    category: "Automazione",
    date: "9 Giu 2026",
    readTime: "14 min",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ai-made-in-italy-prodotto-italiano-2026",
    title: "AI e Made in Italy: come l'intelligenza artificiale protegge il prodotto italiano",
    excerpt: "Anticontraffazione, tracciabilità, personalizzazione: l'AI sta diventando l'arma segreta del Made in Italy. Come le PMI italiane usano l'AI per proteggere e valorizzare i loro prodotti.",
    category: "AI",
    date: "6 Giu 2026",
    readTime: "11 min",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ai-ristorazione-italiana-menu-magazzino-personale",
    title: "AI nella ristorazione italiana: dal menu al magazzino, la rivoluzione silenziosa",
    excerpt: "Previsione della domanda, menù dinamici, gestione del personale, food cost automatico: come i ristoranti italiani stanno usando l'AI per sopravvivere e crescere nel 2026.",
    category: "AI",
    date: "3 Giu 2026",
    readTime: "15 min",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "prompt-engineering-imprenditori-italiani-guida-completa",
    title: "Prompt engineering per imprenditori: la guida completa per chi non è tecnico",
    excerpt: "Non serve essere programmatori per ottenere il massimo dall'AI. 20 template di prompt pronti all'uso per imprenditori italiani — vendite, marketing, HR, operations.",
    category: "Strategia",
    date: "30 Mag 2026",
    readTime: "16 min",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ai-ecommerce-italiano-conversioni-logistica-2026",
    title: "AI per e-commerce italiano: conversioni, logistica e customer care automatizzato",
    excerpt: "Il 67% degli e-commerce italiani perde vendite per problemi risolvibili con l'AI. Raccomandazioni prodotto, pricing dinamico, chatbot post-vendita: guida pratica.",
    category: "Automazione",
    date: "27 Mag 2026",
    readTime: "14 min",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "intelligenza-artificiale-studi-professionali-commercialisti-avvocati",
    title: "AI per studi professionali: commercialisti, avvocati e consulenti nell'era dell'automazione",
    excerpt: "Revisione documenti, ricerca giurisprudenziale, analisi bilanci, generazione di pareri: come gli studi professionali italiani adottano l'AI senza rischiare l'errore.",
    category: "PMI",
    date: "24 Mag 2026",
    readTime: "13 min",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "cultura-aziendale-ai-come-preparare-team-cambiamento",
    title: "Cultura aziendale e AI: come preparare il tuo team al cambiamento senza resistenze",
    excerpt: "Il 62% dei progetti AI fallisce per resistenza interna, non per problemi tecnici. Change management, formazione, quick win: come portare il team dalla tua parte.",
    category: "Strategia",
    date: "22 Mag 2026",
    readTime: "13 min",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "gdpr-ai-pmi-italiane-guida-2026",
    title: "AI e dati personali nelle PMI: come preparare la verifica GDPR",
    excerpt: "Un esempio di inventario per descrivere quali dati entrano nel sistema AI, chi li riceve e come documentare la verifica del progetto.",
    category: "Strategia",
    date: "6 Mag 2026",
    readTime: "11 min",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80",
  },
  {
  "slug": "whatsapp-business-ai-pmi-italiane",
  "title": "WhatsApp Business e AI per PMI: progettare risposte affidabili",
  "excerpt": "Come gestire richieste ambigue, passaggi all’operatore e conferme di appuntamento su WhatsApp Business con una prova pratica.",
  "category": "Marketing",
  "date": "5 Mag 2026",
  "readTime": "12 min",
  "image": "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80"
},
  {
    slug: "ai-generativa-pmi-italiane-2026",
    title: "AI generativa per PMI italiane: come usarla davvero nel 2026",
    excerpt: "Scegliere un processo, preparare le fonti, verificare gli errori e confrontare i costi: una guida operativa con esempi dichiarati e criteri di valutazione.",
    category: "AI",
    date: "4 Mag 2026",
    readTime: "14 min",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "come-scegliere-fornitore-ai-pmi-italiana",
    title: "Come scegliere un fornitore AI per la tua PMI: 7 domande chiave",
    excerpt: "Stai valutando un fornitore di AI per la tua PMI italiana? Ecco le 7 domande che ti salvano da contratti pessimi e progetti falliti.",
    category: "Strategia",
    date: "29 Apr 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ai-act-2026-pmi-italiane-cosa-cambia",
    title: "AI Act 2026: cosa cambia per le PMI italiane (e come prepararsi)",
    excerpt: "L'AI Act è in vigore. Cosa devono fare le PMI italiane per adeguarsi senza spendere migliaia di euro in consulenza. Guida pratica.",
    category: "Strategia",
    date: "28 Apr 2026",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "quanto-costa-ai-pmi-italiana-guida-2026",
    title: "Quanto costa l'AI per una PMI italiana? Guida prezzi 2026",
    excerpt: "Da €200 a €5.000 al mese: i prezzi reali dell'AI per le PMI italiane nel 2026. Cosa include ogni fascia, e quale ROI aspettarsi.",
    category: "Strategia",
    date: "27 Apr 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "perche-le-pmi-italiane-hanno-paura-dellai",
    title: "Perché le PMI Italiane Hanno Paura dell'AI (e Come Superarla)",
    excerpt: "Il 73% delle PMI italiane considera l'AI una priorità. Solo il 18% l'ha adottata. Il gap non è tecnologico — è psicologico. Smontiamo i 5 blocchi mentali più comuni con dati e risposte concrete.",
    category: "AI",
    date: "29 Mar 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "5-processi-pmi-italiana-automatizzare-oggi",
    title: "Cinque processi da automatizzare in una PMI: da quale partire",
    excerpt: "Confronta ordini, email e pratiche per frequenza, tempo e costo degli errori. Scegli una prima prova con un risultato misurabile.",
    category: "Automazione",
    date: "29 Mar 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "agenti-ai-per-pmi-cosa-sono-e-come-usarli",
    title: "Agenti AI per PMI: quali azioni delegare e come verificarle",
    excerpt: "Come provare un agente AI su ordini e richieste dei clienti, definire le operazioni consentite e verificare quando serve una persona.",
    category: "AI",
    date: "29 Mar 2026",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ai-pmi-italiane-2025",
    title: "Come l'AI sta trasformando le PMI italiane nel 2025",
    excerpt: "Il 75% delle aziende adotterà l'intelligenza artificiale entro il 2027. Le PMI italiane che si muovono ora avranno un vantaggio competitivo impossibile da colmare.",
    category: "AI",
    date: "15 Mar 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "automazione-processi-aziendali",
    title: "Automazione dei processi aziendali: misurare il tempo risparmiato",
    excerpt: "Come calcolare il tempo netto recuperato su ordini e documenti includendo eccezioni, verifiche e manutenzione del flusso.",
    category: "Automazione",
    date: "8 Mar 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "marketing-performance-edilizia",
    title: "Marketing a performance in edilizia: calcolare il costo per commessa",
    excerpt: "Confronta canone e provvigione su lavori firmati, incassi e costi pubblicitari. Un esempio per calcolare il punto di pareggio.",
    category: "Marketing",
    date: "1 Mar 2026",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "agenti-ai-vs-chatbot",
    title: "Agenti AI operativi vs Chatbot: la differenza che conta",
    excerpt: "Un chatbot risponde a domande. Un agente AI qualifica lead, prenota appuntamenti, genera preventivi e chiude vendite. Non sono la stessa cosa.",
    category: "AI",
    date: "22 Feb 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "errori-pmi-digitale",
    title: "I 5 errori che le PMI fanno nella trasformazione digitale",
    excerpt: "Comprare software sbagliato, non formare il team, aspettare troppo. Ecco gli errori che vediamo ogni giorno — e come evitarli.",
    category: "PMI",
    date: "15 Feb 2026",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "roi-intelligenza-artificiale",
    title: "ROI dell'AI: numeri reali, non promesse",
    excerpt: "300% di ROI medio per le aziende che adottano AI (Accenture). Ma come si traduce per una PMI italiana da 10-50 dipendenti? I nostri dati interni.",
    category: "Strategia",
    date: "8 Feb 2026",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "saas-verticale-vs-generico",
    title: "Software verticale vs generico: perché la specializzazione vince",
    excerpt: "Un gestionale generico fa tutto male. Un SaaS verticale fa una cosa perfettamente. Ecco perché abbiamo costruito 7 piattaforme specializzate.",
    category: "PMI",
    date: "1 Feb 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "futuro-lavoro-ai-automazione",
    title: "Il futuro del lavoro: AI e automazione non rubano posti, li creano",
    excerpt: "97 milioni di nuovi posti di lavoro creati dall'AI entro il 2025 (WEF). Ma servono competenze nuove. Come prepararsi al cambiamento.",
    category: "AI",
    date: "25 Gen 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
  },
];

const Articoli = () => {
  const [activeCategory, setActiveCategory] = useState("Tutti");
  const filtered = activeCategory === "Tutti" ? articles : articles.filter((a) => a.category === activeCategory);

  return (
    <>
      <SEO
        title="AI per PMI: guide, costi e automazione | AEDIX"
        description="Guide sull'AI per PMI italiane: scegliere un progetto, confrontare costi e fornitori, automatizzare i processi e orientarsi tra AI Act e privacy."
        path="/articoli"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Blog AEDIX",
          url: "https://www.aedix.it/articoli",
          inLanguage: "it-IT",
          publisher: { "@type": "Organization", name: "AEDIX", url: "https://www.aedix.it" },
        }}
      />
      <Layout>
      <section className="pt-[112px] sm:pt-[140px] pb-20 px-6 lg:px-12 min-h-screen">
        <div className="max-w-[1320px] mx-auto">
          <FadeIn>
            <span className="font-mono text-[11px] uppercase tracking-[5px] text-primary block mb-6">Blog & Risorse</span>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h1 className="font-display font-bold leading-[1.08] tracking-[-2px] mb-6" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
              Intelligenza artificiale<br />
              <span className="italic font-light text-primary">per le PMI italiane.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="text-[18px] text-[rgba(255,255,255,0.7)] max-w-[600px] font-light mb-12">
              Parti dalla domanda che devi risolvere: quale processo scegliere, quanto investire, come controllare un agente e quali aspetti organizzativi approfondire.
            </p>
          </FadeIn>

          <nav aria-label="Percorsi di lettura sull'intelligenza artificiale" className="mb-12 grid sm:grid-cols-2 gap-x-10 gap-y-7">
            {articleTopics.map((topic) => (
              <section id={topic.id} key={topic.id} className="scroll-mt-28 border-t border-white/15 pt-5">
                <h2 className="font-display text-lg font-semibold text-white mb-2">{topic.title}</h2>
                <p className="text-sm text-white/65 leading-relaxed mb-3">{topic.description}</p>
                <ul className="space-y-2">
                  {topic.slugs.slice(0, 3).map((slug) => {
                    const article = articles.find((item) => item.slug === slug);
                    return article ? <li key={slug}><Link to={`/articoli/${slug}`} className="text-sm text-primary hover:text-white underline underline-offset-4">{article.title}</Link></li> : null;
                  })}
                </ul>
              </section>
            ))}
          </nav>

          {/* Guide fondamentali — pillar in evidenza */}
          <FadeIn delay={0.18}>
            <div className="mb-14 p-7 lg:p-8 rounded-xl border border-primary/20 bg-primary/[0.04]">
              <p className="font-mono text-[11px] uppercase tracking-[4px] text-primary mb-5">Guide fondamentali</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
                {[
                  { to: "/articoli/whatsapp-business-ai-pmi-italiane", label: "WhatsApp AI: fonti, prove e passaggio umano" },
                  { to: "/articoli/sistema-ai-ibrido-cose-e-come-funziona", label: "Cos'è un sistema AI ibrido" },
                  { to: "/articoli/come-implementare-intelligenza-artificiale-azienda", label: "Come implementare l'AI in azienda" },
                  { to: "/articoli/quanto-costa-sviluppare-software-ai", label: "Quanto costa sviluppare un software AI" },
                  { to: "/articoli/intelligenza-artificiale-in-azienda-esempi", label: "12 esempi di AI in azienda" },
                  { to: "/articoli/consulenza-intelligenza-artificiale-guida", label: "Consulenza AI: la guida" },
                  { to: "/articoli/human-in-the-loop-guida-aziende", label: "Human-in-the-loop spiegato" },
                ].map((g) => (
                  <Link
                    key={g.to}
                    to={g.to}
                    className="group inline-flex items-center gap-2 text-[14px] text-[rgba(255,255,255,0.75)] hover:text-primary transition-colors py-1"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">{g.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Filters */}
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap gap-3 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-mono text-[11px] uppercase tracking-[2px] px-5 py-2.5 rounded-full border transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.55)] hover:border-primary/40 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Articles Grid */}
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
            {filtered.map((article) => (
              <motion.div key={article.slug} variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}>
                <TiltCard className="h-full rounded-lg">
                  <Link
                    to={`/articoli/${article.slug}`}
                    className="group block h-full rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] overflow-hidden hover:bg-[rgba(255,255,255,0.06)] transition-all"
                  >
                    <div className="aspect-[16/9] overflow-hidden">
                      <motion.img
                        src={article.image}
                        alt={article.imageAlt ?? article.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.7 }}
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <motion.span className="font-mono text-[9px] uppercase tracking-[2px] px-3 py-1 rounded-full border border-primary/30 text-primary" whileHover={{ scale: 1.05 }}>{article.category}</motion.span>
                        <span className="flex items-center gap-1 text-[12px] text-[rgba(255,255,255,0.45)]">
                          <Clock size={12} /> {article.readTime}
                        </span>
                      </div>
                      <h3 className="font-display text-[18px] font-semibold leading-[1.4] mb-4 group-hover:text-primary transition-colors">{article.title}</h3>
                      <p className="text-[14px] text-[rgba(255,255,255,0.6)] font-light leading-[1.85] mb-5">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] text-[rgba(255,255,255,0.4)]">{article.date}</span>
                        <span className="inline-flex items-center gap-1 text-primary text-[12px] font-semibold uppercase tracking-[1px] opacity-0 group-hover:opacity-100 transition-opacity">
                          Leggi <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      </Layout>
    </>
  );
};

export default Articoli;
