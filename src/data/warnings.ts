export interface Warning {
  title: string
  description: string
  severity: 'danger' | 'caution' | 'info'
  trimester: 0 | 1 | 2 | 3 // 0 = all trimesters
  action?: string
}

export const warnings: Warning[] = [
  // All trimesters
  {
    title: 'Alkohol',
    description: 'Žádné množství alkoholu není v těhotenství bezpečné. Může způsobit fetální alkoholový syndrom.',
    severity: 'danger',
    trimester: 0,
    action: 'Úplně se vyhněte alkoholu po celou dobu těhotenství.',
  },
  {
    title: 'Kouření',
    description: 'Kouření zvyšuje riziko předčasného porodu, nízké porodní váhy a syndromu náhlého úmrtí kojence.',
    severity: 'danger',
    trimester: 0,
    action: 'Přestaňte kouřit. Požádejte lékaře o pomoc s odvykáním.',
  },
  {
    title: 'Léky bez konzultace',
    description: 'Mnoho běžných léků (ibuprofen, aspirin, některá antibiotika) může škodit plodu.',
    severity: 'caution',
    trimester: 0,
    action: 'Vždy se poraďte s lékařem, než vezmete jakýkoliv lék, i volně prodejný.',
  },
  {
    title: 'Kočičí toaleta',
    description: 'Kočičí výkaly mohou obsahovat parazita Toxoplasma gondii, který ohrožuje plod.',
    severity: 'caution',
    trimester: 0,
    action: 'Nechte čištění kočičí toalety na někom jiném. Pokud musíte, používejte rukavice.',
  },
  {
    title: 'Horká koupel a sauna',
    description: 'Přehřátí nad 38,9°C může zvyšovat riziko vrozených vad, zejména v 1. trimestru.',
    severity: 'caution',
    trimester: 0,
    action: 'Vyhněte se sauně a horké vaně. Sprcha nebo vlažná koupel jsou v pořádku.',
  },
  {
    title: 'Syrové maso a ryby',
    description: 'Syrové nebo nedostatečně tepelně upravené maso může obsahovat toxoplazmu, salmonelu nebo listeriu.',
    severity: 'caution',
    trimester: 0,
    action: 'Vždy vařte maso do plné propečenosti. Vyhněte se sushi se syrovými rybami a tatarákům.',
  },

  // Trimester 1
  {
    title: 'Ranní nevolnost',
    description: 'Nevolnost v prvním trimestru je normální a postihuje až 80 % těhotných. Pokud nemůžete udržet žádné tekutiny, kontaktujte lékaře.',
    severity: 'info',
    trimester: 1,
    action: 'Jezte menší porce, pijte zázvorový čaj, mějte po ruce suchary.',
  },
  {
    title: 'Krvácení v prvním trimestru',
    description: 'Mírné špinění může být normální (nidační krvácení), ale silné krvácení vyžaduje okamžitou lékařskou pomoc.',
    severity: 'danger',
    trimester: 1,
    action: 'Při silnějším krvácení nebo bolesti ihned kontaktujte lékaře.',
  },
  {
    title: 'Rentgen a záření',
    description: 'Ionizující záření může poškodit vyvíjející se embryo, zejména v prvních týdnech.',
    severity: 'caution',
    trimester: 1,
    action: 'Informujte každého lékaře o těhotenství před jakýmkoliv vyšetřením.',
  },
  {
    title: 'Prvotrimestrální screening',
    description: 'Mezi 11. a 13. týdnem se provádí kombinovaný screening (odběr krve + ultrazvuk) pro zjištění rizika Downova syndromu.',
    severity: 'info',
    trimester: 1,
    action: 'Domluvte si screening u svého gynekologa včas.',
  },

  // Trimester 2
  {
    title: 'Morfologický ultrazvuk',
    description: 'Mezi 18. a 22. týdnem se provádí podrobný ultrazvuk, který kontroluje vývoj všech orgánů miminka.',
    severity: 'info',
    trimester: 2,
    action: 'Objednejte se na ultrazvuk včas – je to důležité vyšetření.',
  },
  {
    title: 'Preeklampsie – varovné příznaky',
    description: 'Silné bolesti hlavy, rozmazané vidění, otoky obličeje a prudký nárůst váhy mohou signalizovat preeklampsii (nebezpečně vysoký tlak).',
    severity: 'danger',
    trimester: 2,
    action: 'Při těchto příznacích ihned kontaktujte lékaře.',
  },
  {
    title: 'Glukózový toleranční test',
    description: 'Mezi 24. a 28. týdnem se provádí test na gestační diabetes. Jedná se o povinné vyšetření.',
    severity: 'info',
    trimester: 2,
    action: 'Připravte se – test trvá cca 2 hodiny a vyžaduje nalačno.',
  },
  {
    title: 'Pohyby miminka',
    description: 'Od 18.-22. týdne byste měly cítit první pohyby. Pokud najednou přestanou, může to být varovný signál.',
    severity: 'info',
    trimester: 2,
    action: 'Začněte si všímat vzorců pohybu. Při náhlém poklesu kontaktujte lékaře.',
  },

  // Trimester 3
  {
    title: 'Předčasný porod',
    description: 'Pravidelné kontrakce před 37. týdnem, tlak v pánvi, nebo odtok plodové vody mohou být známky předčasného porodu.',
    severity: 'danger',
    trimester: 3,
    action: 'Při pravidelných kontrakcích před termínem ihned jeďte do nemocnice.',
  },
  {
    title: 'Snížené pohyby miminka',
    description: 'Méně než 10 pohybů za 2 hodiny může signalizovat problém. Miminko by mělo být aktivní i ve třetím trimestru.',
    severity: 'danger',
    trimester: 3,
    action: 'Lehněte si na bok, napijte se studeného nápoje a počítejte. Pokud méně než 10 za 2h, volejte lékaře.',
  },
  {
    title: 'GBS test (Streptokok skupiny B)',
    description: 'Mezi 35. a 37. týdnem se provádí stěr na GBS. Pokud je pozitivní, dostanete antibiotika při porodu.',
    severity: 'info',
    trimester: 3,
    action: 'Domluvte si test u gynekologa.',
  },
  {
    title: 'Otoky a vysoký tlak',
    description: 'Náhlé silné otoky (zvláště obličeje a rukou) spolu s vysokým tlakem mohou znamenat preeklampsii.',
    severity: 'danger',
    trimester: 3,
    action: 'Měřte si pravidelně tlak. Při otocích obličeje a tlaku nad 140/90 ihned k lékaři.',
  },
  {
    title: 'Kdy jet do porodnice',
    description: 'Pravidlo 5-1-1: kontrakce každých 5 minut, trvající 1 minutu, po dobu 1 hodiny. Nebo při odtoku plodové vody.',
    severity: 'info',
    trimester: 3,
    action: 'Připravte si tašku do porodnice. Zapamatujte si pravidlo 5-1-1.',
  },
]

export const dangerSigns = [
  'Silné krvácení z pochvy',
  'Silné bolesti břicha, které neustávají',
  'Náhlé silné bolesti hlavy s rozmazaným viděním',
  'Prudký otok obličeje nebo rukou',
  'Horečka nad 38°C',
  'Odtok plodové vody před termínem',
  'Miminko se přestalo hýbat nebo se hýbe výrazně méně',
  'Pravidelné kontrakce před 37. týdnem',
  'Bolest na hrudi nebo dušnost',
  'Myšlenky na sebepoškození nebo ublížení miminku',
]
