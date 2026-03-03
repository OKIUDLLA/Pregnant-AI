import type { TrimesterDiet } from '@/types/diet'

export const dietRecommendations: TrimesterDiet[] = [
  {
    trimester: 1,
    title: '1. trimestr (1.–13. týden)',
    calorieIncrease: 0,
    keyNutrients: [
      {
        name: 'Kyselina listová',
        dailyAmount: '400–800 μg',
        importance:
          'Zásadní pro správný vývoj nervové trubice miminka. Snižuje riziko rozštěpu páteře a dalších vad.',
        sources: ['Listová zelenina (špenát, brokolice)', 'Luštěniny', 'Celozrnné pečivo', 'Pomeranče', 'Avokádo'],
      },
      {
        name: 'Železo',
        dailyAmount: '27 mg',
        importance:
          'Vaše tělo nyní potřebuje více krve pro miminko. Železo pomáhá přenášet kyslík k plodu.',
        sources: ['Červené maso', 'Špenát', 'Čočka', 'Fazole', 'Dýňová semínka'],
      },
      {
        name: 'Vitamín B6',
        dailyAmount: '1,9 mg',
        importance: 'Pomáhá zmírnit ranní nevolnost a podporuje vývoj mozku miminka.',
        sources: ['Banány', 'Kuřecí maso', 'Brambory', 'Cizrna', 'Ořechy'],
      },
      {
        name: 'Zinek',
        dailyAmount: '11 mg',
        importance: 'Podporuje dělení buněk a správný růst plodu v raných fázích.',
        sources: ['Maso', 'Vejce', 'Celozrnné produkty', 'Dýňová semínka'],
      },
      {
        name: 'Vitamín D',
        dailyAmount: '15 μg',
        importance: 'Důležitý pro vstřebávání vápníku a vývoj kostí miminka.',
        sources: ['Slunce (15 min denně)', 'Tučné ryby', 'Vejce', 'Fortifikované mléko'],
      },
    ],
    recommendedFoods: [
      { name: 'Celozrnný chléb', category: 'Obiloviny', reason: 'Zdroj kyseliny listové a vlákniny' },
      { name: 'Špenát a brokolice', category: 'Zelenina', reason: 'Bohaté na kyselinu listovou a železo' },
      { name: 'Čočka a fazole', category: 'Luštěniny', reason: 'Bílkoviny, železo, kyselina listová' },
      { name: 'Banány', category: 'Ovoce', reason: 'Vitamín B6 proti nevolnosti' },
      { name: 'Zázvorový čaj', category: 'Nápoje', reason: 'Zmírňuje ranní nevolnosti' },
      { name: 'Suchary a krekry', category: 'Pečivo', reason: 'Pomáhají proti nevolnosti nalačno' },
      { name: 'Kuřecí vývar', category: 'Polévky', reason: 'Lehký na žaludek, hydratace' },
      { name: 'Ořechy (vlašské, mandle)', category: 'Svačiny', reason: 'Omega-3, bílkoviny, zdravé tuky' },
    ],
    avoidFoods: [
      { name: 'Syrové maso (tatarák, carpaccio)', category: 'Maso', reason: 'Riziko toxoplazmózy a salmonely' },
      { name: 'Sushi se syrovými rybami', category: 'Ryby', reason: 'Riziko parazitů a bakterií' },
      { name: 'Měkké plísňové sýry (brie, camembert)', category: 'Mléčné', reason: 'Riziko listeriózy' },
      { name: 'Alkohol', category: 'Nápoje', reason: 'Může způsobit fetální alkoholový syndrom' },
      { name: 'Nepasterizované mléko a výrobky', category: 'Mléčné', reason: 'Riziko listeriózy' },
      { name: 'Syrová vejce (tiramisu, domácí majonéza)', category: 'Vejce', reason: 'Riziko salmonely' },
      { name: 'Nadměrné množství kofeinu (nad 200 mg/den)', category: 'Nápoje', reason: 'Zvyšuje riziko potratu' },
      { name: 'Játra (nadměrně)', category: 'Maso', reason: 'Příliš vitamínu A může škodit plodu' },
    ],
    sampleMealPlan: [
      {
        day: 'Pondělí',
        meals: [
          { type: 'snídaně', description: 'Ovesná kaše s banánem a vlašskými ořechy' },
          { type: 'svačina', description: 'Jablko s mandlovým máslem' },
          { type: 'oběd', description: 'Čočková polévka s celozrnným chlebem' },
          { type: 'odpolední svačina', description: 'Řecký jogurt s medem' },
          { type: 'večeře', description: 'Kuřecí prsa s brokolicí a rýží' },
        ],
      },
      {
        day: 'Úterý',
        meals: [
          { type: 'snídaně', description: 'Celozrnný toast s avokádem a vejcem' },
          { type: 'svačina', description: 'Hrst mandlí a sušené meruňky' },
          { type: 'oběd', description: 'Bramborová polévka, kuřecí salát' },
          { type: 'odpolední svačina', description: 'Mrkev a hummus' },
          { type: 'večeře', description: 'Těstoviny s rajčatovou omáčkou a špenátem' },
        ],
      },
      {
        day: 'Středa',
        meals: [
          { type: 'snídaně', description: 'Jogurt s granolou a borůvkami' },
          { type: 'svačina', description: 'Banán' },
          { type: 'oběd', description: 'Fazolový guláš s chlebem' },
          { type: 'odpolední svačina', description: 'Celozrnné krekry se sýrem' },
          { type: 'večeře', description: 'Pečený losos s bramborovou kaší a zeleninou' },
        ],
      },
    ],
    tips: [
      'Jezte menší porce častěji (5-6x denně) – pomůže to proti nevolnosti.',
      'Mějte vždy po ruce suchary nebo krekry pro případ nevolnosti.',
      'Pijte dostatek tekutin – alespoň 2 litry denně.',
      'Pokud zvracíte, doplňujte minerály a elektrolyty.',
      'Kyselina listová je v prvním trimestru naprosto klíčová – užívejte doplňky.',
    ],
  },
  {
    trimester: 2,
    title: '2. trimestr (14.–26. týden)',
    calorieIncrease: 340,
    keyNutrients: [
      {
        name: 'Vápník',
        dailyAmount: '1000 mg',
        importance:
          'Miminko nyní buduje kostru. Pokud nepřijímáte dost vápníku, tělo ho odebere z vašich kostí.',
        sources: ['Mléko a jogurty', 'Sýry (tvrdé)', 'Brokolice', 'Mandle', 'Sardinky'],
      },
      {
        name: 'Omega-3 (DHA)',
        dailyAmount: '200–300 mg',
        importance: 'Klíčové pro vývoj mozku a zraku miminka. Druhý trimestr je obdobím rychlého růstu mozku.',
        sources: ['Losos', 'Sardinky', 'Chia semínka', 'Vlašské ořechy', 'Lněné semínko'],
      },
      {
        name: 'Bílkoviny',
        dailyAmount: '75–100 g',
        importance: 'Stavební materiál pro rostoucí tkáně miminka. V 2. trimestru potřebujete o 25 g více.',
        sources: ['Maso', 'Ryby', 'Vejce', 'Luštěniny', 'Tofu', 'Mléčné výrobky'],
      },
      {
        name: 'Hořčík',
        dailyAmount: '350 mg',
        importance: 'Zmírňuje křeče v nohou a pomáhá s kvalitou spánku.',
        sources: ['Hořká čokoláda', 'Banány', 'Špenát', 'Mandle', 'Avokádo'],
      },
      {
        name: 'Železo',
        dailyAmount: '27 mg',
        importance: 'Objem krve se zvyšuje o 50 %. Železo je nezbytné pro přenos kyslíku.',
        sources: ['Červené maso', 'Špenát', 'Čočka', 'Sušené meruňky', 'Dýňová semínka'],
      },
    ],
    recommendedFoods: [
      { name: 'Losos a sardinky', category: 'Ryby', reason: 'Omega-3 DHA pro vývoj mozku' },
      { name: 'Jogurt a kefír', category: 'Mléčné', reason: 'Vápník, probiotika pro trávení' },
      { name: 'Vejce', category: 'Bílkoviny', reason: 'Kompletní bílkovina, cholin pro mozek' },
      { name: 'Avokádo', category: 'Ovoce', reason: 'Zdravé tuky, kyselina listová, draslík' },
      { name: 'Batáty', category: 'Zelenina', reason: 'Vitamín A, vláknina, pomalé sacharidy' },
      { name: 'Chia semínka', category: 'Semínka', reason: 'Omega-3, vláknina, vápník' },
      { name: 'Červená paprika', category: 'Zelenina', reason: 'Vitamín C pomáhá vstřebávat železo' },
      { name: 'Hovězí maso', category: 'Maso', reason: 'Železo, zinek, vitamín B12' },
    ],
    avoidFoods: [
      { name: 'Velké dravé ryby (tuňák, mečoun)', category: 'Ryby', reason: 'Vysoký obsah rtuti může škodit nervovému systému miminka' },
      { name: 'Alkohol', category: 'Nápoje', reason: 'Žádné množství alkoholu není bezpečné v těhotenství' },
      { name: 'Syrové maso a ryby', category: 'Maso', reason: 'Riziko bakteriální infekce' },
      { name: 'Přeslazené nápoje', category: 'Nápoje', reason: 'Zvyšují riziko gestačního diabetu' },
      { name: 'Nadměrně slané jídlo', category: 'Obecné', reason: 'Zvyšuje otoky a krevní tlak' },
      { name: 'Energetické nápoje', category: 'Nápoje', reason: 'Příliš kofeinu a umělých látek' },
    ],
    sampleMealPlan: [
      {
        day: 'Pondělí',
        meals: [
          { type: 'snídaně', description: 'Scrambled eggs s celozrnným toastem a avokádem' },
          { type: 'svačina', description: 'Smoothie z banánu, špenátu a jogurtu' },
          { type: 'oběd', description: 'Hovězí guláš s knedlíky a zelím' },
          { type: 'odpolední svačina', description: 'Cottage cheese s ořechy' },
          { type: 'večeře', description: 'Pečený losos s batátami a salátem' },
        ],
      },
      {
        day: 'Úterý',
        meals: [
          { type: 'snídaně', description: 'Ovesné vločky se chia semínky a ovocem' },
          { type: 'svačina', description: 'Řecký jogurt s medem a ořechy' },
          { type: 'oběd', description: 'Kuřecí vývar s nudlemi, salát' },
          { type: 'odpolední svačina', description: 'Celozrnné krekry s hummusem' },
          { type: 'večeře', description: 'Tofu stir-fry s rýží a zeleninou' },
        ],
      },
      {
        day: 'Středa',
        meals: [
          { type: 'snídaně', description: 'Celozrnné palačinky s tvarohem a borůvkami' },
          { type: 'svačina', description: 'Jablko s arašídovým máslem' },
          { type: 'oběd', description: 'Čočkový salát s fetou a zeleninou' },
          { type: 'odpolední svačina', description: 'Smoothie z manga a kokosového mléka' },
          { type: 'večeře', description: 'Špagety bolognese s parmazánem' },
        ],
      },
    ],
    tips: [
      'Nyní potřebujete o 340 kcal denně navíc – to je asi jako jeden jogurt s ovocem a ořechy.',
      'Zvyšte příjem bílkovin – snažte se o 75-100 g denně.',
      'Omega-3 DHA je teď klíčová pro mozek miminka – jezte ryby 2x týdně.',
      'Vitamín C (paprika, citrusy) pomáhá vstřebávat železo z rostlinných zdrojů.',
      'Pokud máte křeče v nohou, zkuste zvýšit příjem hořčíku.',
    ],
  },
  {
    trimester: 3,
    title: '3. trimestr (27.–40. týden)',
    calorieIncrease: 450,
    keyNutrients: [
      {
        name: 'Železo',
        dailyAmount: '27 mg',
        importance:
          'Ve třetím trimestru je riziko anémie nejvyšší. Dostatečné zásoby železa jsou důležité i pro porod.',
        sources: ['Červené maso', 'Špenát', 'Čočka', 'Dýňová semínka', 'Tmavá čokoláda'],
      },
      {
        name: 'Vápník',
        dailyAmount: '1000 mg',
        importance: 'Miminko ukládá nejvíce vápníku do kostí v posledních měsících.',
        sources: ['Mléčné výrobky', 'Sardinky s kostmi', 'Brokolice', 'Mandle', 'Fortifikované nápoje'],
      },
      {
        name: 'Vláknina',
        dailyAmount: '28 g',
        importance: 'Zácpa je ve 3. trimestru velmi běžná. Vláknina a dostatek tekutin pomáhají.',
        sources: ['Celozrnné výrobky', 'Ovoce', 'Zelenina', 'Luštěniny', 'Chia semínka'],
      },
      {
        name: 'Vitamín K',
        dailyAmount: '90 μg',
        importance: 'Důležitý pro srážlivost krve – připravuje tělo na porod.',
        sources: ['Listová zelenina (kapusta, špenát)', 'Brokolice', 'Zelí', 'Petržel'],
      },
      {
        name: 'DHA (Omega-3)',
        dailyAmount: '200–300 mg',
        importance: 'Mozek miminka roste nejrychleji v posledním trimestru.',
        sources: ['Losos', 'Sardinky', 'Vlašské ořechy', 'Fortifikovaná vejce'],
      },
    ],
    recommendedFoods: [
      { name: 'Datle', category: 'Ovoce', reason: 'Studie ukazují, že 6 datlí denně od 36. týdne může usnadnit porod' },
      { name: 'Maliny a malinový list (čaj)', category: 'Ovoce/Čaje', reason: 'Tradičně užívaný pro přípravu dělohy na porod' },
      { name: 'Ovesná kaše', category: 'Obiloviny', reason: 'Vláknina proti zácpě, pomalá energie' },
      { name: 'Mléčné výrobky', category: 'Mléčné', reason: 'Vápník pro finální vývoj kostí' },
      { name: 'Lehké polévky', category: 'Polévky', reason: 'Snadné trávení, když je žaludek stlačený' },
      { name: 'Švestky a sušené švestky', category: 'Ovoce', reason: 'Přirozený prostředek proti zácpě' },
      { name: 'Zelená listová zelenina', category: 'Zelenina', reason: 'Vitamín K, železo, kyselina listová' },
    ],
    avoidFoods: [
      { name: 'Velmi tučná jídla', category: 'Obecné', reason: 'Zhoršují pálení žáhy, které je nyní velmi časté' },
      { name: 'Velké porce najednou', category: 'Obecné', reason: 'Žaludek je stlačený – jezte raději menší porce' },
      { name: 'Pikantní jídla', category: 'Obecné', reason: 'Mohou zhoršit pálení žáhy' },
      { name: 'Alkohol', category: 'Nápoje', reason: 'Mozek miminka se stále vyvíjí' },
      { name: 'Syrové maso a ryby', category: 'Maso', reason: 'Riziko infekce přetrvává' },
    ],
    sampleMealPlan: [
      {
        day: 'Pondělí',
        meals: [
          { type: 'snídaně', description: 'Ovesná kaše s datlemi, ořechy a skořicí' },
          { type: 'svačina', description: 'Jogurt s čerstvým ovocem' },
          { type: 'oběd', description: 'Lehká kuřecí polévka s rýží, salát' },
          { type: 'odpolední svačina', description: 'Celozrnný chléb s cottage cheese' },
          { type: 'večeře', description: 'Pečená ryba s dušenou zeleninou' },
        ],
      },
      {
        day: 'Úterý',
        meals: [
          { type: 'snídaně', description: 'Celozrnný toast s tvarohovou pomazánkou' },
          { type: 'svačina', description: 'Banán a hrst mandlí' },
          { type: 'oběd', description: 'Bramboračka, celozrnný chléb' },
          { type: 'odpolední svačina', description: 'Smoothie z jahod a jogurtu' },
          { type: 'večeře', description: 'Kuřecí prsa se špenátem a bramborovou kaší' },
        ],
      },
      {
        day: 'Středa',
        meals: [
          { type: 'snídaně', description: 'Müsli s mlékem a sušeným ovocem' },
          { type: 'svačina', description: 'Mrkev s hummusem' },
          { type: 'oběd', description: 'Fazolová polévka, pečivo' },
          { type: 'odpolední svačina', description: 'Tvaroh s medem' },
          { type: 'večeře', description: 'Těstovinový salát s kuřecím masem a zeleninou' },
        ],
      },
    ],
    tips: [
      'Jezte 5-6 menších porcí denně – velké porce způsobují pálení žáhy.',
      'Pijte hodně vody a jezte vlákninu proti zácpě.',
      'Od 36. týdne zkuste jíst 6 datlí denně – studie ukazují pozitivní vliv na průběh porodu.',
      'Vyhněte se jídlu těsně před spaním kvůli refluxu.',
      'Připravte se na kojení – vitamín D a vápník jsou stále důležité.',
    ],
  },
]
