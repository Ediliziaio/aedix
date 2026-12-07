import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

// Pagina «Il gruppo» (07/12/2026): chi fa cosa fra i marchi di Domus Group S.r.l.
// Solo fatti già dichiarati dai siti dei singoli marchi (note legali, descrizioni).

type Marchio = {
  nome: string;
  cosa: string;
  perChi: string;
  url: string;
  sito: string;
};

const marchi: Marchio[] = [
  {
    nome: "AEDIX",
    cosa: "Progetta sistemi AI ibridi: software verticale, agenti AI operativi e supervisione umana. Sviluppo software AI e integrazione con gestionali e CRM esistenti.",
    perChi: "Aziende di ogni settore, dalle PMI alle grandi imprese",
    url: "https://www.aedix.it",
    sito: "aedix.it",
  },
  {
    nome: "Edilizia in Cloud",
    cosa: "Il gestionale cloud per l'edilizia, primo prodotto del gruppo: commesse, preventivi, cantiere, fatturazione elettronica.",
    perChi: "Imprese edili",
    url: "https://www.ediliziaincloud.com",
    sito: "ediliziaincloud.com",
  },
  {
    nome: "Edilizia.io",
    cosa: "Sistemi di intelligenza artificiale su misura per il settore: si collegano agli strumenti già in uso e direttamente a Edilizia in Cloud.",
    perChi: "Imprese edili, serramentisti, installatori, general contractor, tecnici",
    url: "https://www.edilizia.io",
    sito: "edilizia.io",
  },
  {
    nome: "Marketing Edile",
    cosa: "Campagne pubblicitarie che portano richieste di preventivo, pagate a percentuale sulle vendite generate.",
    perChi: "Imprese edili e serramentisti",
    url: "https://www.marketingedile.com",
    sito: "marketingedile.com",
  },
  {
    nome: "ClientiEdili",
    cosa: "La presenza online dell'impresa: sito web, scheda Google, SEO locale.",
    perChi: "Imprese edili",
    url: "https://clientiedili.com",
    sito: "clientiedili.com",
  },
  {
    nome: "Vendita Edile",
    cosa: "Affiancamento alla vendita: dal primo contatto al sopralluogo, al preventivo, al follow-up.",
    perChi: "Imprese edili e serramentisti",
    url: "https://www.venditaedile.it",
    sito: "venditaedile.it",
  },
];

const Gruppo = () => {
  return (
    <>
      <SEO
        title="Il gruppo AEDIX — Chi fa cosa fra i marchi | AEDIX"
        description="AEDIX, Edilizia in Cloud, Edilizia.io, Marketing Edile, ClientiEdili e Vendita Edile: cosa fa ogni marchio di Domus Group S.r.l. e come si collegano."
        path="/gruppo"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Il gruppo", url: "/gruppo" },
        ]}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://www.aedix.it/#organization",
            name: "AEDIX",
            legalName: "Domus Group S.r.l.",
            vatID: "IT13132010961",
            url: "https://www.aedix.it",
            foundingDate: "2024",
            founder: { "@type": "Person", name: "Florin Andriciuc", url: "https://www.florinandriciuc.com" },
            address: {
              "@type": "PostalAddress",
              streetAddress: "Via Aurelio Saffi 29",
              postalCode: "20123",
              addressLocality: "Milano",
              addressCountry: "IT",
            },
            brand: marchi
              .filter((m) => m.nome !== "AEDIX")
              .map((m) => ({ "@type": "Brand", name: m.nome, url: m.url, description: m.cosa })),
          },
        ]}
      />
      <Layout>
        <section className="pt-[112px] sm:pt-[130px] pb-12 px-6 lg:px-12">
          <div className="max-w-[960px] mx-auto">
            <span className="font-mono text-[11px] uppercase tracking-[5px] text-primary block mb-6">Il gruppo</span>
            <h1 className="font-display font-bold leading-[1.08] tracking-[-2px] mb-6" style={{ fontSize: "clamp(34px, 4.5vw, 56px)" }}>
              Il gruppo AEDIX: <span className="italic font-light text-primary">chi fa cosa.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              AEDIX è il marchio di <strong className="text-foreground">Domus Group S.r.l.</strong> (P.IVA 13132010961,
              via Aurelio Saffi 29, Milano), fondata nel 2024 da{" "}
              <a href="https://www.florinandriciuc.com" className="text-primary hover:underline">Florin Andriciuc</a>.
              AEDIX progetta i sistemi AI; gli altri marchi della società li portano in un settore preciso, l'edilizia,
              ognuno con un compito diverso.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Questa pagina serve a non confonderli: chi cerca un gestionale, un sistema AI su misura, più richieste di
              preventivo o un sito web trova qui a quale marchio rivolgersi.
            </p>
          </div>
        </section>

        <section className="pb-16 px-6 lg:px-12" aria-labelledby="marchi">
          <div className="max-w-[960px] mx-auto">
            <h2 id="marchi" className="font-display text-2xl sm:text-3xl font-bold mb-6">I marchi e i loro compiti</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th scope="col" className="py-3 pr-4 font-mono text-[11px] uppercase tracking-[2px] text-primary">Marchio</th>
                    <th scope="col" className="py-3 pr-4 font-mono text-[11px] uppercase tracking-[2px] text-primary">Cosa fa</th>
                    <th scope="col" className="py-3 pr-4 font-mono text-[11px] uppercase tracking-[2px] text-primary">Per chi</th>
                    <th scope="col" className="py-3 font-mono text-[11px] uppercase tracking-[2px] text-primary">Sito</th>
                  </tr>
                </thead>
                <tbody>
                  {marchi.map((m) => (
                    <tr key={m.nome} className="border-b border-white/5 align-top">
                      <th scope="row" className="py-4 pr-4 font-semibold text-foreground whitespace-nowrap">{m.nome}</th>
                      <td className="py-4 pr-4 text-muted-foreground">{m.cosa}</td>
                      <td className="py-4 pr-4 text-muted-foreground">{m.perChi}</td>
                      <td className="py-4">
                        <a href={m.url} className="text-primary hover:underline whitespace-nowrap">{m.sito}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="pb-16 px-6 lg:px-12" aria-labelledby="collegamenti">
          <div className="max-w-[960px] mx-auto space-y-4 text-muted-foreground leading-relaxed">
            <h2 id="collegamenti" className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Come si collegano</h2>
            <p>
              <strong className="text-foreground">Software e AI.</strong> Edilizia in Cloud è il gestionale: tiene i dati
              dell'impresa, dalla commessa alla fattura. Edilizia.io non vende un abbonamento: progetta e integra sistemi
              AI che lavorano su quei dati o sugli strumenti che l'impresa usa già. AEDIX è chi sviluppa entrambi, e
              applica lo stesso modello fuori dall'edilizia.
            </p>
            <p>
              <strong className="text-foreground">Clienti e vendita.</strong> ClientiEdili fa trovare l'impresa online,
              Marketing Edile porta richieste di preventivo con le campagne, Vendita Edile aiuta a trasformarle in
              contratti. Sono tre passaggi diversi dello stesso percorso, e si possono scegliere separatamente.
            </p>
            <p>
              <strong className="text-foreground">Dati e responsabilità.</strong> Come trattiamo i dati nei sistemi AI
              (infrastruttura europea, nessun addestramento sui dati dei clienti, approvazione umana delle azioni
              critiche) è descritto nella pagina{" "}
              <Link to="/sicurezza" className="text-primary hover:underline">Sicurezza e conformità</Link>. Per un
              progetto, la pagina <Link to="/contatti" className="text-primary hover:underline">Contatti</Link>.
            </p>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Gruppo;
