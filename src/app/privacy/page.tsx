import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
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
            Adatvédelmi szabályzat
          </h1>

          <div className="space-y-6 text-slate-300">
            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                1. Bevezetés
              </h2>
              <p>
                A Zentryx elkötelezett a felhasználók személyes adatainak
                védelme iránt. Ez az adatvédelmi szabályzat részletezi, hogyan
                gyűjtjük, használjuk, tároljuk és védjük az Ön adatait a GDPR
                és egyéb vonatkozó adatvédelmi jogszabályoknak megfelelően.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Utolsó frissítés: 2026. május 25.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                2. Adatkezelő
              </h2>
              <p>
                <strong>Szolgáltató neve:</strong> Zentryx<br />
                <strong>E-mail cím:</strong> privacy@zentryx.hu<br />
                <strong>Weboldal:</strong> zentryx.hu
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                3. Milyen adatokat gyűjtünk?
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Discord profil adatok:</strong> Felhasználónév, Discord
                  ID, profilkép, e-mail cím (ha engedélyezve van)
                </li>
                <li>
                  <strong>Szerver adatok:</strong> Discord szerver ID-k,
                  szervernevek, beállítások
                </li>
                <li>
                  <strong>Felhasználási adatok:</strong> Bot parancsok,
                  konfigurációk, moderációs műveletek
                </li>
                <li>
                  <strong>Fizetési adatok:</strong> Stripe Customer ID
                  (kártyaadatokat NEM tárolunk)
                </li>
                <li>
                  <strong>Technikai adatok:</strong> IP cím, böngésző típusa,
                  időzóna
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                4. Miért gyűjtjük ezeket az adatokat?
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>A szolgáltatás nyújtása és működtetése</li>
                <li>Felhasználói fiókok kezelése és hitelesítése</li>
                <li>Bot funkciók biztosítása (moderáció, leveling, stb.)</li>
                <li>Előfizetések és fizetések kezelése</li>
                <li>Ügyfélszolgálat és technikai támogatás</li>
                <li>Szolgáltatás fejlesztése és optimalizálása</li>
                <li>Jogi kötelezettségek teljesítése</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                5. Adattárolás és biztonság
              </h2>
              <p>
                Az adatokat biztonságos, titkosított adatbázisokban tároljuk
                (Supabase PostgreSQL). Minden kommunikáció HTTPS protokollon
                keresztül történik. A fizetési adatokat a Stripe kezeli, mi
                NEM tárolunk kártyaadatokat.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                6. Adatmegőrzés
              </h2>
              <p>
                Az adatokat addig őrizzük meg, amíg a fiókja aktív vagy amíg
                szükséges a szolgáltatás nyújtásához. Fiók törlése esetén az
                adatokat 30 napon belül véglegesen töröljük, kivéve ha jogi
                kötelezettség másképp rendelkezik.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                7. Adatmegosztás harmadik felekkel
              </h2>
              <p>Az adatokat csak a következő esetekben osztjuk meg:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Discord:</strong> OAuth hitelesítéshez és bot
                  működéshez
                </li>
                <li>
                  <strong>Stripe:</strong> Fizetések feldolgozásához
                </li>
                <li>
                  <strong>Supabase:</strong> Adattároláshoz
                </li>
                <li>
                  <strong>Jogi kötelezettség esetén:</strong> Hatósági
                  megkeresésre
                </li>
              </ul>
              <p className="mt-2">
                NEM értékesítjük az adatokat marketing célokra.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                8. Az Ön jogai (GDPR)
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Hozzáférési jog:</strong> Másolatot kérhet az
                  adatairól
                </li>
                <li>
                  <strong>Helyesbítési jog:</strong> Kérheti a hibás adatok
                  javítását
                </li>
                <li>
                  <strong>Törlési jog:</strong> Kérheti adatai törlését
                </li>
                <li>
                  <strong>Adathordozhatóság:</strong> Kérheti adatai
                  exportálását
                </li>
                <li>
                  <strong>Tiltakozási jog:</strong> Tiltakozhat bizonyos
                  adatkezelések ellen
                </li>
              </ul>
              <p className="mt-2">
                Jogai gyakorlásához írjon a{" "}
                <a
                  href="mailto:privacy@zentryx.hu"
                  className="text-purple-400 hover:text-purple-300"
                >
                  privacy@zentryx.hu
                </a>{" "}
                címre.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                9. Sütik (Cookies)
              </h2>
              <p>
                A weboldal sütiket használ a munkamenet kezelésére és a
                felhasználói élmény javítására:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Munkamenet sütik:</strong> Bejelentkezés fenntartása
                </li>
                <li>
                  <strong>Funkcionális sütik:</strong> Beállítások mentése
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                10. Módosítások
              </h2>
              <p>
                Fenntartjuk a jogot az adatvédelmi szabályzat módosítására. A
                változásokról e-mailben értesítjük a felhasználókat.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-white">
                11. Kapcsolat
              </h2>
              <p>
                Kérdés vagy probléma esetén írjon a{" "}
                <a
                  href="mailto:privacy@zentryx.hu"
                  className="text-purple-400 hover:text-purple-300"
                >
                  privacy@zentryx.hu
                </a>{" "}
                címre.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
