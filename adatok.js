/* Az ingatáblák adatai. Itt átírható minden címke, szín és mondat.
   cimke:       ami a táblán látszik
   szin:        a körcikk színe
   mondat:      ami a felolvasandó szövegbe (vagy a feladatok közé) kerül
   mondat2:     az életterületeknél az integráló szöveg mondata, az önakadályozásnál a megengedő mondat
   emlekezteto: csak a kezelőnek megjelenő figyelmeztetés
   Az idézőjelek és a sorvégi vesszők maradjanak a helyükön. */
const ADATOK = {
  igenNem: {
    cim: "Igen - Nem - Nem most",
    opciok: [
      { cimke: "IGEN", szin: "#bbf7d0" },
      { cimke: "NEM", szin: "#fecaca" },
      { cimke: "NEM MOST", szin: "#fde68a" }
    ]
  },
  szazalek: {
    cim: "Százalékos mérés",
    opciok: [
      { cimke: "0%", szin: "#86efac" },
      { cimke: "10%", szin: "#a7f3d0" },
      { cimke: "20%", szin: "#bbf7d0" },
      { cimke: "30%", szin: "#d9f99d" },
      { cimke: "40%", szin: "#ecfccb" },
      { cimke: "50%", szin: "#fef3c7" },
      { cimke: "60%", szin: "#fde68a" },
      { cimke: "70%", szin: "#fed7aa" },
      { cimke: "80%", szin: "#fdba74" },
      { cimke: "90%", szin: "#fecaca" },
      { cimke: "100%", szin: "#fca5a5" }
    ]
  },
  eletterulet: {
    cim: "Életterületek",
    opciok: [
      { cimke: "Munka/Hivatás", szin: "#fecaca", mondat: "Ezt a munkámban tapasztaltam.", mondat2: "Kis lépést teszek a munkámban." },
      { cimke: "Pénzügyek", szin: "#fed7aa", mondat: "Ezt a pénzügyeimben tapasztaltam.", mondat2: "Kis lépést teszek a pénzügyeimben." },
      { cimke: "Szerelem/Párkapcsolat", szin: "#fde68a", mondat: "Ezt a párkapcsolatomban tapasztaltam.", mondat2: "Kis lépést teszek a párkapcsolatomban." },
      { cimke: "Család", szin: "#d9f99d", mondat: "Ezt a családomban tapasztaltam.", mondat2: "Kis lépést teszek a családomban." },
      { cimke: "Egészség", szin: "#bbf7d0", mondat: "Ezt az egészségemben tapasztaltam.", mondat2: "Kis lépést teszek az egészségemért." },
      { cimke: "Barátságok", szin: "#99f6e4", mondat: "Ezt a barátságaimban tapasztaltam.", mondat2: "Kis lépést teszek a barátságaimban." },
      { cimke: "Lelki út", szin: "#bfdbfe", mondat: "Ezt a lelki utamon tapasztaltam.", mondat2: "Kis lépést teszek a lelki utamon." },
      { cimke: "Otthon/Lakhatás", szin: "#c7d2fe", mondat: "Ezt az otthonomban tapasztaltam.", mondat2: "Kis lépést teszek az otthonomban." },
      { cimke: "Szabadidő/Kedvtelés", szin: "#ddd6fe", mondat: "Ezt a szabadidőmben tapasztaltam.", mondat2: "Kis lépést teszek a szabadidőmért." },
      { cimke: "Alkotás", szin: "#e9d5ff", mondat: "Ezt az alkotásban tapasztaltam.", mondat2: "Kis lépést teszek az alkotásban." },
      { cimke: "Önértékelés/Önbizalom", szin: "#fbcfe8", mondat: "Ezt az önbizalmamban tapasztaltam.", mondat2: "Kis lépést teszek az önbizalmamért." },
      { cimke: "Szexualitás/Meghittség", szin: "#fca5a5", mondat: "Ezt a testi közelségben tapasztaltam.", mondat2: "Kis lépést teszek a meghittség felé." },
      { cimke: "Tanulás/Fejlődés", szin: "#a7f3d0", mondat: "Ezt a tanulásban tapasztaltam.", mondat2: "Kis lépést teszek a tanulásban." },
      { cimke: "Önkifejezés", szin: "#fef3c7", mondat: "Ezt az önkifejezésemben tapasztaltam.", mondat2: "Kis lépést teszek az önkifejezésemben." },
      { cimke: "Céltudatosság/Jövőkép", szin: "#c7d2fe", mondat: "Ezt a jövőképemben tapasztaltam.", mondat2: "Kis lépést teszek a jövőm felé." }
    ]
  },
  erzelmGyoker: {
    cim: "Érzelmi Gyökér",
    opciok: [
      { cimke: "Félelem/Szorongás", szin: "#fca5a5", mondat: "Érzem magamban a félelmet." },
      { cimke: "Harag/Düh", szin: "#fecaca", mondat: "Érzem magamban a haragot." },
      { cimke: "Szomorúság/Gyász", szin: "#bfdbfe", mondat: "Érzem magamban a szomorúságot." },
      { cimke: "Öröm (elfojtott)", szin: "#fde68a", mondat: "Érzem magamban az elfojtott örömöt." },
      { cimke: "Szeretet (hiánya)", szin: "#fbcfe8", mondat: "Érzem magamban a szeretet utáni vágyat." },
      { cimke: "Bizalom (hiánya)", szin: "#d1d5db", mondat: "Érzem magamban a bizalom utáni vágyat." },
      { cimke: "Bűntudat", szin: "#fed7aa", mondat: "Érzem magamban a bűntudatot." },
      { cimke: "Szégyen", szin: "#fcd34d", mondat: "Érzem magamban a szégyent." },
      { cimke: "Megvetés", szin: "#ddd6fe", mondat: "Érzem magamban a megvetést." },
      { cimke: "Undor", szin: "#99f6e4", mondat: "Érzem magamban az undort." },
      { cimke: "Meglepetés (trauma)", szin: "#fef3c7", mondat: "Érzem magamban a megrendülést." },
      { cimke: "Vágy/Hiány", szin: "#f9a8d4", mondat: "Érzem magamban a vágyakozást." },
      { cimke: "Érzelmi zsibbadás", szin: "#e5e7eb", mondat: "Érzem magamban a zsibbadtságot." },
      { cimke: "Fájdalom", szin: "#fca5a5", mondat: "Érzem magamban a fájdalmat." },
      { cimke: "Féltékenység", szin: "#f5d0fe", mondat: "Érzem magamban a féltékenységet." },
      { cimke: "Tehetetlenség", szin: "#fecdd3", mondat: "Érzem magamban a tehetetlenséget." },
      { cimke: "Elfojtott düh", szin: "#fed7aa", mondat: "Érzem magamban az elfojtott dühöt." },
      { cimke: "Magány", szin: "#c7d2fe", mondat: "Érzem magamban a magányt." }
    ]
  },
  erzelem: {
    cim: "Negatív Érzelmek",
    opciok: [
      { cimke: "Harag/Düh", szin: "#fecaca", mondat: "Érzem magamban a haragot." },
      { cimke: "Szomorúság/Bánat", szin: "#fca5a5", mondat: "Érzem magamban a szomorúságot." },
      { cimke: "Félelem/Aggodalom", szin: "#fcd5d5", mondat: "Érzem magamban a félelmet." },
      { cimke: "Bűntudat", szin: "#fed7aa", mondat: "Érzem magamban a bűntudatot." },
      { cimke: "Szégyen", szin: "#fcd5d5", mondat: "Érzem magamban a szégyent." },
      { cimke: "Feszültség", szin: "#fecaca", mondat: "Érzem magamban a feszültséget." },
      { cimke: "Irigység", szin: "#fca5a5", mondat: "Érzem magamban az irigységet." },
      { cimke: "Elhagyatottság", szin: "#fecdd3", mondat: "Érzem magamban az elhagyatottságot." },
      { cimke: "Reménytelenség", szin: "#fca5a5", mondat: "Érzem magamban a reménytelenséget." },
      { cimke: "Csalódottság", szin: "#fed7aa", mondat: "Érzem magamban a csalódottságot." },
      { cimke: "Kishitűség", szin: "#fcd5d5", mondat: "Érzem magamban a kishitűséget." },
      { cimke: "Befelé fordított düh", szin: "#fecaca", mondat: "Érzem magamban a befelé fordított dühöt." },
      { cimke: "Megkeseredés", szin: "#fca5a5", mondat: "Érzem magamban a keserűséget." }
    ]
  },
  trauma: {
    cim: "Érzékeny életesemények",
    opciok: [
      { cimke: "Nincs ilyen esemény", szin: "#bbf7d0" },
      { cimke: "Megszégyenítés", szin: "#fca5a5" },
      { cimke: "Bántalmazás", szin: "#fcd5d5" },
      { cimke: "Elhanyagolás", szin: "#fecaca" },
      { cimke: "Szexuális trauma", szin: "#fecdd3", emlekezteto: "Csak neked, a kezelőnek: az inga jelzése önmagában nem bizonyítja, hogy ilyen esemény történt. Ne mondd ki tényként. Arról beszéljetek, amit a kliens maga hoz szóba. Ha megrendül, álljatok meg, és javasolj pszichológus vagy traumaterapeuta segítséget." },
      { cimke: "Érzelmi befolyásolás", szin: "#fca5a5" },
      { cimke: "Családi viszály", szin: "#fed7aa" },
      { cimke: "Válás", szin: "#fde68a" },
      { cimke: "Haláleset", szin: "#fecaca" },
      { cimke: "Veszteség", szin: "#fca5a5" },
      { cimke: "Baleset", szin: "#fcd5d5" },
      { cimke: "Betegség", szin: "#fed7aa" },
      { cimke: "Iskolai bántalmazás", szin: "#fecaca" },
      { cimke: "Elárulás", szin: "#fca5a5" },
      { cimke: "Ismétlődő kudarc", szin: "#fcd5d5" },
      { cimke: "Öröklött trauma", szin: "#fecdd3" },
      { cimke: "Orvosi beavatkozás", szin: "#fed7aa" },
      { cimke: "Természeti csapás", szin: "#fde68a" },
      { cimke: "Háborús trauma", szin: "#fecaca" },
      { cimke: "Szülési trauma", szin: "#fca5a5" }
    ]
  },
  lelkiSerules: {
    cim: "Lelki Sérülések",
    opciok: [
      { cimke: "Elutasítás", szin: "#fca5a5" },
      { cimke: "Elhagyás", szin: "#fcd34d" },
      { cimke: "Megalázás", szin: "#fdba74" },
      { cimke: "Árulás", szin: "#d8b4fe" },
      { cimke: "Igazságtalanság", szin: "#bfdbfe" },
      { cimke: "Láthatatlanság", szin: "#a5f3fc" },
      { cimke: "Meg nem értés/Meg nem hallgatás", szin: "#99f6e4" },
      { cimke: "Érzelmi elhanyagolás", szin: "#bbf7d0" },
      { cimke: "Testi elhanyagolás", szin: "#fde68a" },
      { cimke: "Túlvédés", szin: "#fecaca" },
      { cimke: "Határok átlépése", szin: "#ddd6fe" },
      { cimke: "Szülői szerep rákényszerítése", szin: "#fbcfe8" },
      { cimke: "Bűnbakképzés", szin: "#fecdd3" },
      { cimke: "Kirekesztés", szin: "#fed7aa" },
      { cimke: "Érzelmi zsarolás", szin: "#fef3c7" },
      { cimke: "Valóság tagadása", szin: "#ccfbf1" },
      { cimke: "Állandó bírálat", szin: "#c7d2fe" },
      { cimke: "Összehasonlítás", szin: "#ddd6fe" },
      { cimke: "Feltételes szeretet", szin: "#fbcfe8" },
      { cimke: "Túlterhelés", szin: "#fcd5d5" }
    ]
  },
  kapcsolat: {
    cim: "Kapcsolati Gyökér",
    opciok: [
      { cimke: "Én magam", szin: "#e9d5ff", mondat: "Békét kötök önmagammal." },
      { cimke: "Anya", szin: "#fbcfe8", mondat: "Visszaadom anyámnak, ami az övé." },
      { cimke: "Apa", szin: "#bfdbfe", mondat: "Visszaadom apámnak, ami az övé." },
      { cimke: "Nevelő/Gondviselő", szin: "#d9f99d", mondat: "Visszaadom a nevelőmnek, ami az övé." },
      { cimke: "Testvér", szin: "#bbf7d0", mondat: "Visszaadom a testvéremnek, ami az övé." },
      { cimke: "Gyerek", szin: "#fde68a", mondat: "Visszaadom a gyermekemnek, ami az övé." },
      { cimke: "Társ/Házastárs", szin: "#fecaca", mondat: "Visszaadom a társamnak, ami az övé." },
      { cimke: "Volt társ", szin: "#fcd5d5", mondat: "Visszaadom a volt társamnak, ami az övé." },
      { cimke: "Barát", szin: "#a7f3d0", mondat: "Visszaadom a barátomnak, ami az övé." },
      { cimke: "Munkatárs", szin: "#c7d2fe", mondat: "Visszaadom a munkatársamnak, ami az övé." },
      { cimke: "Főnök", szin: "#e9d5ff", mondat: "Visszaadom a főnökömnek, ami az övé." },
      { cimke: "Tanár/Segítő", szin: "#ddd6fe", mondat: "Visszaadom a tanáromnak, ami az övé." },
      { cimke: "Nagyszülő", szin: "#fed7aa", mondat: "Visszaadom a nagyszülőmnek, ami az övé." },
      { cimke: "Rokon", szin: "#fcd34d", mondat: "Visszaadom a rokonomnak, ami az övé." },
      { cimke: "Isten/Magasabb Én", szin: "#f5d0fe", mondat: "Rábízom magam arra, ami nagyobb nálam." },
      { cimke: "Ősök/Előző nemzedék", szin: "#c7d2fe", mondat: "Visszaadom az őseimnek, ami az övék." }
    ]
  },
  eredet: {
    cim: "Blokk Eredete",
    opciok: [
      { cimke: "0-3 év", szin: "#fecaca" },
      { cimke: "3-7 év", szin: "#fed7aa" },
      { cimke: "7-14 év", szin: "#fde68a" },
      { cimke: "14-21 év", szin: "#d9f99d" },
      { cimke: "21-35 év", szin: "#bbf7d0" },
      { cimke: "35-50 év", szin: "#a7f3d0" },
      { cimke: "50+ év", szin: "#99f6e4" },
      { cimke: "Méhen belül", szin: "#fca5a5" },
      { cimke: "Születés", szin: "#fcd5d5" },
      { cimke: "Múlt élet", szin: "#ddd6fe" },
      { cimke: "Felmenőktől", szin: "#e9d5ff" }
    ]
  },
  hiedelem: {
    cim: "Korlátozó Hiedelmek",
    opciok: [
      { cimke: "Nem vagyok elég jó", szin: "#d1d5db", mondat: "Leteszem azt a régi hitet, hogy kevés vagyok." },
      { cimke: "Nem érdemlem meg", szin: "#e5e7eb", mondat: "Leteszem azt a régi hitet, hogy a jó csak másoknak jár." },
      { cimke: "Nem vagyok szerethető", szin: "#d1d5db", mondat: "Leteszem azt a régi hitet, hogy a szeretet elkerül engem." },
      { cimke: "Gyenge vagyok", szin: "#e5e7eb", mondat: "Leteszem azt a régi hitet, hogy gyenge vagyok." },
      { cimke: "Mindig kudarcot vallok", szin: "#d1d5db", mondat: "Leteszem azt a régi hitet, hogy kudarc vár rám." },
      { cimke: "Veszélyes a siker", szin: "#e5e7eb", mondat: "Leteszem azt a régi hitet, hogy a siker veszélyes." },
      { cimke: "Nem lehetek boldog", szin: "#d1d5db", mondat: "Leteszem azt a régi hitet, hogy a boldogság másoké." },
      { cimke: "Nem vagyok tehetséges", szin: "#e5e7eb", mondat: "Leteszem azt a régi hitet, hogy kevés a tehetségem." },
      { cimke: "Sosem változhatok", szin: "#d1d5db", mondat: "Leteszem azt a régi hitet, hogy minden marad a régiben." },
      { cimke: "Mindent egyedül kell megoldanom", szin: "#e5e7eb", mondat: "Leteszem azt a régi hitet, hogy mindent egyedül kell megoldanom." },
      { cimke: "Veszélyes kifejezni magam", szin: "#d1d5db", mondat: "Leteszem azt a régi hitet, hogy veszélyes kifejezni magam." },
      { cimke: "Mindig beteg vagyok", szin: "#e5e7eb", mondat: "Leteszem azt a régi hitet, hogy a betegség határoz meg engem." },
      { cimke: "Nem bízhatok senkiben", szin: "#d1d5db", mondat: "Leteszem azt a régi hitet, hogy mindenkitől tartanom kell." },
      { cimke: "A pénz rossz", szin: "#e5e7eb", mondat: "Leteszem azt a régi hitet, hogy a pénz rossz." }
    ]
  },
  test: {
    cim: "Testtájékok",
    opciok: [
      { cimke: "Fej/Agy", szin: "#e9d5ff", mondat: "A fejem megpihen." },
      { cimke: "Torok/Nyak", szin: "#ddd6fe", mondat: "A torkom és a nyakam ellazul." },
      { cimke: "Szív/Mellkas", szin: "#d8b4fe", mondat: "A mellkasom ellazul." },
      { cimke: "Tüdő/Légzés", szin: "#f3e8ff", mondat: "A légzésem lelassul." },
      { cimke: "Gyomor/Has", szin: "#e9d5ff", mondat: "A hasam ellazul." },
      { cimke: "Máj/Epehólyag", szin: "#f3e8ff", mondat: "A jobb oldalam a bordáim alatt ellazul." },
      { cimke: "Vese", szin: "#d8b4fe", mondat: "A derekam két oldala ellazul." },
      { cimke: "Hát/Gerinc", szin: "#ddd6fe", mondat: "A hátam ellazul." },
      { cimke: "Derék/Ágyék", szin: "#e9d5ff", mondat: "A derekam ellazul." },
      { cimke: "Csípő/Medence", szin: "#e0d5f5", mondat: "A csípőm ellazul." },
      { cimke: "Váll/Kar/Kéz", szin: "#d4c5f9", mondat: "A vállam leereszkedik, és a karom elnehezül." },
      { cimke: "Láb/Térd", szin: "#e9d5ff", mondat: "A lábam biztosan tart engem." },
      { cimke: "Bőr", szin: "#ddd6fe", mondat: "A bőröm megnyugszik." }
    ]
  },
  csakra: {
    cim: "Csakrák",
    opciok: [
      { cimke: "Gyökér csakra", szin: "#fecaca" },
      { cimke: "Szakrális csakra", szin: "#fed7aa" },
      { cimke: "Napfonat csakra", szin: "#fde68a" },
      { cimke: "Szív csakra", szin: "#bbf7d0" },
      { cimke: "Torok csakra", szin: "#bfdbfe" },
      { cimke: "Harmadik szem", szin: "#ddd6fe" },
      { cimke: "Korona csakra", szin: "#e9d5ff" }
    ]
  },
  blokkJelleg: {
    cim: "Blokk Jellege",
    opciok: [
      { cimke: "Érzelmi", szin: "#fecaca" },
      { cimke: "Gondolati", szin: "#fed7aa" },
      { cimke: "Testi", szin: "#fde68a" },
      { cimke: "Energiaszintű", szin: "#fef3c7" },
      { cimke: "Szellemi", szin: "#d9f99d" },
      { cimke: "Sorsszerű/Karmikus", szin: "#bbf7d0" },
      { cimke: "Családi", szin: "#99f6e4" },
      { cimke: "Ősi/Nemzedéki", szin: "#a5f3fc" },
      { cimke: "Társadalmi/Közös", szin: "#bfdbfe" },
      { cimke: "Kapcsolati", szin: "#c7d2fe" }
    ]
  },
  vedekezes: {
    cim: "Védekezési Mechanizmus",
    opciok: [
      { cimke: "Tagadás", szin: "#fca5a5" },
      { cimke: "Elfojtás", szin: "#fcd5d5" },
      { cimke: "Kivetítés", szin: "#fecaca" },
      { cimke: "Ésszerűsítés", szin: "#fecdd3" },
      { cimke: "Ellensúlyozás", szin: "#fca5a5" },
      { cimke: "Elkerülés", szin: "#fed7aa" },
      { cimke: "Támadás", szin: "#fde68a" },
      { cimke: "Tökéletességre törekvés", szin: "#fef3c7" },
      { cimke: "Irányítás", szin: "#fef9d5" },
      { cimke: "Függőség", szin: "#d9f99d" },
      { cimke: "Leválás önmagamról", szin: "#bbf7d0" },
      { cimke: "Humor", szin: "#d9f99d" },
      { cimke: "Túlgondolás", szin: "#a7f3d0" },
      { cimke: "Ábrándozás/Menekülés", szin: "#99f6e4" },
      { cimke: "Burkolt támadás", szin: "#fcd5d5" },
      { cimke: "Érzelmi távolságtartás", szin: "#e5e7eb" }
    ]
  },
  szerepek: {
    cim: "Életszerepek",
    opciok: [
      { cimke: "Szülő", szin: "#fecaca", mondat: "Ezt szülőként is megéltem." },
      { cimke: "Gyermek", szin: "#fed7aa", mondat: "Ezt gyermekként is megéltem." },
      { cimke: "Társ/Házastárs", szin: "#fbcfe8", mondat: "Ezt társként is megéltem." },
      { cimke: "Dolgozó/Szakember", szin: "#bfdbfe", mondat: "Ezt a hivatásomban is megéltem." },
      { cimke: "Barát", szin: "#bbf7d0", mondat: "Ezt barátként is megéltem." },
      { cimke: "Vezető", szin: "#fde68a", mondat: "Ezt vezetőként is megéltem." },
      { cimke: "Tanuló", szin: "#e9d5ff", mondat: "Ezt tanulóként is megéltem." },
      { cimke: "Alkotó/Művész", szin: "#a7f3d0", mondat: "Ezt alkotóként is megéltem." },
      { cimke: "Gondoskodó", szin: "#fca5a5", mondat: "Ezt gondoskodóként is megéltem." },
      { cimke: "Áldozat", szin: "#fcd5d5", mondat: "Ezt áldozatként is megéltem." },
      { cimke: "Megmentő", szin: "#d9f99d", mondat: "Ezt megmentőként is megéltem." },
      { cimke: "Hős", szin: "#fef3c7", mondat: "Ezt hősként is megéltem." },
      { cimke: "Tanár/Segítő", szin: "#ddd6fe", mondat: "Ezt segítőként is megéltem." },
      { cimke: "Testvér", szin: "#c7d2fe", mondat: "Ezt testvérként is megéltem." },
      { cimke: "Közösségi tag", szin: "#99f6e4", mondat: "Ezt egy közösség tagjaként is megéltem." }
    ]
  },
  szabotazs: {
    cim: "Önakadályozó Minták",
    opciok: [
      { cimke: "Halogatás", szin: "#fca5a5", mondat: "Felismerem, hogy időnként elhalasztom, ami fontos nekem.", mondat2: "Megengedem magamnak, hogy a saját tempómban elkezdjem." },
      { cimke: "Túlvállalás", szin: "#fed7aa", mondat: "Felismerem, hogy időnként többet vállalok, mint amennyit szeretnék.", mondat2: "Megengedem magamnak, hogy annyit vállaljak, amennyi jólesik." },
      { cimke: "Megfelelési kényszer", szin: "#fde68a", mondat: "Felismerem, hogy időnként mások elvárásait helyezem előre.", mondat2: "Megengedem magamnak, hogy a saját szükségleteimet is figyelembe vegyem." },
      { cimke: "Önkritika", szin: "#fcd5d5", mondat: "Felismerem, hogy időnként szigorú vagyok magammal.", mondat2: "Megengedem magamnak, hogy kedvesen beszéljek magammal." },
      { cimke: "Félelem a sikertől", szin: "#fecaca", mondat: "Felismerem, hogy időnként tartok a sikertől.", mondat2: "Megengedem magamnak, hogy örüljek annak, ami sikerül." },
      { cimke: "Kudarcra ítélés", szin: "#fecdd3", mondat: "Felismerem, hogy időnként előre kudarcot várok.", mondat2: "Megengedem magamnak, hogy esélyt adjak magamnak." },
      { cimke: "Segítség elutasítása", szin: "#fef3c7", mondat: "Felismerem, hogy időnként egyedül cipelem a terhet.", mondat2: "Megengedem magamnak, hogy elfogadjam a segítséget." },
      { cimke: "Kétkedés", szin: "#e5e7eb", mondat: "Felismerem, hogy időnként kételkedem magamban.", mondat2: "Megengedem magamnak, hogy bízzak a döntéseimben." },
      { cimke: "Hirtelen cselekvés", szin: "#fed7aa", mondat: "Felismerem, hogy időnként elhamarkodva cselekszem.", mondat2: "Megengedem magamnak, hogy megálljak egy lélegzetre." },
      { cimke: "Félbehagyás", szin: "#fca5a5", mondat: "Felismerem, hogy időnként félbehagyom, amit elkezdtem.", mondat2: "Megengedem magamnak, hogy kis lépésekben haladjak." },
      { cimke: "Tétlenség", szin: "#d1d5db", mondat: "Felismerem, hogy időnként kivárok, amikor léphetnék.", mondat2: "Megengedem magamnak, hogy megtegyem az első kis lépést." },
      { cimke: "Önfeladás", szin: "#fcd5d5", mondat: "Felismerem, hogy időnként háttérbe szorítom magam.", mondat2: "Megengedem magamnak, hogy helyet adjak önmagamnak." },
      { cimke: "Összehasonlítás", szin: "#fecaca", mondat: "Felismerem, hogy időnként másokhoz mérem magam.", mondat2: "Megengedem magamnak, hogy a saját utamat járjam." },
      { cimke: "Érzelmi kimerülés", szin: "#fed7aa", mondat: "Felismerem, hogy időnként a végsőkig hajtom magam.", mondat2: "Megengedem magamnak, hogy időben megpihenjek." },
      { cimke: "Kapcsolatok rontása", szin: "#fca5a5", mondat: "Felismerem, hogy időnként eltávolítom, aki közel van hozzám.", mondat2: "Megengedem magamnak, hogy közel engedjem, aki jó hozzám." }
    ]
  },
  haszon: {
    cim: "A minta védelmi szerepe",
    opciok: [
      { cimke: "Biztonság/Védelem", szin: "#bbf7d0", mondat: "Ez a minta eddig biztonságot adott nekem." },
      { cimke: "Figyelem kapása", szin: "#bfdbfe", mondat: "Ez a minta eddig figyelmet adott nekem." },
      { cimke: "Irányítás megtartása", szin: "#fde68a", mondat: "Ez a minta eddig irányítást adott nekem." },
      { cimke: "Tehermentesülés", szin: "#fed7aa", mondat: "Ez a minta eddig tehermentességet adott nekem." },
      { cimke: "Szeretet/Elfogadás keresése", szin: "#fbcfe8", mondat: "Ez a minta eddig elfogadást adott nekem." },
      { cimke: "Együttérzés", szin: "#fca5a5", mondat: "Ez a minta eddig együttérzést adott nekem." },
      { cimke: "Hovatartozás", szin: "#fecaca", mondat: "Ez a minta eddig hovatartozást adott nekem." },
      { cimke: "Fájdalom távol tartása", szin: "#e5e7eb", mondat: "Ez a minta eddig enyhülést adott nekem." },
      { cimke: "Változás elkerülése", szin: "#d9f99d", mondat: "Ez a minta eddig állandóságot adott nekem." },
      { cimke: "Kényelem fenntartása", szin: "#a7f3d0", mondat: "Ez a minta eddig kényelmet adott nekem." },
      { cimke: "Közelség megtartása", szin: "#fcd5d5", mondat: "Ez a minta eddig közelséget adott nekem." },
      { cimke: "Harag kifejezése", szin: "#fed7aa", mondat: "Ez a minta eddig hangot adott nekem." },
      { cimke: "Visszahúzódás/Elszigetelődés", szin: "#c7d2fe", mondat: "Ez a minta eddig menedéket adott nekem." },
      { cimke: "Mások segítsége", szin: "#99f6e4", mondat: "Ez a minta eddig segítséget adott nekem." },
      { cimke: "Igazolás", szin: "#fef3c7", mondat: "Ez a minta eddig magyarázatot adott nekem." }
    ]
  },
  fogadalom: {
    cim: "Fogadalmak és eskük",
    opciok: [
      { cimke: "Nincs fogadalom", szin: "#bbf7d0" },
      { cimke: "Sosem lesz jobb", szin: "#fca5a5", mondat: "Elengedem azt a régi fogadalmat, hogy minden nehéz marad." },
      { cimke: "Nem bízom meg senkiben", szin: "#fecaca", mondat: "Elengedem azt a régi fogadalmat, hogy távol tartok mindenkit." },
      { cimke: "Sosem engedem el", szin: "#fcd5d5", mondat: "Elengedem azt a régi fogadalmat, hogy örökké kapaszkodom." },
      { cimke: "Mindig erősnek kell lennem", szin: "#fed7aa", mondat: "Elengedem azt a régi fogadalmat, hogy mindig erősnek kell lennem." },
      { cimke: "Nem mutatok érzelmeket", szin: "#e5e7eb", mondat: "Elengedem azt a régi fogadalmat, hogy elrejtem az érzéseimet." },
      { cimke: "Nem lesz senki fontosabb", szin: "#fecdd3", mondat: "Elengedem azt a régi fogadalmat, hogy egyetlen embernek adom a szívemet." },
      { cimke: "Nem engedem meg magamnak", szin: "#fca5a5", mondat: "Elengedem azt a régi fogadalmat, hogy lemondok a jóról." },
      { cimke: "Mindig áldozatot hozok", szin: "#fed7aa", mondat: "Elengedem azt a régi fogadalmat, hogy mindig áldozatot hozok." },
      { cimke: "Sosem bocsátok meg", szin: "#fecaca", mondat: "Elengedem azt a régi fogadalmat, hogy örökké haragszom." },
      { cimke: "Mindig csendben maradok", szin: "#fcd5d5", mondat: "Elengedem azt a régi fogadalmat, hogy mindig csendben maradok." },
      { cimke: "Egyedül vagyok biztonságban", szin: "#e5e7eb", mondat: "Elengedem azt a régi fogadalmat, hogy egyedül maradok." },
      { cimke: "Hű maradok a családi mintához", szin: "#fca5a5", mondat: "Elengedem azt a régi fogadalmat, hogy a családi mintát követem." },
      { cimke: "Mindig védekeznem kell", szin: "#fed7aa", mondat: "Elengedem azt a régi fogadalmat, hogy mindig védekeznem kell." },
      { cimke: "Sosem változom meg", szin: "#fecaca", mondat: "Elengedem azt a régi fogadalmat, hogy örökre ugyanilyen maradok." }
    ]
  },
  mikroszkop: {
    cim: "Mikroszkóp - Mélyebb Vizsgálat",
    opciok: [
      { cimke: "Nincs további réteg", szin: "#bbf7d0" },
      { cimke: "Korábbi élet", szin: "#e9d5ff" },
      { cimke: "Családi/Nemzedéki minta", szin: "#ddd6fe" },
      { cimke: "Mélyebb sebzettség", szin: "#fca5a5" },
      { cimke: "Másik énrész", szin: "#bfdbfe" },
      { cimke: "Árnyékoldal", szin: "#c7d2fe" },
      { cimke: "Lelki szerződés", szin: "#f5d0fe" },
      { cimke: "Energiakötődés", szin: "#fbcfe8" },
      { cimke: "Ősi/Közös fájdalom", szin: "#fecdd3" },
      { cimke: "Belső gyermek", szin: "#a7f3d0" },
      { cimke: "Kimondatlan szükséglet", szin: "#fde68a" },
      { cimke: "Megoldatlan ellentét", szin: "#fed7aa" },
      { cimke: "További érzelmi réteg", szin: "#fecaca" },
      { cimke: "Szellemi réteg", szin: "#d8b4fe" }
    ]
  },
  ujHit: {
    cim: "Új Hiedelmek",
    opciok: [
      { cimke: "Elég jó vagyok", szin: "#bbf7d0", mondat: "Elég jó vagyok." },
      { cimke: "Megérdemlem a jót", szin: "#a7f3d0", mondat: "Megérdemlem a jót." },
      { cimke: "Szerethető vagyok", szin: "#d9f99d", mondat: "Szerethető vagyok." },
      { cimke: "Erős vagyok", szin: "#fef3c7", mondat: "Erős vagyok." },
      { cimke: "Sikeresen élek", szin: "#fde68a", mondat: "Sikeresen élek." },
      { cimke: "Biztonságos sikeresnek lenni", szin: "#fed7aa", mondat: "Biztonságos sikeresnek lenni." },
      { cimke: "Boldog lehetek", szin: "#fde68a", mondat: "Boldog lehetek." },
      { cimke: "Tehetséges vagyok", szin: "#a7f3d0", mondat: "Tehetséges vagyok." },
      { cimke: "Képes vagyok változni", szin: "#99f6e4", mondat: "Képes vagyok változni." },
      { cimke: "Elfogadom a támogatást", szin: "#bbf7d0", mondat: "Elfogadom a támogatást." },
      { cimke: "Biztonságos kifejeznem magam", szin: "#bfdbfe", mondat: "Biztonságos kifejeznem magam." },
      { cimke: "Támogatom a testemet", szin: "#bbf7d0", mondat: "Támogatom a testemet." },
      { cimke: "Bízhatok másokban", szin: "#d8b4fe", mondat: "Bízhatok másokban." },
      { cimke: "A bőség természetes állapotom", szin: "#fde68a", mondat: "A bőség természetes állapotom." }
    ]
  },
  szinek: {
    cim: "Támogató színek",
    opciok: [
      { cimke: "Fehér (tisztítás)", szin: "#f9fafb", mondat: "Fehér fény vesz körül." },
      { cimke: "Arany (bőség)", szin: "#fde68a", mondat: "Arany fény vesz körül." },
      { cimke: "Rózsaszín (szeretet)", szin: "#fbcfe8", mondat: "Rózsaszín fény vesz körül." },
      { cimke: "Zöld (megújulás)", szin: "#bbf7d0", mondat: "Zöld fény vesz körül." },
      { cimke: "Kék (béke)", szin: "#bfdbfe", mondat: "Kék fény vesz körül." },
      { cimke: "Lila (szellemiség)", szin: "#e9d5ff", mondat: "Lila fény vesz körül." },
      { cimke: "Sárga (öröm)", szin: "#fef3c7", mondat: "Sárga fény vesz körül." },
      { cimke: "Narancs (alkotókedv)", szin: "#fed7aa", mondat: "Narancs fény vesz körül." },
      { cimke: "Piros (életerő)", szin: "#fecaca", mondat: "Piros fény vesz körül." },
      { cimke: "Türkiz (önkifejezés)", szin: "#99f6e4", mondat: "Türkiz fény vesz körül." },
      { cimke: "Ezüst (védelem)", szin: "#e5e7eb", mondat: "Ezüst fény vesz körül." },
      { cimke: "Indigó (megérzés)", szin: "#c7d2fe", mondat: "Indigó fény vesz körül." }
    ]
  },
  kristaly: {
    cim: "Támogató kristályok",
    opciok: [
      { cimke: "Malachit", szin: "#a7f3d0", mondat: "A malachit támogat." },
      { cimke: "Ametiszt", szin: "#e9d5ff", mondat: "Az ametiszt támogat." },
      { cimke: "Rózsakvarc", szin: "#fbcfe8", mondat: "A rózsakvarc támogat." },
      { cimke: "Citrin", szin: "#fde68a", mondat: "A citrin támogat." },
      { cimke: "Fekete Turmalin", szin: "#d1d5db", mondat: "A fekete turmalin támogat." },
      { cimke: "Labradorit", szin: "#bfdbfe", mondat: "A labradorit támogat." },
      { cimke: "Hegyikristály", szin: "#f9fafb", mondat: "A hegyikristály támogat." },
      { cimke: "Karneol", szin: "#fed7aa", mondat: "A karneol támogat." },
      { cimke: "Sodalit", szin: "#bfdbfe", mondat: "A sodalit támogat." },
      { cimke: "Tigrisszem", szin: "#fcd34d", mondat: "A tigrisszem támogat." },
      { cimke: "Aventurin", szin: "#bbf7d0", mondat: "Az aventurin támogat." },
      { cimke: "Holdkő", szin: "#f9fafb", mondat: "A holdkő támogat." },
      { cimke: "Jáspis", szin: "#fca5a5", mondat: "A jáspis támogat." },
      { cimke: "Akvamarin", szin: "#99f6e4", mondat: "Az akvamarin támogat." },
      { cimke: "Lepidolit", szin: "#ddd6fe", mondat: "A lepidolit támogat." }
    ]
  },
  eroforras: {
    cim: "Belső Erőforrások",
    opciok: [
      { cimke: "Belső béke", szin: "#fecaca", mondat: "Béke van bennem." },
      { cimke: "Nyugalom", szin: "#fed7aa", mondat: "Nyugodt vagyok, és ez megtart." },
      { cimke: "Biztonság", szin: "#fde68a", mondat: "Biztonságban vagyok önmagamban." },
      { cimke: "Bizalom", szin: "#d9f99d", mondat: "Bízom magamban." },
      { cimke: "Öröm", szin: "#bbf7d0", mondat: "Helyet adok az örömnek." },
      { cimke: "Szeretet", szin: "#99f6e4", mondat: "Szeretet él bennem." },
      { cimke: "Hála", szin: "#a5f3fc", mondat: "Hálás vagyok azért, ami van." },
      { cimke: "Remény", szin: "#bfdbfe", mondat: "Reménnyel nézek előre." },
      { cimke: "Belső erő", szin: "#c7d2fe", mondat: "Erős vagyok belül." },
      { cimke: "Bátorság", szin: "#ddd6fe", mondat: "Bátran lépek előre." },
      { cimke: "Kitartás", szin: "#e9d5ff", mondat: "Kitartó vagyok a saját utamon." },
      { cimke: "Türelem", szin: "#fbcfe8", mondat: "Türelmes vagyok magammal." },
      { cimke: "Önbecsülés", szin: "#fecaca", mondat: "Értékes vagyok." },
      { cimke: "Önazonosság", szin: "#fed7aa", mondat: "Önmagam vagyok." },
      { cimke: "Szabadság", szin: "#fde68a", mondat: "Szabadon választok." },
      { cimke: "Könnyedség", szin: "#d9f99d", mondat: "Könnyedén mozdulok tovább." },
      { cimke: "Tisztánlátás", szin: "#bbf7d0", mondat: "Tisztán látom a következő lépésemet." },
      { cimke: "Megérzés", szin: "#99f6e4", mondat: "Hallgatok a belső hangomra." },
      { cimke: "Bölcsesség", szin: "#a5f3fc", mondat: "A tapasztalataim bölcsebbé tesznek." },
      { cimke: "Alkotókedv", szin: "#bfdbfe", mondat: "Új megoldásokat találok." },
      { cimke: "Rugalmasság", szin: "#c7d2fe", mondat: "Rugalmasan alakulok a változással." },
      { cimke: "Életerő", szin: "#ddd6fe", mondat: "Életerő áramlik bennem." },
      { cimke: "Együttérzés", szin: "#e9d5ff", mondat: "Gyengéd vagyok magammal." },
      { cimke: "Egyensúly", szin: "#fbcfe8", mondat: "Egyensúlyban vagyok." },
      { cimke: "Jelenlét", szin: "#fecaca", mondat: "Jelen vagyok a testemben." },
      { cimke: "Tartás", szin: "#fed7aa", mondat: "Egyenes háttal állok az életemben." },
      { cimke: "Humor", szin: "#fde68a", mondat: "Mosolyogva is tudok tanulni." },
      { cimke: "Kapcsolódás", szin: "#d9f99d", mondat: "Kapcsolódom ahhoz, aki jót tesz nekem." }
    ]
  },
  onelfogadas: {
    cim: "Önelfogadás",
    opciok: [
      { cimke: "Az érzéseim", szin: "#fecaca", mondat: "Elfogadom, amit most érzek." },
      { cimke: "A múltam", szin: "#fed7aa", mondat: "Elfogadom, hogy a múltam hozzám tartozik." },
      { cimke: "A testem", szin: "#fde68a", mondat: "Elfogadom a testemet, amely hordoz engem." },
      { cimke: "A tempóm", szin: "#d9f99d", mondat: "Elfogadom a saját tempómat." },
      { cimke: "A hibáim", szin: "#bbf7d0", mondat: "Elfogadom, hogy a hibáimból tanulok." },
      { cimke: "A határaim", szin: "#99f6e4", mondat: "Elfogadom, hogy határaim vannak." },
      { cimke: "Szükségleteim", szin: "#a5f3fc", mondat: "Elfogadom, hogy szükségleteim vannak." },
      { cimke: "A haragom", szin: "#bfdbfe", mondat: "Elfogadom a haragomat, amely jelez nekem." },
      { cimke: "A félelmem", szin: "#c7d2fe", mondat: "Elfogadom a félelmemet, amely óvni akart." },
      { cimke: "A szomorúságom", szin: "#ddd6fe", mondat: "Elfogadom a szomorúságomat, és időt adok neki." },
      { cimke: "Sebezhetőségem", szin: "#e9d5ff", mondat: "Elfogadom, hogy érzékeny vagyok." },
      { cimke: "Az erőm", szin: "#fbcfe8", mondat: "Elfogadom az erőmet." },
      { cimke: "A döntéseim", szin: "#fecaca", mondat: "Elfogadom a régi döntéseimet." },
      { cimke: "A másságom", szin: "#fed7aa", mondat: "Elfogadom, hogy egyedi vagyok." },
      { cimke: "Belső gyermek", szin: "#fde68a", mondat: "Elfogadom a bennem élő gyermeket." },
      { cimke: "A segítség", szin: "#d9f99d", mondat: "Elfogadom, hogy segítséget kérhetek." },
      { cimke: "A pihenésem", szin: "#bbf7d0", mondat: "Elfogadom, hogy pihenésre van szükségem." },
      { cimke: "Egész önmagam", szin: "#99f6e4", mondat: "Elfogadom magamat így, ahogy most vagyok." }
    ]
  },
  ujValasztas: {
    cim: "Új Választások",
    opciok: [
      { cimke: "Határt húzok", szin: "#fecaca", mondat: "Azt választom, hogy kimondom a határaimat." },
      { cimke: "Igent mondok", szin: "#fed7aa", mondat: "Azt választom, hogy igent mondok magamra." },
      { cimke: "Pihenek", szin: "#fde68a", mondat: "Azt választom, hogy időben megpihenek." },
      { cimke: "Segítség", szin: "#d9f99d", mondat: "Azt választom, hogy segítséget kérek." },
      { cimke: "Kimondom", szin: "#bbf7d0", mondat: "Azt választom, hogy kimondom, amit érzek." },
      { cimke: "Elengedem", szin: "#99f6e4", mondat: "Azt választom, hogy elengedem a régit." },
      { cimke: "Bízom", szin: "#a5f3fc", mondat: "Azt választom, hogy lépésenként bizalmat adok." },
      { cimke: "Lelassítok", szin: "#bfdbfe", mondat: "Azt választom, hogy lelassítok." },
      { cimke: "Elkezdem", szin: "#c7d2fe", mondat: "Azt választom, hogy ma elkezdem." },
      { cimke: "Befejezem", szin: "#ddd6fe", mondat: "Azt választom, hogy befejezem, amit elkezdtem." },
      { cimke: "Döntök", szin: "#e9d5ff", mondat: "Azt választom, hogy magam döntök." },
      { cimke: "Örülök", szin: "#fbcfe8", mondat: "Azt választom, hogy észreveszem a jót." },
      { cimke: "Elfogadok", szin: "#fecaca", mondat: "Azt választom, hogy elfogadom, amit kapok." },
      { cimke: "Magam felé", szin: "#fed7aa", mondat: "Azt választom, hogy magamra is figyelek." },
      { cimke: "Az elég jó", szin: "#fde68a", mondat: "Azt választom, hogy az elég jó is elég." },
      { cimke: "Megmutatom", szin: "#d9f99d", mondat: "Azt választom, hogy megmutatom magam." },
      { cimke: "Kapcsolódom", szin: "#bbf7d0", mondat: "Azt választom, hogy támogató emberekhez kapcsolódom." },
      { cimke: "Visszaadom", szin: "#99f6e4", mondat: "Azt választom, hogy a más terhét visszaadom." },
      { cimke: "Tanulok", szin: "#a5f3fc", mondat: "Azt választom, hogy tanulok a helyzetből." },
      { cimke: "Kipróbálom", szin: "#bfdbfe", mondat: "Azt választom, hogy kipróbálok valami újat." },
      { cimke: "Megállok", szin: "#c7d2fe", mondat: "Azt választom, hogy válasz előtt levegőt veszek." },
      { cimke: "Kedves vagyok", szin: "#ddd6fe", mondat: "Azt választom, hogy kedvesen beszélek magammal." },
      { cimke: "Játszom", szin: "#e9d5ff", mondat: "Azt választom, hogy több játékot engedek az életembe." },
      { cimke: "A saját utam", szin: "#fbcfe8", mondat: "Azt választom, hogy a saját utamat járom." }
    ]
  },
  eszkoz: {
    cim: "Integrációs Eszközök",
    opciok: [
      { cimke: "Lassú légzés", szin: "#fecaca", mondat: "Naponta egyszer lélegezz két percig lassan, hosszabb kilégzéssel." },
      { cimke: "Földelés", szin: "#fed7aa", mondat: "Állj egy percig mindkét talpadon, és figyeld meg a talajt magad alatt." },
      { cimke: "Napló", szin: "#fde68a", mondat: "Írj esténként három mondatot arról, hogyan voltál ma." },
      { cimke: "Hálalista", szin: "#d9f99d", mondat: "Írj fel naponta három dolgot, amiért hálás vagy." },
      { cimke: "Séta", szin: "#bbf7d0", mondat: "Sétálj naponta legalább tíz percet, a magad tempójában." },
      { cimke: "Természet", szin: "#99f6e4", mondat: "Tölts a héten egy órát a természetben." },
      { cimke: "Felolvasás", szin: "#a5f3fc", mondat: "Olvasd fel reggelente az integráló szövegedet." },
      { cimke: "Tükörgyakorlat", szin: "#bfdbfe", mondat: "Nézz a tükörbe, és mondj magadnak egy kedves mondatot." },
      { cimke: "Testfigyelés", szin: "#c7d2fe", mondat: "Lefekvés előtt figyeld végig a testedet a talpadtól a fejedig." },
      { cimke: "Kéz a szíven", szin: "#ddd6fe", mondat: "Tedd a kezed a szívedre, és vegyél öt nyugodt lélegzetet." },
      { cimke: "Rajzolás", szin: "#e9d5ff", mondat: "Rajzold le, milyen most az új érzés benned." },
      { cimke: "Zene", szin: "#fbcfe8", mondat: "Hallgass meg naponta egy zenét, amely megnyugtat." },
      { cimke: "Mozgás", szin: "#fecaca", mondat: "Mozgasd át a tested öt percig úgy, ahogy jólesik." },
      { cimke: "Csendidő", szin: "#fed7aa", mondat: "Tölts naponta öt percet csendben, telefon nélkül." },
      { cimke: "Levél magadnak", szin: "#fde68a", mondat: "Írj egy támogató levelet önmagadnak." },
      { cimke: "Egy kis lépés", szin: "#d9f99d", mondat: "Tegyél meg a héten egy kis lépést az új választásod felé." },
      { cimke: "Emlékeztető", szin: "#bbf7d0", mondat: "Tedd ki az új hited mondatát egy jól látható helyre." },
      { cimke: "Beszélgetés", szin: "#99f6e4", mondat: "Oszd meg egy megbízható emberrel, mi változott benned." }
    ]
  },
};

/* Semleges válaszok, hogy ne kelljen mindent egy kész kategóriába sorolni. Ezek a táblák végére kerülnek. */
const SEMLEGES = [
  { cimke: "Egyéb", szin: "#e5e7eb" },
  { cimke: "Több tényező együttesen", rovid: "Több tényező", szin: "#f3f4f6" },
  { cimke: "Nem egyértelmű", szin: "#e5e7eb" },
  { cimke: "Jelenleg nem releváns", rovid: "Nem releváns", szin: "#f3f4f6" }
];
["erzelmGyoker", "erzelem", "trauma", "lelkiSerules", "kapcsolat", "eredet", "hiedelem", "blokkJelleg", "vedekezes", "szerepek", "szabotazs", "haszon", "fogadalom", "mikroszkop"]
  .forEach(t => ADATOK[t].opciok.push(...SEMLEGES));

/* Átnevezett címkék (régi: új), hogy a félbehagyott alkalmak is folytathatók legyenek */
const ATNEVEZESEK = {
  eletterulet: {"Munka/Karrier":"Munka/Hivatás","Spiritualitás":"Lelki út","Szabadidő/Hobbik":"Szabadidő/Kedvtelés","Kreativitás/Alkotás":"Alkotás","Szexualitás/Intimitás":"Szexualitás/Meghittség","Kommunikáció":"Önkifejezés"},
  erzelem: {"Frusztráció":"Feszültség"},
  trauma: {"Nincs trauma":"Nincs ilyen esemény","Érzelmi manipuláció":"Érzelmi befolyásolás","Természeti katasztrófa":"Természeti csapás","Családi konfliktus":"Családi viszály"},
  lelkiSerules: {"Állandó kritika":"Állandó bírálat","Fizikai elhanyagolás":"Testi elhanyagolás"},
  kapcsolat: {"Partner/Házastárs":"Társ/Házastárs","Volt partner":"Volt társ","Kolléga":"Munkatárs","Tanár/Mentor":"Tanár/Segítő","Előző generáció/Ősök":"Ősök/Előző nemzedék"},
  eredet: {"Generációs":"Felmenőktől"},
  csakra: {"3. szem":"Harmadik szem"},
  blokkJelleg: {"Érzelmi blokk":"Érzelmi","Mentális blokk":"Gondolati","Fizikai blokk":"Testi","Energetikai blokk":"Energiaszintű","Spirituális blokk":"Szellemi","Karmikus blokk":"Sorsszerű/Karmikus","Családi blokk":"Családi","Ősi/Generációs blokk":"Ősi/Nemzedéki","Társadalmi/Kollektív blokk":"Társadalmi/Közös","Kapcsolati blokk":"Kapcsolati"},
  vedekezes: {"Kompenzáció":"Ellensúlyozás","Agresszió":"Támadás","Kontroll":"Irányítás","Disszociáció/Leválás":"Leválás önmagamról","Burkolt agresszió":"Burkolt támadás"},
  szerepek: {"Partner/Házastárs":"Társ/Házastárs","Tanár/Mentor":"Tanár/Segítő"},
  szabotazs: {"Impulzív viselkedés":"Hirtelen cselekvés","Passzivitás":"Tétlenség","Kapcsolati szabotázs":"Kapcsolatok rontása"},
  haszon: {"Kontroll fenntartása":"Irányítás megtartása"},
  mikroszkop: {"Korábbi élet/Karma":"Korábbi élet","Családi/Generációs minta":"Családi/Nemzedéki minta","Mélyebb traumaréteg":"Mélyebb sebzettség","Másik személyiségrész":"Másik énrész","Árnyék aspektus":"Árnyékoldal","Energetikus kötődés":"Energiakötődés","Ősi/Kollektív fájdalom":"Ősi/Közös fájdalom","Spirituális aspektus":"Szellemi réteg","Megoldatlan konfliktus":"Megoldatlan ellentét"},
  eroforras: {"Kreativitás":"Alkotókedv"},
  szinek: {"Zöld (gyógyulás)":"Zöld (megújulás)","Lila (spiritualitás)":"Lila (szellemiség)","Narancs (kreativitás)":"Narancs (alkotókedv)","Türkiz (kommunikáció)":"Türkiz (önkifejezés)"},
  eszkoz: {"Testpásztázás":"Testfigyelés"}
};

/* Lehetőségnyitó kérdések: a kulcsszó (legfeljebb 14 betű) látszik a körön, a kérdést kapja meg a kliens */
const KERDESEK = [
  { tema: "Önismeret", szin: "#fecaca", kerdesek: [
    { kulcsszo: "Felfedezés", kerdes: "Mit tudok ma magamról, amit régebben még kerestem?" },
    { kulcsszo: "Önazonosság", kerdes: "Mikor érzem magam leginkább önmagamnak?" },
    { kulcsszo: "Fontos", kerdes: "Mi az, ami igazán fontos nekem?" },
    { kulcsszo: "Büszkeség", kerdes: "Milyen tulajdonságomra vagyok büszke?" },
    { kulcsszo: "Szeretetem", kerdes: "Mit mond rólam az, ahogyan másokat szeretek?" },
    { kulcsszo: "Vágyam", kerdes: "Mire vágyom, amikor csend van bennem?" },
    { kulcsszo: "Figyelem", kerdes: "Melyik részem szeretne most több figyelmet?" },
    { kulcsszo: "Kíváncsiság", kerdes: "Mit kezdenék el, ha kíváncsi lennék magamra?" },
    { kulcsszo: "Gondolkodás", kerdes: "Mit szeretek abban, ahogyan gondolkodom?" },
    { kulcsszo: "Változás", kerdes: "Miben változtam az elmúlt évben?" },
    { kulcsszo: "Mások szeme", kerdes: "Milyen szavakkal írna le valaki, aki szeret engem?" },
    { kulcsszo: "Megértés", kerdes: "Mit szeretnék jobban megérteni magamban?" }
  ] },
  { tema: "Érzések", szin: "#fed7aa", kerdesek: [
    { kulcsszo: "Üzenet", kerdes: "Melyik érzés látogatott meg ma, és mit üzent?" },
    { kulcsszo: "Nyugalom", kerdes: "Hol érzem a testemben a nyugalmat?" },
    { kulcsszo: "Segítség", kerdes: "Mi segít, amikor erős érzés jön?" },
    { kulcsszo: "Több hely", kerdes: "Melyik érzésnek adnék több helyet?" },
    { kulcsszo: "Könnyebbség", kerdes: "Mitől lesz könnyebb a szívem?" },
    { kulcsszo: "Nevetés", kerdes: "Mikor nevettem utoljára igazán?" },
    { kulcsszo: "Visszatérő", kerdes: "Mit szeretne tőlem az az érzés, amelyik gyakran visszatér?" },
    { kulcsszo: "Gyengédség", kerdes: "Hogyan tudok gyengéd lenni magamhoz egy nehéz napon?" },
    { kulcsszo: "Megosztás", kerdes: "Kinek tudom elmondani, amit érzek?" },
    { kulcsszo: "Színe", kerdes: "Milyen színe lenne a mai érzésemnek?" },
    { kulcsszo: "Nevet adok", kerdes: "Mi változik, amikor nevet adok az érzésemnek?" },
    { kulcsszo: "Elalvás", kerdes: "Milyen érzéssel szeretnék ma elaludni?" }
  ] },
  { tema: "Elengedés", szin: "#fde68a", kerdesek: [
    { kulcsszo: "Betöltött", kerdes: "Mi az, ami már betöltötte a szerepét az életemben?" },
    { kulcsszo: "Leteszem", kerdes: "Mit tehetek le ma, akár csak egy órára?" },
    { kulcsszo: "Felszabadul", kerdes: "Mennyi hely szabadul fel, ha elengedem ezt a terhet?" },
    { kulcsszo: "Megtöltöm", kerdes: "Mivel tölteném meg a felszabadult helyet?" },
    { kulcsszo: "Más terhe", kerdes: "Kinek a terhét viszem, és hogyan adhatom vissza?" },
    { kulcsszo: "Új mondat", kerdes: "Melyik régi mondatomat cserélném le egy újra?" },
    { kulcsszo: "Köszönet", kerdes: "Mit köszönök meg a réginek, mielőtt továbbmegyek?" },
    { kulcsszo: "Készen állok", kerdes: "Miről ismerem fel, hogy készen állok továbblépni?" },
    { kulcsszo: "Régi kötés", kerdes: "Melyik tárgy, hely vagy szokás köt a múlthoz?" },
    { kulcsszo: "Búcsú", kerdes: "Hogyan búcsúznék el szeretettel attól, ami véget ért?" },
    { kulcsszo: "Könnyű nap", kerdes: "Milyen lenne egy napom e teher nélkül?" },
    { kulcsszo: "Kis rész", kerdes: "Mi az a legkisebb rész, amit már most el tudok engedni?" }
  ] },
  { tema: "Kapcsolatok", szin: "#d9f99d", kerdesek: [
    { kulcsszo: "Biztonság", kerdes: "Kinek a közelében érzem magam biztonságban?" },
    { kulcsszo: "Vágyott", kerdes: "Milyen kapcsolatra vágyom?" },
    { kulcsszo: "Kimutatom", kerdes: "Hogyan mutatom ki, hogy szeretek valakit?" },
    { kulcsszo: "Így szeress", kerdes: "Hogyan szeretném, hogy engem szeressenek?" },
    { kulcsszo: "Határ", kerdes: "Hol lenne jó egy tisztább határ?" },
    { kulcsszo: "Kimondom", kerdes: "Mit szeretnék kimondani valakinek?" },
    { kulcsszo: "Tanítóm", kerdes: "Kitől tanultam meg valami értékeset?" },
    { kulcsszo: "Kérés", kerdes: "Mi változna, ha kérnék, amikor szükségem van valamire?" },
    { kulcsszo: "Több idő", kerdes: "Melyik kapcsolatomra szánnék több időt?" },
    { kulcsszo: "Amit hozok", kerdes: "Mit hozok én egy jó kapcsolatba?" },
    { kulcsszo: "Figyelnek rám", kerdes: "Mikor éreztem utoljára, hogy valaki igazán figyel rám?" },
    { kulcsszo: "Önmagam", kerdes: "Hogyan maradhatok önmagam mások mellett is?" }
  ] },
  { tema: "Test", szin: "#bbf7d0", kerdesek: [
    { kulcsszo: "Mit kér", kerdes: "Mit kér ma tőlem a testem?" },
    { kulcsszo: "Frissesség", kerdes: "Mitől érzem magam frissnek?" },
    { kulcsszo: "Mozgás", kerdes: "Milyen mozgás esik jól nekem?" },
    { kulcsszo: "Pihenés", kerdes: "Hogyan jelzi a testem, hogy pihennem kell?" },
    { kulcsszo: "Köszönet", kerdes: "Melyik testrészemnek mondanék ma köszönetet?" },
    { kulcsszo: "Otthon", kerdes: "Mikor érzem magam otthon a testemben?" },
    { kulcsszo: "Alvás", kerdes: "Mi segít nyugodtabban aludni?" },
    { kulcsszo: "Étel", kerdes: "Milyen étel ad nekem jó érzést és erőt?" },
    { kulcsszo: "Igen", kerdes: "Mi történik a testemben, amikor igent mondok?" },
    { kulcsszo: "Határ", kerdes: "Mi történik a testemben, amikor határt húzok?" },
    { kulcsszo: "Szokás", kerdes: "Milyen apró szokással gondoskodhatok a testemről?" },
    { kulcsszo: "Lazítás", kerdes: "Hol tudnék ma egy kicsit lazítani?" }
  ] },
  { tema: "Erőforrások", szin: "#99f6e4", kerdesek: [
    { kulcsszo: "Átsegített", kerdes: "Mi segített át eddig a nehéz időszakokon?" },
    { kulcsszo: "Erősség", kerdes: "Melyik erősségemre támaszkodhatok ma?" },
    { kulcsszo: "Mellettem", kerdes: "Ki áll mellettem?" },
    { kulcsszo: "Feltöltődés", kerdes: "Melyik helyen töltődöm fel?" },
    { kulcsszo: "Bátorság", kerdes: "Mikor voltam bátor?" },
    { kulcsszo: "Megoldottam", kerdes: "Mit sikerült már megoldanom, ami egykor nehéznek tűnt?" },
    { kulcsszo: "Reggeli erő", kerdes: "Mi ad nekem erőt reggelente?" },
    { kulcsszo: "Emlék", kerdes: "Melyik emlékem melegíti meg a szívemet?" },
    { kulcsszo: "Könnyen megy", kerdes: "Mit tudok jól, szinte erőfeszítés nélkül?" },
    { kulcsszo: "Támogatás", kerdes: "Milyen támogatást fogadnék el szívesen?" },
    { kulcsszo: "Képesség", kerdes: "Melyik képességemet használnám többször?" },
    { kulcsszo: "Bölcs részem", kerdes: "Mit mondana nekem most a legbölcsebb részem?" }
  ] },
  { tema: "Új választások", szin: "#a5f3fc", kerdesek: [
    { kulcsszo: "Szabadság", kerdes: "Mit választanék ma, ha szabadnak érezném magam?" },
    { kulcsszo: "Másképp", kerdes: "Hogyan válaszolnék másképp egy ismerős helyzetben?" },
    { kulcsszo: "Igen", kerdes: "Mire mondanék igent?" },
    { kulcsszo: "Nem", kerdes: "Mire mondanék békésen nemet?" },
    { kulcsszo: "Kis lépés", kerdes: "Mi a legkisebb lépés, amit ma megtehetek?" },
    { kulcsszo: "Nyugalom", kerdes: "Milyen döntés szolgálja a nyugalmamat?" },
    { kulcsszo: "Új esély", kerdes: "Mi történne, ha adnék magamnak még egy esélyt?" },
    { kulcsszo: "Szokás", kerdes: "Melyik szokásomat alakítanám át elsőként?" },
    { kulcsszo: "Bizalom", kerdes: "Mit tennék, ha bíznék magamban?" },
    { kulcsszo: "Lehetőség", kerdes: "Milyen lehetőséget veszek most észre?" },
    { kulcsszo: "Kipróbálom", kerdes: "Mit próbálnék ki pusztán kíváncsiságból?" },
    { kulcsszo: "Jó irány", kerdes: "Honnan fogom tudni, hogy jó irányba haladok?" }
  ] },
  { tema: "Önértékelés", szin: "#bfdbfe", kerdesek: [
    { kulcsszo: "Szeretem", kerdes: "Mit szeretek magamban?" },
    { kulcsszo: "Dicséret", kerdes: "Mit tettem ma, amiért megdicsérhetem magam?" },
    { kulcsszo: "Jó barát", kerdes: "Hogyan beszélnék magammal, ha a legjobb barátom lennék?" },
    { kulcsszo: "Értékem", kerdes: "Mitől vagyok értékes, akkor is, amikor pihenek?" },
    { kulcsszo: "Siker", kerdes: "Melyik sikeremet ünnepelném meg utólag?" },
    { kulcsszo: "Befogadom", kerdes: "Milyen dicséretet fogadnék be ma teljesen?" },
    { kulcsszo: "Elég jó", kerdes: "Hol lehetek elégedett az elég jóval?" },
    { kulcsszo: "Megérdemlem", kerdes: "Mit érdemlek meg, amit eddig halogattam?" },
    { kulcsszo: "Kedves nézés", kerdes: "Mi változik, ha kedvesen nézek magamra?" },
    { kulcsszo: "Fejlődés", kerdes: "Miben fejlődtem, amit mások talán észre sem vettek?" },
    { kulcsszo: "Megmutatom", kerdes: "Hogyan mutatnám meg jobban, ki vagyok?" },
    { kulcsszo: "Reggeli szó", kerdes: "Milyen mondatot szeretnék hallani magamtól minden reggel?" }
  ] },
  { tema: "Jövőkép", szin: "#c7d2fe", kerdesek: [
    { kulcsszo: "Egy év múlva", kerdes: "Milyen reggelre szeretnék ébredni egy év múlva?" },
    { kulcsszo: "Növekedés", kerdes: "Mi az, amit szívesen látnék növekedni az életemben?" },
    { kulcsszo: "Jövőbeli én", kerdes: "Mit üzen nekem a jövőbeli önmagam?" },
    { kulcsszo: "Gyakoribb", kerdes: "Milyen érzés legyen gyakoribb a hétköznapjaimban?" },
    { kulcsszo: "Álom", kerdes: "Melyik álmomat venném újra elő?" },
    { kulcsszo: "Kíváncsiság", kerdes: "Mi lenne lehetséges, ha a félelem helyét kíváncsiság venné át?" },
    { kulcsszo: "Tanulás", kerdes: "Mit szeretnék megtanulni?" },
    { kulcsszo: "Megosztom", kerdes: "Kivel osztanám meg az örömömet?" },
    { kulcsszo: "Ideális nap", kerdes: "Milyen lenne a számomra ideális nap?" },
    { kulcsszo: "Első jel", kerdes: "Mi az első jele annak, hogy változik az életem?" },
    { kulcsszo: "Jó emlék", kerdes: "Mit szeretnék magam mögött hagyni jó emlékként?" },
    { kulcsszo: "Kis mag", kerdes: "Milyen kis magot ültetek el ma a jövőmnek?" }
  ] },
  { tema: "Öröm és értelem", szin: "#ddd6fe", kerdesek: [
    { kulcsszo: "Mai öröm", kerdes: "Mi okozott ma örömet, akár egy pillanatra?" },
    { kulcsszo: "Időtlen", kerdes: "Mitől felejtem el az időt?" },
    { kulcsszo: "Hála", kerdes: "Miért vagyok ma hálás?" },
    { kulcsszo: "Gyerekkor", kerdes: "Mit szerettem gyerekként csinálni?" },
    { kulcsszo: "Szépség", kerdes: "Milyen szépséget vettem észre ma?" },
    { kulcsszo: "Értelem", kerdes: "Mikor érzem, hogy értelme van annak, amit teszek?" },
    { kulcsszo: "Adok", kerdes: "Mit adok szívesen másoknak?" },
    { kulcsszo: "Lelkesedés", kerdes: "Mi tesz lelkessé?" },
    { kulcsszo: "Játék", kerdes: "Hogyan vihetek több játékot a hetembe?" },
    { kulcsszo: "Szertartás", kerdes: "Melyik apró szertartás tenné szebbé a napomat?" },
    { kulcsszo: "Több vagyok", kerdes: "Mihez kapcsolódva érzem, hogy több vagyok a gondjaimnál?" },
    { kulcsszo: "Ünnep", kerdes: "Mit ünnepelhetek ma?" }
  ] }
];

/* Lehetséges összefüggések. Akkor jelenik meg a kérdés, ha mindkét csoportból van a kliens által megerősített válasz
   (a szám a lépés száma). A mondatok csak akkor kerülnek a szövegbe, ha a kliens az összefüggésre is igent mond. */
const OSSZEFUGGESEK = [
  { id: "megfeleles-tulvallalas", csoportok: [{"17":["Túlvállalás"]},{"17":["Megfelelési kényszer"]}],
    kerdes: "Lehet, hogy a megfelelés miatt vállalsz többet, mint amennyit szeretnél?",
    mondat: "Felismerem, hogy időnként a megfelelés miatt többet vállalok, mint amennyit szeretnék.",
    megenged: "Megengedem magamnak, hogy a saját szükségleteimet is figyelembe vegyem." },
  { id: "felelem-megfeleles", csoportok: [{"17":["Megfelelési kényszer"]},{"4":["Félelem/Szorongás"],"5":["Félelem/Aggodalom"]}],
    kerdes: "Lehet, hogy mások véleményétől tartva igyekszel megfelelni?",
    mondat: "Felismerem, hogy időnként mások véleményétől tartva igyekszem megfelelni.",
    megenged: "Megengedem magamnak, hogy a saját véleményem is számítson." },
  { id: "kudarc-halogatas", csoportok: [{"17":["Halogatás"]},{"10":["Mindig kudarcot vallok"],"17":["Kudarcra ítélés"]}],
    kerdes: "Lehet, hogy azért halogatsz, mert tartasz a kudarctól?",
    mondat: "Felismerem, hogy időnként a kudarctól tartva halogatok.",
    megenged: "Megengedem magamnak, hogy hibázva is tanuljak." },
  { id: "tokeletes-halogatas", csoportok: [{"15":["Tökéletességre törekvés"]},{"17":["Halogatás","Félbehagyás"]}],
    kerdes: "Lehet, hogy azért állsz meg, mert tökéletesen szeretnéd csinálni?",
    mondat: "Felismerem, hogy időnként a tökéletesre várva megállok.",
    megenged: "Megengedem magamnak, hogy az elég jó is elég legyen." },
  { id: "siker-megallas", csoportok: [{"10":["Veszélyes a siker"],"17":["Félelem a sikertől"]},{"17":["Halogatás","Félbehagyás","Tétlenség"]}],
    kerdes: "Lehet, hogy éppen a siker közelében állsz meg?",
    mondat: "Felismerem, hogy időnként a siker közelében megállok.",
    megenged: "Megengedem magamnak, hogy biztonságban érezzem magam a sikerben." },
  { id: "kevesnek-szigor", csoportok: [{"10":["Nem vagyok elég jó","Nem vagyok tehetséges"]},{"17":["Önkritika","Összehasonlítás"]}],
    kerdes: "Lehet, hogy azért vagy szigorú magaddal, mert kevésnek érzed magad?",
    mondat: "Felismerem, hogy időnként kevésnek érzem magam, és ezért szigorú vagyok magammal.",
    megenged: "Megengedem magamnak, hogy észrevegyem a saját értékeimet." },
  { id: "bizalom-segitseg", csoportok: [{"10":["Nem bízhatok senkiben"],"19":["Nem bízom meg senkiben","Egyedül vagyok biztonságban"]},{"17":["Segítség elutasítása"]}],
    kerdes: "Lehet, hogy azért nem kérsz segítséget, mert nehéz megbíznod másokban?",
    mondat: "Felismerem, hogy időnként egyedül cipelem a terhet, mert nehéz bizalmat adnom.",
    megenged: "Megengedem magamnak, hogy lépésenként bizalmat adjak." },
  { id: "egyedul-kimerules", csoportok: [{"10":["Mindent egyedül kell megoldanom"],"19":["Mindig erősnek kell lennem"]},{"17":["Érzelmi kimerülés","Túlvállalás"]}],
    kerdes: "Lehet, hogy azért fáradsz el, mert mindent egyedül viszel?",
    mondat: "Felismerem, hogy időnként elfáradok, mert mindent egyedül viszek.",
    megenged: "Megengedem magamnak, hogy megosszam a terheket." },
  { id: "magany-tavolsag", csoportok: [{"4":["Magány"],"5":["Elhagyatottság"]},{"15":["Érzelmi távolságtartás"],"17":["Kapcsolatok rontása"]}],
    kerdes: "Lehet, hogy azért húzódsz vissza, mert tartasz a csalódástól?",
    mondat: "Felismerem, hogy időnként a csalódástól tartva visszahúzódom.",
    megenged: "Megengedem magamnak, hogy közelebb engedjek valakit, akiben bízom." },
  { id: "harag-elfojtas", csoportok: [{"4":["Harag/Düh","Elfojtott düh"],"5":["Harag/Düh","Befelé fordított düh"]},{"15":["Elfojtás"],"19":["Nem mutatok érzelmeket","Mindig csendben maradok"]}],
    kerdes: "Lehet, hogy magadban tartod a haragodat?",
    mondat: "Felismerem, hogy időnként magamban tartom a haragomat.",
    megenged: "Megengedem magamnak, hogy nyugodtan kimondjam, ami zavar." },
  { id: "buntudat-onfeladas", csoportok: [{"4":["Bűntudat"],"5":["Bűntudat"]},{"17":["Önfeladás","Túlvállalás"],"19":["Mindig áldozatot hozok"]}],
    kerdes: "Lehet, hogy bűntudatból teszed magad háttérbe?",
    mondat: "Felismerem, hogy időnként bűntudatból háttérbe szorítom magam.",
    megenged: "Megengedem magamnak, hogy jó szívvel gondoskodjak magamról." },
  { id: "felelem-iranyitas", csoportok: [{"4":["Félelem/Szorongás"],"5":["Félelem/Aggodalom"]},{"15":["Irányítás"],"18":["Irányítás megtartása"]}],
    kerdes: "Lehet, hogy a félelem miatt szeretnél mindent kézben tartani?",
    mondat: "Felismerem, hogy időnként a félelem miatt mindent kézben szeretnék tartani.",
    megenged: "Megengedem magamnak, hogy rábízzak valamit másokra is." }
];

/* Kérdésajánlás: lépés száma → megerősített válasz → a kérdés témája és kulcsszava */
const AJANLASOK = {
  4: {
    "Félelem/Szorongás": ["Kapcsolatok:Biztonság","Erőforrások:Bátorság"],
    "Harag/Düh": ["Érzések:Üzenet","Érzések:Segítség"],
    "Szomorúság/Gyász": ["Érzések:Könnyebbség","Elengedés:Búcsú"],
    "Öröm (elfojtott)": ["Öröm és értelem:Mai öröm","Öröm és értelem:Játék"],
    "Szeretet (hiánya)": ["Kapcsolatok:Így szeress","Önértékelés:Szeretem"],
    "Bizalom (hiánya)": ["Új választások:Bizalom","Kapcsolatok:Biztonság"],
    "Bűntudat": ["Elengedés:Más terhe","Önértékelés:Jó barát"],
    "Szégyen": ["Önértékelés:Értékem","Érzések:Megosztás"],
    "Vágy/Hiány": ["Önismeret:Vágyam"],
    "Érzelmi zsibbadás": ["Érzések:Színe","Test:Otthon"],
    "Fájdalom": ["Érzések:Gyengédség","Erőforrások:Átsegített"],
    "Féltékenység": ["Kapcsolatok:Biztonság","Kapcsolatok:Így szeress"],
    "Tehetetlenség": ["Új választások:Kis lépés","Erőforrások:Erősség"],
    "Elfojtott düh": ["Kapcsolatok:Kimondom","Érzések:Nevet adok"],
    "Magány": ["Erőforrások:Mellettem","Kapcsolatok:Figyelnek rám"]
  },
  5: {
    "Harag/Düh": ["Érzések:Üzenet","Érzések:Segítség"],
    "Szomorúság/Bánat": ["Érzések:Könnyebbség","Érzések:Gyengédség"],
    "Félelem/Aggodalom": ["Kapcsolatok:Biztonság","Erőforrások:Bátorság"],
    "Bűntudat": ["Elengedés:Más terhe","Önértékelés:Jó barát"],
    "Szégyen": ["Önértékelés:Értékem","Érzések:Megosztás"],
    "Feszültség": ["Test:Lazítás","Érzések:Nyugalom"],
    "Irigység": ["Önismeret:Vágyam","Öröm és értelem:Hála"],
    "Elhagyatottság": ["Erőforrások:Mellettem","Kapcsolatok:Figyelnek rám"],
    "Reménytelenség": ["Erőforrások:Átsegített","Jövőkép:Első jel"],
    "Csalódottság": ["Új választások:Új esély","Elengedés:Felszabadul"],
    "Kishitűség": ["Erőforrások:Képesség","Önismeret:Büszkeség"],
    "Befelé fordított düh": ["Kapcsolatok:Kimondom","Érzések:Nevet adok"],
    "Megkeseredés": ["Elengedés:Köszönet","Öröm és értelem:Mai öröm"]
  },
  10: {
    "Nem vagyok elég jó": ["Önértékelés:Elég jó","Önértékelés:Értékem"],
    "Nem érdemlem meg": ["Önértékelés:Megérdemlem","Önértékelés:Befogadom"],
    "Nem vagyok szerethető": ["Önértékelés:Szeretem","Önismeret:Mások szeme"],
    "Gyenge vagyok": ["Erőforrások:Bátorság","Erőforrások:Erősség"],
    "Mindig kudarcot vallok": ["Erőforrások:Megoldottam","Új választások:Új esély"],
    "Veszélyes a siker": ["Önértékelés:Siker","Jövőkép:Kíváncsiság"],
    "Nem lehetek boldog": ["Öröm és értelem:Mai öröm","Jövőkép:Gyakoribb"],
    "Nem vagyok tehetséges": ["Erőforrások:Könnyen megy","Erőforrások:Képesség"],
    "Sosem változhatok": ["Önismeret:Változás","Önértékelés:Fejlődés"],
    "Mindent egyedül kell megoldanom": ["Erőforrások:Támogatás","Erőforrások:Mellettem"],
    "Veszélyes kifejezni magam": ["Kapcsolatok:Kimondom","Önértékelés:Megmutatom"],
    "Mindig beteg vagyok": ["Test:Mit kér","Test:Frissesség"],
    "Nem bízhatok senkiben": ["Kapcsolatok:Biztonság","Új választások:Bizalom"],
    "A pénz rossz": ["Önértékelés:Megérdemlem"]
  },
  17: {
    "Halogatás": ["Új választások:Kis lépés","Jövőkép:Kis mag"],
    "Túlvállalás": ["Kapcsolatok:Határ","Új választások:Nem"],
    "Megfelelési kényszer": ["Új választások:Szabadság","Kapcsolatok:Önmagam","Önértékelés:Megmutatom"],
    "Önkritika": ["Önértékelés:Jó barát","Önértékelés:Kedves nézés"],
    "Félelem a sikertől": ["Önértékelés:Siker","Jövőkép:Kíváncsiság"],
    "Kudarcra ítélés": ["Új választások:Új esély","Erőforrások:Megoldottam"],
    "Segítség elutasítása": ["Erőforrások:Támogatás","Kapcsolatok:Kérés"],
    "Kétkedés": ["Új választások:Bizalom","Erőforrások:Erősség"],
    "Hirtelen cselekvés": ["Érzések:Segítség","Új választások:Másképp"],
    "Félbehagyás": ["Új választások:Kis lépés","Önértékelés:Fejlődés"],
    "Tétlenség": ["Új választások:Kipróbálom","Jövőkép:Kis mag"],
    "Önfeladás": ["Kapcsolatok:Önmagam","Önismeret:Figyelem"],
    "Összehasonlítás": ["Önértékelés:Értékem","Önismeret:Büszkeség"],
    "Érzelmi kimerülés": ["Test:Pihenés","Erőforrások:Feltöltődés"],
    "Kapcsolatok rontása": ["Kapcsolatok:Vágyott","Kapcsolatok:Biztonság"]
  }
};
