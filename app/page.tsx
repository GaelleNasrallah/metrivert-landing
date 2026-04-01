export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="border-b bg-gradient-to-b from-slate-100 to-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm text-slate-700 shadow-sm">
              Mémoire de recherche – emlyon business school
            </div>

            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Comment les PME retail structurent-elles leur reporting financier et ESG
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Cette étude vise à comprendre les pratiques actuelles de reporting des PME retail et à identifier les limites des outils utilisés aujourd’hui
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://calendly.com/gaelle-nasrallah-edu/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-6 py-3 text-white hover:bg-slate-800"
              >
                Participer à l’étude (30 min)
              </a>

              <a
                href="#apropos"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-6 py-3 text-slate-900 hover:bg-slate-50"
              >
                Découvrir l’approche
              </a>
            </div>

            <div className="mt-6 text-sm text-slate-500">
              ✔ Échange confidentiel &nbsp; ✔ Sans engagement &nbsp; ✔ Aucune préparation requise
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Pourquoi cet échange</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Comprendre comment les PME retail structurent aujourd’hui leur reporting financier et ESG
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Identifier les difficultés</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Repérer les limites des outils actuels, qu’il s’agisse d’Excel, de logiciels comptables, d’outils ESG partiels ou de processus manuels
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Tester l’intérêt pour Metrivert</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Évaluer l’intérêt pour une solution réunissant pilotage financier et reporting ESG dans un même outil
            </p>
          </div>
        </div>
      </section>

      <section className="border-y bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight">
              Un besoin croissant, des outils inadaptés
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Les PME retail font face à une pression croissante pour produire des données financières et ESG, notamment de la part des grands clients, des partenaires financiers et des exigences internes liées à la croissance
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Pourtant, les outils existants restent souvent fragmentés, partiels et peu adaptés aux réalités opérationnelles des PME
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Vous êtes concerné si vous êtes
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            "Responsable du reporting financier ou extra-financier",
            "Responsable RSE ou ESG",
            "Responsable administratif ou opérationnel",
            "Dirigeant impliqué dans le suivi de la performance",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section id="apropos" className="border-y bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight">
              À propos de Metrivert
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Metrivert est une solution en cours de réflexion visant à simplifier le pilotage financier et le reporting ESG des PME retail en les réunissant dans un seul outil
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Cette étude permet de construire une approche réellement adaptée aux besoins du terrain
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Participer à l’étude
              </h2>

              <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base">
                Un échange de 30 minutes pour comprendre vos pratiques actuelles de reporting et vous présenter la démarche Metrivert
              </p>
            </div>

            <div className="rounded-[1.5rem] bg-white p-4 text-slate-900 shadow-sm">
              <div className="grid gap-3">
                <p className="text-sm leading-6 text-slate-600">
                  Réservez directement un créneau pour échanger sur vos pratiques actuelles et contribuer à l’étude
                </p>

                <a
                  href="https://calendly.com/gaelle-nasrallah-edu/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-800"
                >
                  Réserver un créneau
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}