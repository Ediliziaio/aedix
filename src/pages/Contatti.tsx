import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone, Send, Building2, Clock, MessageCircle, ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { EicLeadForm } from "@/components/EicLeadForm";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

const faqs = [
  { q: "Quanto costa?", a: "Dipende dal servizio. Per valutare il costo servono il processo da migliorare, i sistemi già usati e le attività richieste. Possiamo partire da queste informazioni per chiarire il perimetro del progetto e le voci da confrontare." },
  { q: "Quanto ci vuole per partire?", a: "I tempi dipendono da integrazioni, informazioni disponibili e verifiche necessarie. Il primo confronto serve a individuare cosa manca per preparare un piano di avvio concreto." },
  { q: "Siete affidabili?", a: "Usiamo le stesse piattaforme sulle nostre imprese. Se non funzionassero, noi per primi avremmo un problema. Ogni strumento che proponiamo è testato internamente prima ancora di diventare un prodotto." },
  { q: "Funziona anche per il mio settore?", a: "Le nostre piattaforme e agenti AI sono progettati per qualsiasi PMI italiana. Automazione, AI e marketing digitale si applicano a ogni settore. Parliamone." },
  { q: "Posso provare prima di impegnarmi?", a: "Certo. Offriamo demo gratuite per tutte le piattaforme e periodi di test. Se non vedi risultati, puoi interrompere quando vuoi." },
];

const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <FadeIn delay={0.06 * index}>
      <div className="border-b border-[rgba(255,255,255,0.06)]">
        <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-6 text-left group">
          <span className="text-[16px] font-medium text-[rgba(255,255,255,0.9)] group-hover:text-primary transition-colors pr-4">{faq.q}</span>
          <ChevronDown size={20} className={`text-primary shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
        <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
          <p className="text-[15px] text-[rgba(255,255,255,0.65)] font-light leading-[1.8] pb-6">{faq.a}</p>
        </motion.div>
      </div>
    </FadeIn>
  );
};

const Contatti = () => {
  // FAQ schema for Google rich snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <SEO
        title="Contatti AEDIX — Progetta il tuo sistema AI ibrido"
        description="Contatta AEDIX per un progetto AI in azienda. Descrivi il processo, i sistemi utilizzati e il risultato atteso: prepariamo il confronto sulle tue esigenze."
        path="/contatti"
        jsonLd={faqSchema}
      />
      <Layout>
      {/* Social Proof Banner */}
      <section className="pt-[112px] sm:pt-[140px] pb-4 px-6 lg:px-12">
        <div className="max-w-[1320px] mx-auto">
          <FadeIn>
            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { icon: <Clock size={16} />, text: "Descrivi il processo da migliorare" },
                { icon: <MessageCircle size={16} />, text: "Parli con una persona reale" },
                { icon: <Send size={16} />, text: "Zero impegno, zero costo" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-[13px] text-[rgba(255,255,255,0.6)]">
                  <span className="text-primary">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="pb-20 px-6 lg:px-12">
        <div className="max-w-[1320px] mx-auto">
          <FadeIn>
            <span className="font-mono text-[11px] uppercase tracking-[5px] text-primary block mb-6">Contatti</span>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h1 className="font-display font-bold leading-[1.08] tracking-[-2px] mb-6" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
              Parliamo del tuo<br />
              <span className="italic font-light text-primary">progetto AI.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="text-[18px] text-[rgba(255,255,255,0.7)] max-w-[560px] font-light mb-20">
              Compila il modulo per raccontarci il lavoro da migliorare, i programmi già utilizzati e le difficoltà del tuo team. Queste informazioni ci aiutano a preparare un confronto concreto sul progetto AI.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-5 gap-16">
            <FadeIn delay={0.2} className="lg:col-span-3">
              {/* Porta al CRM la campagna di provenienza (UTM, gclid, fbclid).
                  Niente wrapper bianco: sfondo e arrotondamento sono sull'iframe,
                  così durante il caricamento non appare un blocco bianco vuoto. */}
              <div className="mb-6 rounded-xl border border-white/15 p-5">
                <h2 className="mb-2 font-semibold">Un esempio di richiesta per la prima consulenza</h2>
                <p className="text-sm leading-relaxed">“Riceviamo 40 ordini via email a settimana. Due persone copiano i dati nel gestionale e spesso manca il codice prodotto. Vorremmo controllare solo le eccezioni prima della conferma.”</p>
                <p className="mt-3 text-sm">Usa quantità indicative e ometti dati dei clienti. Se devi ancora scegliere l’attività, <Link to="/strumenti/valutazione-processo-ai" className="underline">valuta il processo da automatizzare</Link>.</p>
              </div>
              <details className="mb-6 rounded-xl border border-white/15 p-5">
                <summary className="cursor-pointer font-semibold">Quali dati servono per valutare il tempo risparmiato?</summary>
                <p className="mt-3 text-sm leading-relaxed">Per una settimana annota quante richieste ricevi, i minuti per gestirne una e quante richiedono correzioni. Con 40 ordini da 6 minuti parti da 4 ore di lavoro.</p>
                <p className="mt-3 text-sm leading-relaxed">Se in una prova 32 ordini richiedono un minuto di controllo e 8 richiedono ancora 6 minuti, il totale è 80 minuti. Il risparmio ipotetico è 160 minuti, prima di considerare preparazione e supervisione. Indica anche quali decisioni devono restare a una persona.</p>
                <p className="mt-3 text-sm leading-relaxed">Puoi scriverci questi tre numeri nel messaggio. Per il primo confronto bastano esempi inventati, senza allegare ordini o credenziali.</p>
              </details>
              <EicLeadForm slug="aedix" eager />
            </FadeIn>

            <FadeIn delay={0.3} className="lg:col-span-2">
              <div className="space-y-8">
                <div className="p-8 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)]">
                  <h3 className="font-display text-[20px] font-semibold mb-6">Informazioni</h3>
                  <div className="space-y-5">
                    {[
                      { icon: <Mail size={18} />, label: "Email", value: "info@aedix.it", href: "mailto:info@aedix.it" },
                      { icon: <Phone size={18} />, label: "Telefono", value: "+39 348 346 7567", href: "tel:+393483467567" },
                      { icon: <MapPin size={18} />, label: "Sede legale", value: "Via Aurelio Saffi 29, 20123 Milano" },
                      { icon: <Building2 size={18} />, label: "Azienda", value: "Domus Group S.r.l." },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary shrink-0">{item.icon}</div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[2px] text-[rgba(255,255,255,0.45)] block mb-1">{item.label}</span>
                          {item.href ? (
                            <a href={item.href} className="text-[15px] text-[rgba(255,255,255,0.8)] hover:text-primary transition-colors">{item.value}</a>
                          ) : (
                            <span className="text-[15px] text-[rgba(255,255,255,0.8)]">{item.value}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-8 rounded-lg border border-primary/20 bg-primary/[0.05]">
                  <h3 className="font-display text-[18px] font-semibold mb-3 text-primary">Un confronto sul tuo processo</h3>
                  <p className="text-[14px] text-[rgba(255,255,255,0.65)] font-light leading-[1.7]">
                    Indica il referente del progetto e il canale di contatto nel modulo. Per chiarire dubbi sulle informazioni da inviare puoi usare anche email e telefono riportati qui sopra.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 lg:px-12" aria-labelledby="prepara-confronto-ai">
        <div className="max-w-[1320px] mx-auto">
          <h2 id="prepara-confronto-ai" className="font-display text-3xl font-semibold mb-6">Cosa preparare prima di parlare del progetto AI</h2>
          <p className="max-w-3xl text-white/75 leading-relaxed mb-8">Non serve avere già scelto un software. È più utile descrivere un’attività concreta: come arriva una richiesta, chi la gestisce, quali informazioni consulta e quale risultato deve consegnare.</p>
          <div className="grid gap-8 md:grid-cols-3 text-white/75 leading-relaxed">
            <div><h3 className="text-xl font-semibold text-white mb-3">Il lavoro da migliorare</h3><p>Racconta dove si creano attese, passaggi ripetuti o correzioni. Un esempio di richiesta incompleta aiuta a capire il problema più di un elenco generico di funzioni. Indica anche chi dovrà controllare il risultato.</p></div>
            <div><h3 className="text-xl font-semibold text-white mb-3">I sistemi già utilizzati</h3><p>Elenca gestionale, CRM, archivi e canali di contatto coinvolti. Per il primo confronto bastano nomi e descrizione dei collegamenti: non occorre inviare password, accessi o documenti riservati nel modulo.</p></div>
            <div><h3 className="text-xl font-semibold text-white mb-3">Il risultato atteso</h3><p>Spiega cosa dovrebbe cambiare per il personale e come potresti verificarlo. Il progetto può iniziare da una bozza da revisionare o da una classificazione delle richieste, con una persona incaricata delle eccezioni.</p></div>
          </div>
          <p className="max-w-3xl text-white/75 leading-relaxed mt-8">Il confronto serve a distinguere ciò che si può valutare subito da ciò che richiede ulteriori informazioni o una prova. Le priorità possono essere aggiornare le fonti, chiarire il flusso di lavoro oppure confrontare strumenti diversi. Prima di decidere, puoi leggere la <Link to="/articoli/come-scegliere-fornitore-ai-pmi-italiana" className="text-primary underline">guida alla scelta del fornitore AI</Link> e la <Link to="/articoli/enterprise-ai-build-vs-buy-2026" className="text-primary underline">guida build o buy per il 2027</Link>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 px-6 lg:px-12 bg-alt">
        <div className="max-w-[800px] mx-auto">
          <FadeIn>
            <span className="font-mono text-[11px] uppercase tracking-[5px] text-primary block mb-6 text-center">Domande Frequenti</span>
            <h2 className="font-display font-bold leading-[1.08] tracking-[-1.5px] mb-16 text-center" style={{ fontSize: "clamp(28px, 3.5vw, 48px)" }}>
              Le risposte che <span className="italic font-light text-primary">cerchi.</span>
            </h2>
          </FadeIn>
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </section>
      </Layout>
    </>
  );
};

export default Contatti;
