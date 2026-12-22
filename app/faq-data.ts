/**
 * Frequently asked questions per service category.
 *
 * Medical copy: reviewed and approved by the clinic on 2026-09-18. New answers
 * and material edits need the same review. Do not state prices, success rates
 * or treatment durations as guarantees.
 *
 * TODO: move into the Tina schema so answers can be edited as content.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_BY_CATEGORY: Record<string, FaqItem[]> = {
  ortodontija: [
    {
      question: "Ali so nevidni aparati Invisalign in Spark primerni tudi za odrasle?",
      answer:
        "Da. Ortodontsko zdravljenje ni omejeno s starostjo – vse več odraslih se odloči za poravnavo zob. Pogoj je, da so zobje in obzobna tkiva zdravi. Nevidne opornice so med odraslimi posebej priljubljene, ker so v vsakdanjem in poslovnem okolju skoraj neopazne.",
    },
    {
      question: "Kakšna je razlika med nevidnim in klasičnim fiksnim aparatom?",
      answer:
        "Nevidni aparati Invisalign in Spark so serija prozornih snemnih opornic brez kovinskih nosilcev in žic. Snamete jih pred hranjenjem in umivanjem zob, zato je vzdrževanje ustne higiene enostavnejše. Klasični fiksni aparat je zalepljen na zobe in ga pacient ne more sam sneti, omogoča pa natančno premikanje zob v vseh smereh tudi pri zahtevnejših primerih. Katera rešitev je primernejša, ugotovimo na ortodontskem pregledu.",
    },
    {
      question: "Koliko ur na dan je treba nositi nevidne opornice?",
      answer:
        "Nevidne opornice Spark in Invisalign je priporočljivo nositi približno 22 ur na dan. Odstranite jih le pred hranjenjem, pitjem obarvanih pijač in umivanjem zob. Doslednost pri nošenju neposredno vpliva na potek in trajanje zdravljenja.",
    },
    {
      question: "Kaj je nebni ekspander za širjenje čeljusti?",
      answer:
        "Nebni ekspander je aparat za širjenje zgornje čeljusti. Poleg klasičnih fiksnih ekspanderjev, ki se aktivirajo z obračanjem vijaka, uporabljamo tudi snemne 3D natisnjene Invisalign nebne ekspanderje. Pacient dobi set aparatov za domov in jih po navodilu ortodonta menja sam.",
    },
    {
      question: "Kdaj je primeren prvi ortodontski pregled pri otroku?",
      answer:
        "Prvi pregled je smiseln že v času mlečnega ali mešanega zobovja, ko je mogoče rast usmerjati in pripraviti prostor za izrast stalnih zob. Natančen čas je odvisen od posameznega otroka – priporočamo posvet, da ocenimo razvoj in predlagamo primeren trenutek za začetek.",
    },
  ],

  protetika: [
    {
      question: "Kakšna je razlika med zobno krono, mostičkom in implantatom?",
      answer:
        "Krona pokrije in obnovi močno poškodovan ali oslabljen zob. Mostiček zapolni vrzel med manjkajočimi zobmi in se opira na sosednje zobe. Zobni implantat nadomesti zobno korenino in omogoča fiksno protetiko tudi tam, kjer ni naravnih zobnih opor. Katera rešitev je najprimernejša, določimo po kliničnem pregledu in rentgenski diagnostiki.",
    },
    {
      question: "Kaj so zobne luske (venirji) in kdaj so primerne?",
      answer:
        "Zobne luske so tanke keramične ali kompozitne prevleke na sprednji površini zoba. Uporabljajo se za izboljšanje oblike, velikosti in barve zob ter za obnovo simetrije nasmeha. Pogoj je zdravo zobno in obzobno tkivo – zato pred estetskim posegom vedno najprej saniramo morebitne težave.",
    },
    {
      question: "Kakšna je razlika med inlayem, onlayem in overlayem?",
      answer:
        "Vse tri so natančne keramične ali kompozitne nadgradnje, izdelane v zobnem laboratoriju. Inlay zapolni poškodovani notranji del zoba in ne sega čez grizne vršičke. Onlay pokriva tudi enega ali več griznih vršičkov. Overlay prekriva celotno grizno površino zoba in predstavlja rešitev med onlayem in klasično krono, pri kateri se ohrani več zdrave zobne strukture.",
    },
    {
      question: "Ali protetika lahko pomaga pri težavah s čeljustnim sklepom?",
      answer:
        "Da. Pravilno načrtovana protetika lahko pomaga pri razbremenitvi čeljustnega sklepa, stabilizaciji ugriza in izboljšanju funkcije zob. Pri bruksizmu in temporomandibularnih motnjah uporabljamo tudi stabilizacijske opornice. Obravnava se vedno začne z oceno stanja žvekalnega sistema.",
    },
    {
      question: "Kako dolgo traja izdelava protetične rešitve?",
      answer:
        "Trajanje je odvisno od vrste nadomestka in obsega dela. Postopek običajno zajema diagnostiko, pripravo zoba, odtis ali 3D skeniranje, izdelavo v zobotehničnem laboratoriju in preizkus prileganja. Konkreten časovni načrt predstavimo po pregledu.",
    },
  ],

  "splosno-zobozdravstvo": [
    {
      question: "Kako pogosto naj obiščem zobozdravnika?",
      answer:
        "Priporočamo preventivni pregled na pol leta. Redni pregledi omogočajo zgodnje odkrivanje kariesa in bolezni obzobnih tkiv, ko je zdravljenje enostavnejše in cenejše. Na željo vas na kontrolni pregled pokličemo sami.",
    },
    {
      question: "Zakaj je priporočljiva profesionalna ustna higiena?",
      answer:
        "Kljub rednemu čiščenju ostajajo mesta, ki so težje dostopna in kjer se zadržujejo zobne obloge. Te povzročijo vnetje dlesni, ki se lahko razširi v obzobna tkiva in kost. Profesionalna ustna higiena zajema odstranjevanje mehkih in trdih oblog, peskanje in poliranje zob. Priporočamo jo vsakih šest mesecev.",
    },
    {
      question: "Ali delate amalgamske (srebrne) plombe?",
      answer:
        "Ne – in v naši ordinaciji jih nismo delali nikoli. Amalgam vsebuje živo srebro, ki je strupeno, zato se v Sloveniji tudi v javnem zdravstvu ne uporablja več. Uporabljamo bele, kompozitno-keramične zalivke, ki se s posebnimi premazi lepijo v pripravljen zob. Pri tem ohranimo več zdravega zoba kot pri amalgamu, hkrati pa se materiali po odtenkih ujemajo z naravnimi zobmi.",
    },
    {
      question: "Kaj je koreninsko (endodontsko) zdravljenje?",
      answer:
        "Gre za zdravljenje koreninskih kanalov, kadar pride do vnetja ali odmrtja zobne pulpe. Cilj je natančno odstraniti vneto tkivo in bakterije iz koreninskih kanalov ter preprečiti širjenje vnetja v kost. Uporabljamo strojno širjenje kanalov in merjenje dolžine z apeks lokatorjem.",
    },
    {
      question: "Kako poteka beljenje zob in ali je varno?",
      answer:
        "Pred beljenjem je potreben stomatološki pregled – zobje morajo biti sanirani in dlesni zdrave. Uporabljamo metodo z individualno izdelano plastično folijo, ki jo z belilnim gelom nosite doma med spanjem. Najpogostejši stranski učinek beljenja so občutljivi zobje, zato priporočamo beljenje s folijami namesto beljenja z lučjo ali laserjem – tak postopek je bolj kontroliran in manj agresiven, zato so zobje praviloma manj občutljivi. Beljenje ne vpliva na obstoječe plombe in prevleke.",
    },
  ],
};
