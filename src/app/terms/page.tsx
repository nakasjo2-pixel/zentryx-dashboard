import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8 text-slate-400 hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Vissza a főoldalra
          </Button>
        </Link>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 md:p-12">
          <h1 className="mb-8 text-4xl font-bold text-white">
            Általános Szerződési Feltételek (ASZF)
          </h1>

          <div className="space-y-6 text-slate-300">
            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                1. Általános rendelkezések
              </h2>
              <p>
                A jelen Általános Szerződési Feltételek (továbbiakban: ASZF) a
                Zentryx Discord bot és webes dashboard szolgáltatás (továbbiakban:
                Szolgáltatás) használatára vonatkozó feltételeket tartalmazza.
              </p>
              <p className="mt-2">
                A Szolgáltatás használatával Ön elfogadja a jelen ASZF-ben
                foglaltakat.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Utolsó frissítés: 2026. május 25.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                2. Szolgáltató adatai
              </h2>
              <p>
                <strong>Szolgáltató neve:</strong> Zentryx<br />
                <strong>E-mail cím:</strong> support@zentryx.hu<br />
                <strong>Weboldal:</strong> zentryx.hu
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                3. A Szolgáltatás leírása
              </h2>
              <p>
                A Zentryx egy Discord közösségkezelő platform, amely az alábbi
                funkciókat biztosítja:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Moderációs eszközök (ban, kick, mute, warn)</li>
                <li>Ticket rendszer ügyfélszolgálathoz</li>
                <li>Leveling és XP rendszer</li>
                <li>Automatikus moderáció (spam, raid védelem)</li>
                <li>Üdvözlő és búcsú üzenetek</li>
                <li>Reakció szerepek</li>
                <li>Giveaway rendszer</li>
                <li>Javaslat és szavazás rendszer</li>
                <li>Audit log és analitika</li>
                <li>És további közösség menedzsment funkciók</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                4. Regisztráció és fiók
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  A Szolgáltatás használatához Discord fiók és megfelelő szerver
                  jogosultságok (MANAGE_GUILD vagy ADMINISTRATOR) szükségesek
                </li>
                <li>
                  Ön felelős a fiókjához kapcsolódó tevékenységekért
                </li>
                <li>
                  Tilos hamis vagy megtévesztő információk megadása
                </li>
                <li>
                  A fiókot nem ruházhatja át másra
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                5. Előfizetési csomagok és díjak
              </h2>
              <div className="space-y-3">
                <div>
                  <strong className="text-white">Free csomag:</strong>
                  <ul className="list-disc space-y-1 pl-6 mt-1">
                    <li>Alapvető bot funkciók</li>
                    <li>Korlátozások: max 5 ticket kategória, max 10 szint jutalom</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-white">Pro csomag (€4.99/hó):</strong>
                  <ul className="list-disc space-y-1 pl-6 mt-1">
                    <li>Összes funkció feloldva</li>
                    <li>Korlátlan ticket kategóriák</li>
                    <li>Korlátlan szint jutalmak</li>
                    <li>Prioritás support</li>
                    <li>Egyedi embed sablonok</li>
                  </ul>
                </div>
                <p className="mt-4">
                  Az előfizetés automatikusan megújul havonta. A fizetések a
                  Stripe rendszerén keresztül történnek.
                </p>
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                6. Lemondás és visszatérítés
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Az előfizetést bármikor lemondhatja a dashboard Billing
                  menüpontjában
                </li>
                <li>
                  Lemondás esetén a szolgáltatás a jelenlegi számlázási időszak
                  végéig elérhető marad
                </li>
                <li>
                  Visszatérítést csak kivételes esetben (pl. technikai hiba miatt
                  nem működő szolgáltatás) biztosítunk, 14 napon belüli
                  megkeresés esetén
                </li>
                <li>
                  Visszatérítési kérelmeket a{" "}
                  <a
                    href="mailto:billing@zentryx.hu"
                    className="text-purple-400 hover:text-purple-300"
                  >
                    billing@zentryx.hu
                  </a>{" "}
                  címen lehet benyújtani
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                7. Használati feltételek
              </h2>
              <p>A Szolgáltatás használata során tilos:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Discord Felhasználási Feltételeinek megsértése</li>
                <li>Spam, zaklatás vagy illegális tartalom terjesztése</li>
                <li>A bot vagy API visszaélésszerű használata</li>
                <li>Automatizált eszközökkel történő hozzáférés (kivéve API)</li>
                <li>Más felhasználók adatainak illetéktelen gyűjtése</li>
                <li>A szolgáltatás biztonságának veszélyeztetése</li>
              </ul>
              <p className="mt-2">
                A szabályok megszegése a fiók azonnali felfüggesztéséhez vagy
                törléséhez vezethet.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                8. Szellemi tulajdon
              </h2>
              <p>
                A Zentryx bot, dashboard, logo és minden kapcsolódó anyag a
                Szolgáltató szellemi tulajdonát képezi. Tilos azok engedély
                nélküli másolása, módosítása vagy terjesztése.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                9. Felelősség korlátozása
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  A Szolgáltatás "ahogy van" alapon kerül biztosításra, garancia
                  nélkül
                </li>
                <li>
                  Nem vállalunk felelősséget a szolgáltatás ideiglenes
                  elérhetetlenségéért
                </li>
                <li>
                  Nem vállalunk felelősséget a Discord szerverén történt károkért
                </li>
                <li>
                  Nem vállalunk felelősséget harmadik fél szolgáltatásaiért
                  (Discord, Stripe)
                </li>
              </ul>
              <p className="mt-2">
                Javasoljuk rendszeres mentések készítését fontos adatokról.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                10. Adatvédelem
              </h2>
              <p>
                Az adatkezelésre vonatkozó részletes információk az{" "}
                <a
                  href="/privacy"
                  className="text-purple-400 hover:text-purple-300 underline"
                >
                  Adatvédelmi szabályzatban
                </a>{" "}
                találhatók.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                11. Módosítások
              </h2>
              <p>
                Fenntartjuk a jogot az ASZF módosítására. A lényeges változásokról
                legalább 30 nappal korábban e-mailben értesítjük a felhasználókat.
                A módosítások elfogadását követő használat a módosított feltételek
                elfogadását jelenti.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                12. Fiók törlése
              </h2>
              <p>
                Fiókját bármikor törölheti a dashboard Settings menüpontjában. A
                törlés után az adatokat 30 napon belül véglegesen töröljük az{" "}
                Adatvédelmi szabályzatnak megfelelően.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                13. Kapcsolat és panaszkezelés
              </h2>
              <p>
                Kérdés, probléma vagy panasz esetén írjon a{" "}
                <a
                  href="mailto:support@zentryx.hu"
                  className="text-purple-400 hover:text-purple-300"
                >
                  support@zentryx.hu
                </a>{" "}
                címre. Panaszokat 30 napon belül kivizsgáljuk és válaszolunk.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                14. Irányadó jog
              </h2>
              <p>
                A jelen ASZF-re a magyar jog az irányadó. Jogviták esetén a
                Szolgáltató székhelye szerinti bíróság illetékes.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
