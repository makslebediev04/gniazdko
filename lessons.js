// Format lekcji:
// # temat | tytuł | sytuacja
// = angielski | polski | przykład z *fragmentem do luki*
// > kto | angielski | polski   ("Ty" = kwestie użytkownika)
// ? pytanie | dobra odpowiedź | zła | zła
// Kolejność lekcji i słówek jest kluczem zapisanego postępu: nowe dopisuj na końcu.
const LESSONS_SRC = `
# praca | Pierwszy dzień na budowie | Zgłaszasz się na bramie i dowiadujesz się, gdzie jest szkolenie.
= site induction | szkolenie wstępne na budowie | Everyone must complete the *site induction* before starting work.
= sign in | wpisać się na listę, zameldować się | Please *sign in* at the gate every morning.
= PPE | środki ochrony indywidualnej | You can't enter the data hall without full *PPE*.
= hard hat | kask ochronny | Your *hard hat* has to be worn at all times.
= muster point | punkt zbiórki | If the alarm goes off, walk to the *muster point*.
= subcontractor | podwykonawca | We work for an electrical *subcontractor*.
= to be in charge of | odpowiadać za, kierować | Anna *is in charge of* safety on this site.
> Ochrona | Good morning. Is this your first day on site? | Dzień dobry. To pana pierwszy dzień na budowie?
> Ty | Yes, it is. I'm an electrician with the electrical subcontractor. | Tak. Jestem elektrykiem u podwykonawcy elektrycznego.
> Ochrona | Fine. Can I see your ID and your HMS card, please? | Dobrze. Mogę zobaczyć dowód i kartę HMS?
> Ty | Here you are. Where does the site induction take place? | Proszę. Gdzie odbywa się szkolenie wstępne?
> Ochrona | In the blue cabin, at half past seven. Do you have all your PPE? | W niebieskim kontenerze, o wpół do ósmej. Ma pan wszystkie środki ochrony?
> Ty | I've got boots, glasses and a hard hat, but I still need a hi-vis vest. | Mam buty, okulary i kask, ale potrzebuję jeszcze kamizelki odblaskowej.
> Ochrona | They'll give you one at the induction. The muster point is next to the main gate. | Dostanie pan na szkoleniu. Punkt zbiórki jest obok głównej bramy.
> Ty | Thanks. And who is in charge of the electrical work? | Dzięki. A kto odpowiada za prace elektryczne?
? What does the electrician still need? | A hi-vis vest | A hard hat | Safety boots
? Where is the muster point? | Next to the main gate | In the blue cabin | In the data hall

# silownia | Zapisujesz się na siłownię | Szukasz karnetu na kilka miesięcy, bez długiej umowy.
= membership | karnet, członkostwo | I'd like a *membership* for three months.
= joining fee | opłata wpisowa | Is there a *joining fee*?
= notice period | okres wypowiedzenia | The *notice period* is one month.
= opening hours | godziny otwarcia | What are your *opening hours* at the weekend?
= changing room | szatnia | The *changing rooms* are downstairs.
= locker | szafka | Bring your own padlock for the *locker*.
= to freeze a membership | zawiesić karnet | Can I *freeze my membership* when I go home?
> Recepcja | Hi there! How can I help you? | Cześć! W czym mogę pomóc?
> Ty | Hi. I'm working here for a few months and I'm looking for a gym. | Cześć. Pracuję tu przez kilka miesięcy i szukam siłowni.
> Recepcja | Great. We have a monthly membership with no long contract. | Świetnie. Mamy karnet miesięczny bez długiej umowy.
> Ty | That sounds good. Is there a joining fee or a notice period? | Brzmi nieźle. Płaci się wpisowe? Jest okres wypowiedzenia?
> Recepcja | There's no joining fee, but the notice period is one month. | Wpisowego nie ma, ale okres wypowiedzenia to miesiąc.
> Ty | I travel home every few weeks. Can I freeze my membership then? | Co kilka tygodni wracam do domu. Mogę wtedy zawiesić karnet?
> Recepcja | Yes, for up to thirty days a year. Just send us an email. | Tak, do trzydziestu dni w roku. Wystarczy wysłać nam maila.
> Ty | Perfect. I start work early, so what are your opening hours? | Świetnie. Wcześnie zaczynam pracę, więc od której jest otwarte?
? How long is the notice period? | One month | Thirty minutes | There isn't one
? Why does he want to freeze his membership? | He goes home every few weeks | He is injured | The gym is too expensive

# praca | Poranna odprawa | Brygadzista omawia plan dnia i zagrożenia.
= toolbox talk | krótka odprawa BHP | The *toolbox talk* starts at seven sharp.
= hazard | zagrożenie | What's the main *hazard* in this area?
= permit to work | pozwolenie na pracę | We can't start without a *permit to work*.
= risk assessment | ocena ryzyka | Please read and sign the *risk assessment*.
= to carry out | wykonać, przeprowadzić | We will *carry out* the tests after lunch.
= to be behind schedule | mieć opóźnienie | We're two days *behind schedule*.
= overhead work | prace nad głową, na wysokości | There is *overhead work* in corridor B today.
> Brygadzista | Morning, everyone. Let's start the toolbox talk. | Dzień dobry wszystkim. Zaczynamy odprawę.
> Brygadzista | There's overhead work in corridor B, so that area is closed until noon. | W korytarzu B trwają prace na wysokości, więc jest zamknięty do południa.
> Ty | We planned to pull cables there this morning. Should we switch to another area? | Mieliśmy tam rano ciągnąć kable. Mamy przejść w inne miejsce?
> Brygadzista | Yes, please start in electrical room two instead. | Tak, zacznijcie zamiast tego w rozdzielni numer dwa.
> Ty | Do we need a new permit to work for that room? | Potrzebujemy nowego pozwolenia na pracę w tym pomieszczeniu?
> Brygadzista | You do. I'll have it ready in fifteen minutes. | Tak. Będę je miał gotowe za piętnaście minut.
> Ty | All right. In the meantime we'll go through the risk assessment. | W porządku. W międzyczasie przejrzymy ocenę ryzyka.
> Brygadzista | Good. We're a day behind schedule, but nobody takes shortcuts. | Dobrze. Mamy dzień opóźnienia, ale nikt nie idzie na skróty.
? Why is corridor B closed? | There is overhead work | The permit has expired | The cables are missing
? What will the team do while they wait? | Go through the risk assessment | Pull cables in corridor B | Have lunch

# odzywianie | Zakupy po pracy | Twojego serka zabrakło, więc szukasz czegoś innego z białkiem.
= aisle | alejka w sklepie | The rice is in *aisle* four.
= cottage cheese | serek wiejski | *Cottage cheese* is cheap and full of protein.
= wholegrain | pełnoziarnisty | I prefer *wholegrain* bread.
= lean meat | chude mięso | Chicken breast is a *lean meat*.
= to be out of stock | być niedostępnym, wyprzedanym | Sorry, the eggs *are out of stock*.
= use-by date | termin przydatności do spożycia | Always check the *use-by date* on fresh meat.
= on offer | w promocji | Salmon is *on offer* this week.
> Ty | Excuse me, where can I find cottage cheese? | Przepraszam, gdzie znajdę serek wiejski?
> Sprzedawca | It's in aisle six, next to the yoghurts. | W alejce szóstej, obok jogurtów.
> Ty | I looked there, but the shelf was empty. | Patrzyłem tam, ale półka była pusta.
> Sprzedawca | Oh, then it's out of stock. We'll get more tomorrow morning. | A, to się skończył. Jutro rano będzie dostawa.
> Ty | Is there anything similar with a lot of protein? | Jest coś podobnego z dużą ilością białka?
> Sprzedawca | Try skyr. It has about eleven grams of protein per hundred grams. | Niech pan spróbuje skyru. Ma około jedenastu gramów białka na sto gramów.
> Ty | Good idea. And is the chicken breast still on offer? | Dobry pomysł. A pierś z kurczaka jest jeszcze w promocji?
> Sprzedawca | Yes, until Sunday. Just check the use-by date, it's quite short. | Tak, do niedzieli. Proszę tylko sprawdzić termin, jest dość krótki.
? What does the shop assistant recommend? | Skyr | Wholegrain bread | Salmon
? Until when is the chicken on offer? | Until Sunday | Until tomorrow morning | Until Friday

# praca | Narzędzia i materiały | Czegoś brakuje, więc idziesz do magazynu.
= wire strippers | ściągacz izolacji | Have you seen my *wire strippers*?
= crimping tool | praska do końcówek | We need a hydraulic *crimping tool* for these lugs.
= cable lug | końcówka kablowa, oczko | Check the size of the *cable lug* before you crimp it.
= torque wrench | klucz dynamometryczny | Every busbar joint is tightened with a *torque wrench*.
= ferrule | tulejka na przewód | Put a *ferrule* on every fine-stranded wire.
= to run out of | wyczerpać zapas czegoś | We've *run out of* cable ties.
= spare | zapasowy | Do you have a *spare* battery for this drill?
> Ty | Hi. We've run out of cable lugs in electrical room two. | Cześć. Skończyły nam się końcówki kablowe w rozdzielni numer dwa.
> Magazynier | Which size do you need? | Jaki rozmiar potrzebujecie?
> Ty | For 95 square millimetres, with an M12 hole. Copper, not aluminium. | Na 95 milimetrów kwadratowych, z otworem M12. Miedziane, nie aluminiowe.
> Magazynier | I've got about forty. Is that enough for today? | Mam około czterdziestu. Wystarczy na dziś?
> Ty | It should be. I also need a torque wrench with a valid calibration sticker. | Powinno. Potrzebuję też klucza dynamometrycznego z ważną naklejką kalibracji.
> Magazynier | This one was calibrated last month. Please sign for it. | Ten był kalibrowany w zeszłym miesiącu. Proszę podpisać odbiór.
> Ty | Sure. Do you have a spare battery for the crimping tool as well? | Jasne. Masz też zapasową baterię do praski?
> Magazynier | Only one left, so bring it back before the end of the shift. | Została jedna, więc oddaj ją przed końcem zmiany.
? What kind of lugs does he need? | Copper lugs for 95 mm² | Aluminium lugs for 95 mm² | Copper lugs for 12 mm²
? When must he return the battery? | Before the end of the shift | Next month | He can keep it

# podroze | Na lotnisku | Walizka z narzędziami waży za dużo.
= hold luggage | bagaż rejestrowany | My tools are in my *hold luggage*.
= boarding pass | karta pokładowa | May I see your *boarding pass*?
= overweight | z nadwagą | Your suitcase is two kilos *overweight*.
= aisle seat | miejsce przy przejściu | I'd prefer an *aisle seat*, please.
= connecting flight | lot z przesiadką, kolejny lot | I have a *connecting flight* in Oslo.
= gate | wyjście do samolotu | Boarding starts at *gate* 32.
= to board | wchodzić na pokład | We start to *board* in ten minutes.
> Obsługa | Good morning. Are you checking in any bags? | Dzień dobry. Nadaje pan jakiś bagaż?
> Ty | Yes, one. It's a bit heavy because I've got work tools inside. | Tak, jeden. Trochę waży, bo mam w nim narzędzia.
> Obsługa | It's two kilos overweight, I'm afraid. | Niestety ma dwa kilo nadwagi.
> Ty | Can I move something to my hand luggage instead of paying? | Mogę przełożyć coś do podręcznego, zamiast płacić?
> Obsługa | Of course, but no tools or blades. And are there any batteries in the case? | Oczywiście, ale bez narzędzi i ostrzy. A są w walizce jakieś baterie?
> Ty | My power bank is in my backpack. I'll move my boots and a jacket. | Powerbank mam w plecaku. Przełożę buty i kurtkę.
> Obsługa | Perfect, now it's fine. You have a connecting flight in Oslo, right? | Świetnie, teraz waga się zgadza. Ma pan przesiadkę w Oslo, tak?
> Ty | Yes. Do I have to collect my bag there, or does it go straight through? | Tak. Muszę tam odebrać bagaż, czy leci od razu dalej?
? What is the problem with the suitcase? | It is too heavy | It is damaged | It has a battery inside
? What does he move to his hand luggage? | Boots and a jacket | Tools and blades | A power bank

# praca | Koryta i trasy kablowe | Rura hydraulików koliduje z Waszym korytem kablowym.
= cable tray | koryto kablowe | The *cable tray* runs along the whole corridor.
= conduit | rura osłonowa | Run these wires through a metal *conduit*.
= bracket | wspornik | Each *bracket* must be fixed with two anchors.
= to pull a cable | ciągnąć kabel | We need four people to *pull this cable*.
= bending radius | promień gięcia | Don't go below the minimum *bending radius*.
= to clash with | kolidować z | The pipe *clashes with* our cable tray.
= to reroute | poprowadzić inną trasą | We'll have to *reroute* the tray around the duct.
> Ty | Excuse me, your pipe clashes with our cable tray here. | Przepraszam, wasza rura koliduje tu z naszym korytem.
> Hydraulik | Really? We're following the latest drawing. | Naprawdę? Trzymamy się najnowszego rysunku.
> Ty | So are we. Which revision do you have? | My też. Którą rewizję macie?
> Hydraulik | Revision C, from last week. | Rewizję C, z zeszłego tygodnia.
> Ty | We've got revision D. The pipe was moved forty centimetres to the left. | My mamy rewizję D. Rurę przesunięto o czterdzieści centymetrów w lewo.
> Hydraulik | Nobody told us. Could you reroute your tray instead? | Nikt nam nie powiedział. Nie możecie poprowadzić koryta inaczej?
> Ty | Not easily. These are thick cables and we need to keep the bending radius. | Nie tak łatwo. To grube kable i musimy zachować promień gięcia.
> Hydraulik | Fair enough. Let's call the site manager before anyone drills more holes. | Rozumiem. Zadzwońmy do kierownika budowy, zanim ktoś wywierci kolejne otwory.
? Why is there a clash? | The plumber has an old drawing | The tray is too short | The cables are damaged
? Why can't the tray be rerouted easily? | Because of the bending radius | Because it is already painted | Because there are no brackets

# silownia | Trening siłowy | Pytasz o wolny sprzęt i prosisz o asekurację.
= squat rack | stojak do przysiadów | Is anyone using this *squat rack*?
= bench press | wyciskanie na ławce | My best *bench press* is a hundred kilos.
= deadlift | martwy ciąg | Keep your back straight when you *deadlift*.
= to spot someone | asekurować kogoś | Could you *spot me* on the last set?
= set | seria | I've got two *sets* left.
= rep | powtórzenie | I'm doing five *reps* at this weight.
= to work in | ćwiczyć na zmianę na tym samym sprzęcie | Do you mind if I *work in* with you?
> Ty | Hi, how many sets have you got left? | Cześć, ile serii ci zostało?
> Kolega | Three more. You can work in with me if you like. | Jeszcze trzy. Możesz ćwiczyć na zmianę ze mną, jeśli chcesz.
> Ty | Thanks. What weight are you using? | Dzięki. Jaki ciężar robisz?
> Kolega | Eighty kilos, five reps. Is that all right for you? | Osiemdziesiąt kilo, pięć powtórzeń. Pasuje ci?
> Ty | That's fine for a warm-up. Later I'd like to try a hundred. | Na rozgrzewkę w sam raz. Później chciałbym spróbować stu.
> Kolega | Do you want me to spot you on that one? | Chcesz, żebym cię przy tym asekurował?
> Ty | Yes, please. Just don't touch the bar unless I get stuck. | Tak, proszę. Tylko nie dotykaj sztangi, chyba że utknę.
> Kolega | No problem. Tell me when you're ready. | Nie ma sprawy. Powiedz, kiedy będziesz gotowy.
? How many sets does the other man have left? | Three | Five | Eight
? When should he touch the bar? | Only if the lifter gets stuck | On every rep | During the warm-up

# praca | Odłączenie i zabezpieczenie | Przed pracą sprawdzacie, czy obwód jest bez napięcia.
= to isolate | odłączyć od zasilania | We must *isolate* the circuit before we open the panel.
= live | pod napięciem | Don't touch it, the cable may still be *live*.
= dead | bez napięcia | Prove that the circuit is *dead*.
= lockout tagout | blokada i oznakowanie (LOTO) | We always follow the *lockout tagout* procedure.
= padlock | kłódka | Everyone puts their own *padlock* on the breaker.
= voltage tester | próbnik napięcia | Every electrician needs a reliable *voltage tester*.
= to re-energise | ponownie załączyć zasilanie | Nobody may *re-energise* the panel without my approval.
> Brygadzista | Is the circuit isolated? | Czy obwód jest odłączony?
> Ty | The breaker is off and locked. My padlock and tag are on it. | Wyłącznik jest wyłączony i zablokowany. Jest na nim moja kłódka i zawieszka.
> Brygadzista | Good. Have you proved it dead yet? | Dobrze. Sprawdziłeś już brak napięcia?
> Ty | Not yet. I'm going to check the tester on a known live source first. | Jeszcze nie. Najpierw sprawdzę próbnik na źródle, które na pewno jest pod napięciem.
> Brygadzista | Right. And afterwards? | Dobrze. A potem?
> Ty | I'll test all the phases, neutral and earth, and then check the tester again. | Sprawdzę wszystkie fazy, neutralny i ochronny, a potem jeszcze raz próbnik.
> Brygadzista | Exactly. Remember there's a second supply from the UPS. | Dokładnie. Pamiętaj, że jest drugie zasilanie z UPS-a.
> Ty | Thanks for the reminder. We'll lock that one out as well before we start. | Dzięki za przypomnienie. Zablokujemy je również, zanim zaczniemy.
? What does he check the tester on first? | A known live source | The isolated circuit | The padlock
? Where does the second supply come from? | The UPS | The neutral | Another padlock

# podroze | Hotel i zakwaterowanie | W pokoju jest zimno, a wstajesz o piątej.
= booking | rezerwacja | I have a *booking* under the name of the company.
= heating | ogrzewanie | Can you turn the *heating* up a little?
= invoice | faktura | Could you send the *invoice* to my employer?
= to check out | wymeldować się | I need to *check out* before six.
= laundry | pralnia, pranie | Is there a *laundry* in the building?
= packed breakfast | śniadanie na wynos | Can I get a *packed breakfast* tomorrow?
= to sort something out | załatwić, rozwiązać coś | We'll *sort it out* right away.
> Ty | Hello, I'm in room 214. The heating isn't working. | Dzień dobry, jestem w pokoju 214. Nie działa ogrzewanie.
> Recepcja | I'm sorry to hear that. Have you tried the control panel by the door? | Przykro mi. Próbował pan panelu przy drzwiach?
> Ty | Yes, I set it to twenty-two degrees, but the radiator is still cold. | Tak, ustawiłem dwadzieścia dwa stopnie, ale grzejnik jest dalej zimny.
> Recepcja | I can send someone up, or move you to another room. | Mogę kogoś wysłać albo przenieść pana do innego pokoju.
> Ty | I'd rather change rooms. I have to get up at five. | Wolę zmienić pokój. Muszę wstać o piątej.
> Recepcja | Of course. Breakfast starts at half past six, by the way. | Oczywiście. Przy okazji, śniadanie jest od wpół do siódmej.
> Ty | That's too late for me. Could I have a packed breakfast instead? | To dla mnie za późno. Mógłbym dostać śniadanie na wynos?
> Recepcja | Yes, we'll leave it here at reception for you. | Tak, zostawimy je dla pana tutaj w recepcji.
? What does the guest choose? | To change rooms | To wait for a repairman | To leave the hotel
? Why does he need a packed breakfast? | He starts his day too early | He doesn't like the hotel food | Breakfast is too expensive

# praca | Rozdzielnica i szyny | Montujecie rozdzielnicę główną i sprawdzacie połączenia.
= switchgear | rozdzielnica, aparatura rozdzielcza | The new *switchgear* arrives on Thursday.
= busbar | szyna prądowa | Clean the *busbar* before you make the joint.
= circuit breaker | wyłącznik, bezpiecznik automatyczny | Which *circuit breaker* feeds this panel?
= to tighten | dokręcić | *Tighten* the bolts to the value in the manual.
= rated current | prąd znamionowy | The *rated current* of this breaker is 2500 amps.
= terminal | zacisk | One wire has come out of the *terminal*.
= enclosure | obudowa | Close the *enclosure* when you leave.
> Inżynier | How is the switchgear installation going? | Jak idzie montaż rozdzielnicy?
> Ty | All the sections are in place, and we're connecting the busbars now. | Wszystkie pola stoją na miejscu, teraz łączymy szyny.
> Inżynier | Are you tightening the joints by hand? | Dokręcacie połączenia ręcznie?
> Ty | No, with a torque wrench. We use the value from the manufacturer's manual. | Nie, kluczem dynamometrycznym. Używamy wartości z instrukcji producenta.
> Inżynier | Good. Do you mark the bolts afterwards? | Dobrze. Zaznaczacie potem śruby?
> Ty | Yes, each bolt gets a line with a paint marker, and we fill in the checklist. | Tak, każda śruba dostaje kreskę markerem i wypełniamy listę kontrolną.
> Inżynier | Excellent. Have you noticed any damage from transport? | Świetnie. Zauważyliście jakieś uszkodzenia po transporcie?
> Ty | One enclosure door is bent. I've taken photos and reported it. | Drzwi jednej obudowy są wygięte. Zrobiłem zdjęcia i zgłosiłem to.
? Where does the torque value come from? | The manufacturer's manual | The engineer's memory | The paint marker
? What was damaged? | An enclosure door | A busbar | The torque wrench

# odzywianie | Zamawianie w restauracji | Zamawiasz dorsza i prosisz o sos osobno.
= starter | przystawka | Would you like a *starter*?
= main course | danie główne | For the *main course* I'll have the cod.
= side dish | dodatek do dania | Potatoes come as a *side dish*.
= to swap | zamienić | Can I *swap* the fries for a salad?
= grilled | grillowany | I'd like the *grilled* chicken, please.
= still water | woda niegazowana | A bottle of *still water*, please.
= bill | rachunek | Let's split the *bill*.
> Kelner | Are you ready to order? | Czy mogę przyjąć zamówienie?
> Ty | Almost. What does the cod come with? | Prawie. Z czym jest podawany dorsz?
> Kelner | With boiled potatoes, carrots and a butter sauce. | Z gotowanymi ziemniakami, marchewką i sosem maślanym.
> Ty | Could I have the sauce on the side, please? | Mogę prosić o sos osobno?
> Kelner | Certainly. Any allergies I should know about? | Oczywiście. Ma pan jakieś alergie, o których powinienem wiedzieć?
> Ty | No allergies, I'm just trying to eat a bit lighter. | Żadnych, po prostu staram się jeść trochę lżej.
> Kelner | In that case I can swap the potatoes for a green salad. | W takim razie mogę zamienić ziemniaki na zieloną sałatę.
> Ty | No, keep the potatoes. I've had a long day at work. | Nie, ziemniaki niech zostaną. Miałem długi dzień w pracy.
? How does he want the sauce? | On the side | On the potatoes | Without butter
? Why doesn't he swap the potatoes? | He has had a long day at work | He is allergic to salad | The salad costs extra

# praca | Czytanie schematów | Rysunek nie zgadza się z tym, co widzisz na miejscu.
= wiring diagram | schemat połączeń | According to the *wiring diagram*, this goes to terminal five.
= single-line diagram | schemat jednokreskowy | The *single-line diagram* shows both power feeds.
= layout | rozmieszczenie, rzut | Check the *layout* of the room first.
= revision | rewizja rysunku | Make sure you have the latest *revision*.
= to match | zgadzać się z | The labels don't *match* the drawing.
= as-built drawing | dokumentacja powykonawcza | Mark every change for the *as-built drawings*.
= to clarify | wyjaśnić | Could you *clarify* this note for me?
> Ty | Have you got a minute? The drawing doesn't match what's on site. | Masz chwilę? Rysunek nie zgadza się z tym, co jest na budowie.
> Inżynier | Sure. What's the difference? | Jasne. Jaka jest różnica?
> Ty | The diagram shows two feeds to this panel, but there's only one cable. | Schemat pokazuje dwa zasilania tej rozdzielnicy, a jest tylko jeden kabel.
> Inżynier | That's strange. Which revision are you working from? | Dziwne. Z której rewizji korzystacie?
> Ty | Revision F. I checked this morning and it's the latest one. | Z rewizji F. Sprawdzałem rano, jest najnowsza.
> Inżynier | Then the second cable is probably missing. I'll ask the designer to clarify. | Więc pewnie brakuje drugiego kabla. Poproszę projektanta o wyjaśnienie.
> Ty | Could you send me the answer in writing? I don't want to guess. | Możesz mi przysłać odpowiedź na piśmie? Nie chcę zgadywać.
> Inżynier | Of course. Until then, leave the panel as it is. | Oczywiście. Do tego czasu zostawcie rozdzielnicę tak, jak jest.
? What is wrong? | One cable is missing | The drawing is out of date | The panel is broken
? What does the electrician ask for? | A written answer | A new panel | More people

# silownia | Rozmowa z trenerem | Ustalasz plan treningu mimo bolącego barku.
= goal | cel | My *goal* is to get stronger, not bigger.
= to lose weight | schudnąć | I'd like to *lose weight* before summer.
= sore | obolały | My legs are still *sore* from Monday.
= shoulder | bark, ramię | My left *shoulder* hurts when I press overhead.
= workout plan | plan treningowy | Can you write me a *workout plan*?
= to warm up | rozgrzać się | Always *warm up* before lifting.
= recovery | regeneracja | Sleep is the best *recovery*.
> Trener | So, what's your main goal? | No więc jaki jest twój główny cel?
> Ty | I want to get stronger and lose about five kilos. | Chcę być silniejszy i zrzucić około pięciu kilo.
> Trener | How often can you train? | Jak często możesz trenować?
> Ty | Three times a week. I work ten-hour shifts, so I need short sessions. | Trzy razy w tygodniu. Pracuję po dziesięć godzin, więc potrzebuję krótkich treningów.
> Trener | Forty-five minutes is enough. Any injuries I should know about? | Czterdzieści pięć minut wystarczy. Masz jakieś kontuzje, o których powinienem wiedzieć?
> Ty | My right shoulder hurts, because I often work with my arms above my head. | Boli mnie prawy bark, bo często pracuję z rękami nad głową.
> Trener | Then we'll skip the overhead press for now. You should have a physio look at it. | To na razie odpuścimy wyciskanie nad głowę. Powinien to obejrzeć fizjoterapeuta.
> Ty | Good point. What should I do on the days when I'm really tired? | Racja. A co robić w dni, kiedy naprawdę padam ze zmęczenia?
? How long will each session be? | Forty-five minutes | Three hours | Ten hours
? Why does his shoulder probably hurt? | He works with his arms above his head | He fell at the gym | He sleeps badly

# praca | Zasilanie awaryjne: UPS | Pytasz technika, jak działa system podtrzymania.
= UPS | zasilacz bezprzerwowy | The *UPS* keeps the servers running during a power cut.
= power cut | przerwa w dostawie prądu | A *power cut* must never stop the servers.
= battery bank | zestaw akumulatorów | The *battery bank* is in a separate room.
= backup time | czas podtrzymania | The *backup time* is about five minutes at full load.
= load | obciążenie | What's the maximum *load* on this circuit?
= redundancy | nadmiarowość, redundancja | *Redundancy* means that one unit can fail safely.
= downtime | przestój | One hour of *downtime* costs a fortune.
> Ty | Can you explain how the backup system works here? | Możesz wyjaśnić, jak działa tu system awaryjny?
> Technik | Sure. If the grid fails, the UPS takes over immediately. | Jasne. Jeśli padnie sieć, UPS od razu przejmuje zasilanie.
> Ty | And how long can the batteries carry the load? | A jak długo akumulatory utrzymają obciążenie?
> Technik | About five minutes. That's enough time for the generators to start. | Około pięciu minut. To wystarczy, żeby uruchomiły się agregaty.
> Ty | What happens if one of the UPS units fails as well? | A co, jeśli padnie też jeden z UPS-ów?
> Technik | There's one extra unit. We call that N plus one redundancy. | Jest jedna jednostka więcej. Nazywamy to redundancją N plus jeden.
> Ty | So we can service one unit while the others keep working? | Czyli możemy serwisować jedną jednostkę, gdy pozostałe pracują?
> Technik | Exactly. But never open the battery cabinet on your own. | Dokładnie. Ale nigdy nie otwieraj szafy z akumulatorami w pojedynkę.
? What do the batteries give time for? | The generators to start | The servers to shut down | The technician to arrive
? What does "N plus one" mean here? | There is one spare unit | There is one battery | One unit is always broken

# podroze | Opóźniony lot | Przez śnieg nie zdążysz na przesiadkę.
= delayed | opóźniony | My flight is *delayed* by three hours.
= cancelled | odwołany | All flights to Bergen are *cancelled*.
= to miss | spóźnić się na, przegapić | I'm going to *miss* my connection.
= to rebook | zmienić rezerwację | Could you *rebook* me on the next flight?
= to claim | ubiegać się o coś | You can *claim* compensation for a long delay.
= due to | z powodu | The flight is late *due to* heavy snow.
= to let someone know | dać komuś znać | I'll *let you know* when I land.
> Ty | Excuse me, is there any news about the flight to Oslo? | Przepraszam, wiadomo coś o locie do Oslo?
> Obsługa | It's delayed by at least three hours due to heavy snow. | Jest opóźniony o co najmniej trzy godziny z powodu intensywnych opadów śniegu.
> Ty | Then I'm going to miss my connection. Can you rebook me? | W takim razie nie zdążę na przesiadkę. Może mi pani zmienić rezerwację?
> Obsługa | The next one with free seats leaves tomorrow at seven. | Następny z wolnymi miejscami odlatuje jutro o siódmej.
> Ty | All right, I'll take it. Does the airline cover the hotel? | Dobrze, biorę. Czy linia pokrywa hotel?
> Obsługa | Yes. Here are your hotel and food vouchers. | Tak. Tu są bony na hotel i jedzenie.
> Ty | Thank you. Could I get a written confirmation for my employer? | Dziękuję. Mogę dostać pisemne potwierdzenie dla pracodawcy?
> Obsługa | Of course, I'll print it for you now. | Oczywiście, zaraz wydrukuję.
? Why is the flight delayed? | Because of snow | Because of a strike | Because of a technical fault
? What does he need for his employer? | A written confirmation | A food voucher | A new ticket

# praca | Zgłaszanie usterki | Zabezpieczenie ciągle wybija. Opisujesz objawy kierownikowi.
= fault | usterka | There's a *fault* on circuit twelve.
= to trip | zadziałać, wybić (o zabezpieczeniu) | The breaker *trips* every time we switch it on.
= RCD | wyłącznik różnicowoprądowy | The *RCD* trips when it rains.
= insulation | izolacja | The *insulation* is damaged near the gland.
= short circuit | zwarcie | It looks like a *short circuit* between two phases.
= loose connection | luźne połączenie | A *loose connection* can cause overheating.
= to troubleshoot | szukać przyczyny usterki | We spent two hours *troubleshooting* the panel.
> Ty | I need to report a fault. The breaker on circuit twelve keeps tripping. | Muszę zgłosić usterkę. Zabezpieczenie obwodu dwunastego ciągle wybija.
> Kierownik | When did it start? | Od kiedy?
> Ty | This morning, right after they installed the new lights. | Od rana, zaraz po montażu nowych lamp.
> Kierownik | Does it trip immediately or after a while? | Wybija od razu czy po chwili?
> Ty | Immediately, so I suspect a short circuit rather than an overload. | Od razu, więc podejrzewam zwarcie, a nie przeciążenie.
> Kierownik | Have you found the damaged spot? | Znalazłeś uszkodzone miejsce?
> Ty | Not yet. I've isolated the circuit, and I'm going to test the insulation next. | Jeszcze nie. Odłączyłem obwód, a teraz zmierzę izolację.
> Kierownik | OK. Don't reset it again until you've found the cause. | Dobrze. Nie załączaj go ponownie, dopóki nie znajdziesz przyczyny.
? When did the fault start? | After the new lights were installed | After lunch | Last week
? Why does he suspect a short circuit? | The breaker trips immediately | The cable is wet | The lights are too bright

# odzywianie | Etykiety i składniki | Tłumaczysz koledze, dlaczego baton „fitness” to ściema.
= ingredients | składniki | Read the list of *ingredients* first.
= to contain | zawierać | This bar *contains* nuts and milk.
= added sugar | dodany cukier | I avoid drinks with *added sugar*.
= carbs | węglowodany | You need *carbs* before a long shift.
= fibre | błonnik | Oats are a good source of *fibre*.
= serving | porcja | One *serving* has 250 calories.
= processed food | żywność przetworzona | I try to eat less *processed food*.
> Kolega | Why are you reading that label for so long? | Czemu tak długo czytasz tę etykietę?
> Ty | I'm checking the sugar. This "fitness" bar has more than a chocolate bar. | Sprawdzam cukier. Ten baton "fitness" ma go więcej niż czekolada.
> Kolega | Seriously? But it says high protein on the front. | Serio? Ale z przodu jest napisane, że ma dużo białka.
> Ty | It contains ten grams of protein, but thirty grams of sugar per serving. | Zawiera dziesięć gramów białka, ale trzydzieści gramów cukru w porcji.
> Kolega | So what do you usually take to work? | To co zwykle bierzesz do pracy?
> Ty | Oats with nuts in the morning, and rice with chicken for lunch. | Rano owsiankę z orzechami, a na obiad ryż z kurczakiem.
> Kolega | Don't you get bored of it? | Nie nudzi ci się to?
> Ty | Sometimes, but it's cheap and it keeps me full until the end of the shift. | Czasami, ale jest tanie i nie jestem głodny do końca zmiany.
? How much sugar is in one serving of the bar? | Thirty grams | Ten grams | Three grams
? What does he eat for lunch? | Rice with chicken | Oats with nuts | A protein bar

# praca | Agregaty prądotwórcze | Zaraz test agregatu. Sprawdzacie, czy wszystko gotowe.
= on standby | w gotowości | The second generator is *on standby*.
= transfer switch | przełącznik zasilania (SZR) | The *transfer switch* changes over to the generator.
= fuel tank | zbiornik paliwa | The *fuel tank* is only half full.
= exhaust | spaliny, wydech | Keep the *exhaust* area clear.
= to start up | uruchomić się | The engine takes ten seconds to *start up*.
= load bank | sztuczne obciążenie, opornica obciążeniowa | We test the generator with a *load bank*.
= ear defenders | nauszniki ochronne | Wear *ear defenders* in the generator room.
> Inżynier | Are we ready for the generator test at ten? | Jesteśmy gotowi na test agregatu o dziesiątej?
> Ty | Nearly. The load bank is connected and the fuel tank is full. | Prawie. Obciążenie jest podłączone, a zbiornik paliwa pełny.
> Inżynier | What's still missing? | Czego jeszcze brakuje?
> Ty | We're waiting for confirmation that nobody is working on that line. | Czekamy na potwierdzenie, że nikt nie pracuje na tej linii.
> Inżynier | Right, that's critical. Who is checking it? | Tak, to kluczowe. Kto to sprawdza?
> Ty | My colleague is walking the route now. He'll call me on the radio. | Mój kolega przechodzi teraz trasę. Odezwie się przez radio.
> Inżynier | Good. How long will we run it for? | Dobrze. Jak długo będzie pracował?
> Ty | One hour at full load, and we'll write down the readings every ten minutes. | Godzinę na pełnym obciążeniu, a odczyty zapiszemy co dziesięć minut.
? What are they still waiting for? | Confirmation that the line is clear | More fuel | The load bank
? How often will they take readings? | Every ten minutes | Every hour | Only at the end

# podroze | Wynajem samochodu | Odbierasz auto i sprawdzasz warunki.
= driving licence | prawo jazdy | I need your *driving licence* and a credit card.
= deposit | kaucja, depozyt | The *deposit* is returned after seven days.
= insurance excess | udział własny w szkodzie | A lower *insurance excess* costs more per day.
= scratch | rysa | There's a *scratch* on the rear door.
= to return | zwrócić | I'll *return* the car on Friday evening.
= studded tyres | opony z kolcami | In winter the car comes with *studded tyres*.
= charging station | stacja ładowania | Is there a *charging station* near the hotel?
> Wypożyczalnia | Your car is electric. Is that all right? | Pana samochód jest elektryczny. Może być?
> Ty | No problem, I'm an electrician. How far does it go in winter? | Nie ma problemu, jestem elektrykiem. Jaki ma zasięg zimą?
> Wypożyczalnia | Around three hundred kilometres, a bit less when it's very cold. | Około trzystu kilometrów, trochę mniej przy dużym mrozie.
> Ty | OK. Is charging included in the price? | Dobrze. Czy ładowanie jest w cenie?
> Wypożyczalnia | No, you pay at the station. Please return it at least half charged. | Nie, płaci pan na stacji. Proszę oddać auto naładowane co najmniej do połowy.
> Ty | There's a scratch on the rear door. Can you add it to the form? | Na tylnych drzwiach jest rysa. Może pani wpisać ją do formularza?
> Wypożyczalnia | Of course. It's best to take a photo of it as well. | Oczywiście. Najlepiej też zrobić zdjęcie.
> Ty | Already done. And how high is the insurance excess? | Już zrobiłem. A jaki jest udział własny w szkodzie?
? What does he ask her to add to the form? | A scratch | A second driver | A charging cable
? How should the car be returned? | At least half charged | Fully charged | With winter tyres

# praca | Hala serwerowa | Podłączasz zasilanie szaf z serwerami AI.
= server rack | szafa serwerowa | Each *server rack* has two power feeds.
= data hall | hala serwerowa | No food or drink in the *data hall*.
= PDU | listwa zasilająca w szafie, jednostka dystrybucji mocy | Plug the server into both *PDUs*.
= raised floor | podłoga podniesiona | The cables run under the *raised floor*.
= busway | przewód szynowy, szynoprzewód | The racks are fed from an overhead *busway*.
= power density | gęstość mocy | AI racks have a much higher *power density*.
= to label | opisać, oznakować | *Label* both ends of every cable.
> Inżynier | These racks are for AI servers, so the power density is very high. | Te szafy są na serwery AI, więc gęstość mocy jest bardzo wysoka.
> Ty | How much power does a single rack take? | Ile mocy pobiera jedna szafa?
> Inżynier | Around a hundred kilowatts. A traditional one takes about ten. | Około stu kilowatów. Tradycyjna bierze około dziesięciu.
> Ty | That's a huge difference. Is that why we use a busway instead of cables? | To ogromna różnica. Dlatego używamy szynoprzewodu zamiast kabli?
> Inżynier | Exactly. Each rack gets one feed from side A and one from side B. | Dokładnie. Każda szafa dostaje jedno zasilanie ze strony A i jedno ze strony B.
> Ty | So if side A goes down, side B has to carry everything. | Czyli jeśli strona A padnie, strona B musi przejąć wszystko.
> Inżynier | Right. That's why you must never mix them up. | Tak. Dlatego nie wolno ich pomylić.
> Ty | We'll use different colours and label both ends. | Użyjemy różnych kolorów i opiszemy oba końce.
? How much power does one AI rack take here? | About a hundred kilowatts | About ten kilowatts | About one kilowatt
? How will they avoid mixing up the feeds? | With colours and labels | With padlocks | By using only side A

# silownia | Drobna kontuzja | Tłumaczysz fizjoterapeucie, co cię boli.
= to pull a muscle | naciągnąć mięsień | I think I've *pulled a muscle* in my back.
= lower back | dolna część pleców, lędźwie | My *lower back* is stiff in the morning.
= swollen | spuchnięty | My knee is a bit *swollen*.
= painkiller | lek przeciwbólowy | I took a *painkiller* last night.
= to bend down | schylić się | It hurts when I *bend down*.
= sick note | zwolnienie lekarskie | My boss needs a *sick note*.
= to take it easy | oszczędzać się, odpuścić | You should *take it easy* for a week.
> Fizjoterapeuta | What seems to be the problem? | Co panu dolega?
> Ty | I hurt my lower back two days ago when I was lifting a cable drum. | Dwa dni temu uszkodziłem sobie lędźwie, kiedy podnosiłem bęben z kablem.
> Fizjoterapeuta | Is it a sharp pain or more of a dull ache? | To ostry ból czy raczej tępy?
> Ty | It's dull most of the time, but sharp when I bend down. | Przeważnie tępy, ale ostry, kiedy się schylam.
> Fizjoterapeuta | Does the pain go down your leg, or do you feel any numbness? | Czy ból schodzi do nogi albo czuje pan drętwienie?
> Ty | No, it stays in one place. Can I still go to work? | Nie, jest w jednym miejscu. Mogę dalej pracować?
> Fizjoterapeuta | Light work only, and no heavy lifting this week. | Tylko lekka praca i żadnego dźwigania w tym tygodniu.
> Ty | I understand. Could you write that down for my supervisor? | Rozumiem. Może mi pan to napisać dla przełożonego?
? When is the pain sharp? | When he bends down | When he sleeps | When he walks
? What is he not allowed to do this week? | Heavy lifting | Any work | Walking

# praca | Chłodzenie i inne branże | Druga ekipa chce puścić wodę nad otwartymi rozdzielnicami.
= cooling | chłodzenie | Without *cooling*, the servers overheat in minutes.
= liquid cooling | chłodzenie cieczą | *Liquid cooling* takes heat straight from the chips.
= chiller | agregat wody lodowej, chiller | The *chiller* is on the roof.
= valve | zawór | Close the *valve* before you remove the pipe.
= leak | wyciek | We found a small *leak* under the pipe.
= to overheat | przegrzać się | The motor may *overheat* if the fan stops.
= to drain | spuścić wodę, opróżnić | They have to *drain* the system first.
> Monter | We're going to fill the cooling pipes this afternoon. | Po południu będziemy napełniać rury chłodzenia.
> Ty | Which ones? Our open panels are right under that section. | Które? Nasze otwarte rozdzielnice są dokładnie pod tym odcinkiem.
> Monter | The whole west side. Is that a problem? | Całą stronę zachodnią. To problem?
> Ty | Yes, if there's a leak, water will go straight into the electrics. | Tak, przy wycieku woda poleci prosto na instalację elektryczną.
> Monter | Good point. How long do you need to close everything? | Racja. Ile czasu potrzebujecie, żeby wszystko pozamykać?
> Ty | About two hours. We also have to connect the leak sensors first. | Około dwóch godzin. Musimy też najpierw podłączyć czujniki wycieku.
> Monter | Fine, let's move the filling to four o'clock. | Dobrze, przesuńmy napełnianie na szesnastą.
> Ty | Thanks. I'll call you as soon as the panels are closed and covered. | Dzięki. Zadzwonię, jak tylko rozdzielnice będą zamknięte i przykryte.
? What is the electrician worried about? | A water leak above open panels | Too little cooling | A broken chiller
? What time will they start filling now? | At four | At two | Tomorrow morning

# odzywianie | Gotowanie na cały tydzień | Gotujesz na zapas, a współlokator dopytuje.
= to meal prep | przygotowywać posiłki na zapas | I *meal prep* every Sunday.
= leftovers | resztki, jedzenie z poprzedniego dnia | We can eat the *leftovers* tomorrow.
= frying pan | patelnia | Who left the dirty *frying pan* in the sink?
= oven | piekarnik | Put it in the *oven* for forty minutes.
= to chop | pokroić, posiekać | *Chop* the onions and peppers first.
= freezer | zamrażarka | There's no space left in the *freezer*.
= container | pojemnik | I need five plastic *containers*.
> Współlokator | Wow, that's a lot of food. Are you having a party? | Ale góra jedzenia. Robisz imprezę?
> Ty | No, I'm preparing meals for the whole week. | Nie, przygotowuję posiłki na cały tydzień.
> Współlokator | Smart. Eating out here costs a fortune. | Sprytne. Jedzenie na mieście kosztuje tu majątek.
> Ty | Exactly. This way I spend half as much and eat better. | Dokładnie. Tak wydaję o połowę mniej i jem lepiej.
> Współlokator | What are you making? | Co gotujesz?
> Ty | Chicken with peppers in the oven, and a big pot of rice. | Kurczaka z papryką w piekarniku i duży garnek ryżu.
> Współlokator | Does it stay fresh for five days? | Wytrzyma pięć dni?
> Ty | I keep three portions in the fridge and put the rest in the freezer. | Trzy porcje trzymam w lodówce, a resztę wkładam do zamrażarki.
? Why does he cook for the whole week? | It is cheaper and healthier | He is having a party | The kitchen is closed on weekdays
? Where does he keep the last portions? | In the freezer | In the oven | At work

# praca | Pomiary i testy | Omawiasz wyniki pomiarów z inspektorem.
= insulation resistance | rezystancja izolacji | We measure *insulation resistance* before switching on.
= continuity | ciągłość obwodu | First check the *continuity* of the earth conductor.
= earthing | uziemienie | The *earthing* must be connected first.
= reading | odczyt, wynik pomiaru | This *reading* looks too low.
= to exceed | przekraczać | The value must not *exceed* the limit.
= test report | protokół pomiarowy | Sign the *test report* and attach the results.
= calibrated | skalibrowany | Is this meter *calibrated*?
> Inspektor | Can you take me through the test results? | Może mi pan omówić wyniki pomiarów?
> Ty | Sure. We checked continuity first, and then the insulation resistance. | Jasne. Najpierw sprawdziliśmy ciągłość, a potem rezystancję izolacji.
> Inspektor | This reading on cable nine is much lower than the others. | Ten odczyt na kablu dziewiątym jest dużo niższy od pozostałych.
> Ty | Yes, we noticed that too. The cable end was damp, so we dried it. | Tak, też to zauważyliśmy. Koniec kabla był wilgotny, więc go osuszyliśmy.
> Inspektor | And did you repeat the test? | I powtórzyliście pomiar?
> Ty | We did, an hour later. The second reading is on the next page. | Tak, godzinę później. Drugi odczyt jest na następnej stronie.
> Inspektor | I see, that's much better. Was the meter calibrated? | Widzę, dużo lepiej. Czy miernik był skalibrowany?
> Ty | Yes, in October. The certificate is attached to the report. | Tak, w październiku. Świadectwo jest dołączone do protokołu.
? Why was the first reading low? | The cable end was damp | The meter was broken | The wrong cable was tested
? Where is the calibration certificate? | Attached to the report | At the office | It is lost

# podroze | Wolny weekend w górach | Pytasz miejscowego, gdzie pójść w góry.
= hike | piesza wycieczka | It's a four-hour *hike* to the top.
= view | widok | The *view* from the top is amazing.
= weather forecast | prognoza pogody | Check the *weather forecast* before you go.
= ferry | prom | The next *ferry* leaves in twenty minutes.
= steep | stromy | The path is *steep* near the end.
= worth it | warte tego | It's a long drive, but it's *worth it*.
= off the beaten track | z dala od utartych szlaków | I like places *off the beaten track*.
> Ty | I've got a free weekend. What's worth seeing around here? | Mam wolny weekend. Co warto tu zobaczyć?
> Miejscowy | Do you like hiking? There's a great trail above the fjord. | Lubisz chodzić po górach? Nad fiordem jest świetny szlak.
> Ty | I do. How long does it take, and is it difficult? | Lubię. Ile to zajmuje i czy jest trudny?
> Miejscowy | About five hours there and back. The last part is quite steep. | Około pięciu godzin w obie strony. Ostatni odcinek jest dość stromy.
> Ty | That's fine, I'm in good shape. Can I get there without a car? | Nie szkodzi, jestem w dobrej formie. Dostanę się tam bez auta?
> Miejscowy | Yes, take the ferry and then a bus. But check the forecast first. | Tak, promem, a potem autobusem. Ale najpierw sprawdź prognozę.
> Ty | Does the weather change that quickly here? | Pogoda aż tak szybko się tu zmienia?
> Miejscowy | You can get all four seasons in one day, so take warm clothes. | Możesz mieć cztery pory roku w jeden dzień, więc weź ciepłe ubrania.
? How can he get to the trail without a car? | By ferry and bus | By train | On foot from the hotel
? What should he do before he goes? | Check the forecast | Buy a ticket online | Hire a guide

# praca | Problem z terminem | Nie zdążycie do piątku i mówisz o tym kierownikowi.
= deadline | termin końcowy | We won't meet the *deadline* without more people.
= delivery | dostawa | The *delivery* has been postponed again.
= to postpone | przełożyć, odroczyć | Can we *postpone* the inspection?
= short-staffed | mający za mało ludzi | We're *short-staffed* this week.
= overtime | nadgodziny | The team can work *overtime* on Saturday.
= to prioritise | ustalić priorytety | Which room should we *prioritise*?
= realistic | realny | Friday isn't *realistic*, but Tuesday is.
> Kierownik | Will you finish electrical room three by Friday? | Skończycie rozdzielnię numer trzy do piątku?
> Ty | To be honest, that's not realistic. We're two people short. | Szczerze mówiąc, to nierealne. Brakuje nam dwóch osób.
> Kierownik | The client is expecting it. What would help? | Klient na to czeka. Co by pomogło?
> Ty | Two more electricians, and the cables that should have arrived on Monday. | Dwóch dodatkowych elektryków i kable, które miały przyjść w poniedziałek.
> Kierownik | The delivery is confirmed for tomorrow. I can lend you one person. | Dostawa jest potwierdzona na jutro. Mogę wam dać jedną osobę.
> Ty | With one more person we could finish by Tuesday, including the tests. | Z jedną osobą więcej skończymy do wtorku, razem z pomiarami.
> Kierownik | And if you work overtime on Saturday? | A jeśli zostaniecie w sobotę w nadgodzinach?
> Ty | Then Monday is possible, but I have to ask the team first. | Wtedy możliwy jest poniedziałek, ale najpierw muszę zapytać ekipę.
? Why isn't Friday realistic? | They are two people short | The client cancelled | The tests failed
? What does he have to do before agreeing to Saturday? | Ask the team | Order new cables | Call the client

# silownia | Motywacja i regularność | Kolega z pracy pyta, jak znajdujesz czas na trening.
= to stay in shape | trzymać formę | I train to *stay in shape*.
= to skip | opuścić, pominąć | I never *skip* leg day.
= habit | nawyk | It takes time to build a *habit*.
= willpower | silna wola | You need more than *willpower*.
= to give up | poddać się, zrezygnować | Don't *give up* after two weeks.
= exhausted | wykończony | I'm *exhausted* after a night shift.
= consistent | regularny, konsekwentny | Being *consistent* matters more than being perfect.
> Kolega | How do you find the energy to train after work? | Skąd bierzesz siłę na trening po pracy?
> Ty | I don't go home first. If I sit down on the sofa, it's over. | Nie wracam najpierw do domu. Jak usiądę na kanapie, to koniec.
> Kolega | I always give up after a couple of weeks. | Ja zawsze rezygnuję po paru tygodniach.
> Ty | You probably start too hard. Try two short workouts a week. | Pewnie zaczynasz zbyt mocno. Spróbuj dwóch krótkich treningów w tygodniu.
> Kolega | Is that really enough to see any progress? | To naprawdę wystarczy, żeby widzieć postępy?
> Ty | For a beginner, yes. Being consistent is the most important thing. | Początkującemu tak. Najważniejsza jest regularność.
> Kolega | Maybe I could join you on Thursday? | Może dołączyłbym do ciebie w czwartek?
> Ty | Sure. If you don't turn up, I'll come and get you. | Jasne. Jak nie przyjdziesz, to sam po ciebie przyjdę.
? Why doesn't he go home before training? | He would stay on the sofa | He lives too far away | He trains during work
? What does he say is most important? | Being consistent | Lifting heavy | Training every day

# praca | Odbiór i lista poprawek | Przed odbiorem omawiasz z klientem ostatnie poprawki.
= commissioning | uruchomienie, rozruch | *Commissioning* starts next week.
= snag list | lista usterek do poprawy | There are only six items on the *snag list*.
= handover | przekazanie obiektu | The *handover* is planned for March.
= walkthrough | obchód | Let's do a *walkthrough* with the client.
= to sign off | zatwierdzić podpisem | The client will *sign off* the work today.
= to comply with | być zgodnym z | The installation must *comply with* the standard.
= outstanding | zaległy, niedokończony | Are there any *outstanding* jobs?
> Klient | Let's go through the snag list together. | Przejdźmy razem przez listę poprawek.
> Ty | Of course. There were twelve items, and we've closed ten of them. | Oczywiście. Było dwanaście pozycji, dziesięć zamknęliśmy.
> Klient | Which two are still outstanding? | Które dwie jeszcze zostały?
> Ty | One missing label, and a cover plate that we're waiting for. | Jeden brakujący opis i osłona, na którą czekamy.
> Klient | Is either of them a safety issue? | Czy któraś z nich dotyczy bezpieczeństwa?
> Ty | The cover plate is, so that section stays locked until it arrives. | Osłona tak, więc ta sekcja zostaje zamknięta, dopóki nie dotrze.
> Klient | That's reasonable. When can we sign everything off? | Rozsądnie. Kiedy możemy wszystko podpisać?
> Ty | On Thursday, if the part arrives tomorrow as promised. | W czwartek, jeśli część przyjdzie jutro zgodnie z obietnicą.
? How many items are still open? | Two | Ten | Twelve
? Why does one section stay locked? | A cover plate is missing | A label is wrong | The client lost the key

# praca | Przekazanie zmiany | Mówisz następnej zmianie, co zrobione i na co uważać.
= shift | zmiana | The night *shift* takes over at seven.
= to take over | przejąć | Who will *take over* from you?
= to leave off | przerwać, skończyć w danym miejscu | Start where we *left off*.
= to keep an eye on | mieć na oku | *Keep an eye on* the temperature.
= so far | do tej pory | *So far* we've finished two rooms.
= to double-check | sprawdzić jeszcze raz | *Double-check* the labels before you connect anything.
= heads-up | ostrzeżenie, uprzedzenie | Just a *heads-up*, the lift is broken.
> Zmiennik | Hi. How did it go today? | Cześć. Jak dziś poszło?
> Ty | Pretty well. So far we've connected eight racks out of twelve. | Całkiem dobrze. Do tej pory podłączyliśmy osiem szaf z dwunastu.
> Zmiennik | Great. Where should we start? | Świetnie. Od czego mamy zacząć?
> Ty | From rack nine. All the cables are pulled and labelled, but not connected. | Od szafy dziewiątej. Wszystkie kable są przeciągnięte i opisane, ale niepodłączone.
> Zmiennik | Anything we should watch out for? | Na coś uważać?
> Ty | Yes. Side B is live now, so don't open those boxes without a permit. | Tak. Strona B jest już pod napięciem, więc nie otwierajcie tych skrzynek bez pozwolenia.
> Zmiennik | Got it. Is your padlock still on the breaker for side A? | Jasne. Twoja kłódka jest jeszcze na wyłączniku strony A?
> Ty | It is. Come with me, I'll take mine off and you can put yours on. | Jest. Chodź ze mną, zdejmę swoją, a ty założysz swoją.
? How many racks are still to be connected? | Four | Eight | Nine
? Which side is live? | Side B | Side A | Neither side

# rozmowy | Pogawędka przy kawie | Poniedziałek rano, zagaduje Cię kolega z ekipy.
= How's it going? | Co słychać? | Hi Tom, *how's it going?*
= can't complain | nie narzekam | Work is busy, but I *can't complain*.
= to be up to | porabiać, robić | What are you *up to* this weekend?
= to look forward to | nie móc się doczekać | I *look forward to* going home.
= to catch up | nadrobić zaległości w rozmowie | Let's *catch up* over lunch.
= by the way | a przy okazji | *By the way*, your phone rang earlier.
= to take it slow | nie spieszyć się, zwolnić | On Sundays I like to *take it slow*.
> Kolega | Morning! How's it going? | Cześć! Co słychać?
> Ty | Can't complain. I finally got some sleep. How about you? | Nie narzekam. W końcu się wyspałem. A u ciebie?
> Kolega | Tired. The kids were up at five. What were you up to at the weekend? | Padam. Dzieci wstały o piątej. Co porabiałeś w weekend?
> Ty | Not much. I called my family and watched the match. | Nic wielkiego. Zadzwoniłem do rodziny i obejrzałem mecz.
> Kolega | Oh, was it any good? I missed it. | I co, dobry był? Mnie ominął.
> Ty | The first half was boring, but the ending was great. | Pierwsza połowa nudna, ale końcówka świetna.
> Kolega | By the way, a few of us are going bowling on Friday. Do you fancy it? | A przy okazji, w piątek idziemy paczką na kręgle. Masz ochotę?
> Ty | Sounds fun, count me in. I look forward to it. | Brzmi fajnie, piszę się. Już się cieszę.
? Why is the colleague tired? | His children woke up early | He watched the match | He worked at the weekend
? What are they planning for Friday? | Bowling | A football match | A family dinner

# rozmowy | Gdy czegoś nie dosłyszysz | Hałas, szybka mowa i mocny akcent. Dopytujesz bez wstydu.
= to catch | dosłyszeć, zrozumieć | Sorry, I didn't *catch* your name.
= in other words | innymi słowy | *In other words*, we have to start again.
= to go over | omówić jeszcze raz, przejść przez coś | Can we *go over* the plan once more?
= to figure out | rozgryźć, dojść do czegoś | I can't *figure out* what he wants.
= to point out | zwrócić na coś uwagę | Thanks for *pointing that out*.
= to get it wrong | źle coś zrozumieć, pomylić się | I don't want to *get it wrong*.
= to make sure | upewnić się | I just want to *make sure*.
> Kolega | So the blokes from upstairs want it shifted before they knock off. | No i chłopaki z góry chcą, żeby to przesunąć, zanim skończą robotę.
> Ty | Sorry, I didn't catch that. It's really loud in here. | Sorry, nie dosłyszałem. Strasznie tu głośno.
> Kolega | They want this cabinet moved before the end of the day. | Chcą, żeby tę szafę przestawić przed końcem dnia.
> Ty | Just to make sure, do you mean the grey one by the door? | Tylko się upewnię, chodzi o tę szarą przy drzwiach?
> Kolega | No, the tall one behind you. | Nie, o tę wysoką za tobą.
> Ty | Good thing I asked. And what does "knock off" mean? | Dobrze, że zapytałem. A co znaczy „knock off”?
> Kolega | It means finish work. Sorry, I talk too fast. | Kończyć robotę. Sorry, mówię za szybko.
> Ty | No problem, I learn something new every day. | Nie szkodzi, codziennie uczę się czegoś nowego.
? What has to be moved? | The tall cabinet | The grey cabinet | The door
? What does "knock off" mean here? | To finish work | To hit something | To break something

# rozmowy | Masz inne zdanie | Nie zgadzasz się z kolegą, ale bez kłótni.
= to be fair | uczciwie mówiąc | *To be fair*, he did warn us.
= to see someone's point | rozumieć czyjś argument | I *see your point*, but it's too risky.
= as far as I know | o ile wiem | *As far as I know*, the shop is closed.
= it depends on | to zależy od | *It depends on* the weather.
= to make sense | mieć sens | That doesn't *make sense* to me.
= on the other hand | z drugiej strony | *On the other hand*, it saves time.
= to change your mind | zmienić zdanie | What made you *change your mind*?
> Kolega | I think we should start from the far end of the corridor. | Moim zdaniem powinniśmy zacząć od końca korytarza.
> Ty | I'm not so sure. We'd have to carry everything twice. | Nie jestem przekonany. Musielibyśmy wszystko nosić dwa razy.
> Kolega | Maybe, but nobody would be in our way there. | Może, ale nikt by nam tam nie przeszkadzał.
> Ty | I see your point. On the other hand, the lights don't work there yet. | Rozumiem, o co ci chodzi. Z drugiej strony nie ma tam jeszcze światła.
> Kolega | Oh, I didn't know that. As far as I knew, they were fixed on Monday. | O, nie wiedziałem. O ile mi było wiadomo, naprawili je w poniedziałek.
> Ty | Only half of them. What if we start here and swap after lunch? | Tylko połowę. A może zaczniemy tutaj i zamienimy się po obiedzie?
> Kolega | That makes sense. You've changed my mind. | To ma sens. Przekonałeś mnie.
> Ty | To be fair, your idea wasn't bad either. | Uczciwie mówiąc, twój pomysł też nie był zły.
? What is the problem at the far end? | Some lights don't work | It is too crowded | The door is locked
? What do they agree to do? | Start here and swap later | Start at the far end | Wait until Monday

# rozmowy | Prośba i grzeczna odmowa | Ktoś prosi o pomoc, a Ty masz pełne ręce roboty.
= to do someone a favour | wyświadczyć komuś przysługę | Could you *do me a favour*?
= would you mind | czy miałbyś coś przeciwko | *Would you mind* closing the door?
= to be tied up | być zajętym | I'm *tied up* until three.
= I'd rather not | wolałbym nie | Work on Sunday? *I'd rather not*.
= to give someone a lift | podwieźć kogoś | Can you *give me a lift* to the station?
= in a hurry | w pośpiechu | Sorry, I'm *in a hurry*.
= to owe | być winnym, być dłużnym | Thanks, I *owe* you a coffee.
> Kolega | Could you do me a favour and help me with this drum? | Zrobisz mi przysługę i pomożesz mi z tym bębnem?
> Ty | I'm a bit tied up right now. Can it wait half an hour? | Teraz jestem trochę zajęty. Może to poczekać pół godziny?
> Kolega | Sure, it's not urgent. Would you mind if I borrowed your trolley? | Jasne, nie pali się. Mogę pożyczyć twój wózek?
> Ty | Go ahead, but bring it back, please. The last one disappeared. | Śmiało, tylko oddaj, proszę. Poprzedni zniknął.
> Kolega | I promise. Are you driving into town after work, by any chance? | Obiecuję. A nie jedziesz może po pracy do miasta?
> Ty | Yes, I am. Do you need a lift? | Jadę. Podwieźć cię?
> Kolega | That would be great. I owe you one. | Byłoby super. Mam u ciebie dług.
> Ty | Don't worry about it. Just be at the car at five. | Daj spokój. Bądź tylko przy aucie o piątej.
? Why can't he help immediately? | He is busy | He is in town | He has hurt his back
? What does the colleague borrow? | A trolley | A car | A drum

# rozmowy | Opowiadasz o sobie | Nowy kolega pyta, skąd jesteś i jak Ci się tu żyje.
= originally from | pochodzić z | I'm *originally from* Poland.
= to grow up | dorastać | I *grew up* in a small town.
= to settle in | zadomowić się | It took me a month to *settle in*.
= to be used to | być przyzwyczajonym do | I'm *used to* cold winters.
= homesick | stęskniony za domem | I sometimes feel *homesick*.
= to end up | wylądować gdzieś, skończyć jako | We got lost and *ended up* in Sweden.
= to get on with | dogadywać się z | I *get on with* everyone in the team.
> Kolega | Your English is good. Where are you from? | Dobrze mówisz po angielsku. Skąd jesteś?
> Ty | Thanks, I'm still learning. I'm originally from Poland. | Dzięki, ciągle się uczę. Pochodzę z Polski.
> Kolega | And how did you end up in Norway? | A jak trafiłeś do Norwegii?
> Ty | A friend told me about a job here, and I decided to try. | Znajomy powiedział mi o pracy i postanowiłem spróbować.
> Kolega | Is it hard to be away from home? | Ciężko być z dala od domu?
> Ty | Sometimes I get homesick, but we talk every evening. | Czasem tęsknię, ale rozmawiamy co wieczór.
> Kolega | And have you got used to the weather? | A do pogody już przywykłeś?
> Ty | The cold is fine. The dark winters are harder. | Zimno mi nie przeszkadza. Gorzej z ciemnymi zimami.
? How did he find the job? | Through a friend | Through an advert | Through his family
? What does he find difficult? | The dark winters | The cold | The language

# rozmowy | Nieporozumienie i przeprosiny | Coś poszło nie tak. Wyjaśniacie to spokojnie.
= my fault | moja wina | Sorry, that was *my fault*.
= to mix up | pomylić ze sobą | I always *mix up* their names.
= on purpose | specjalnie, celowo | He didn't do it *on purpose*.
= it slipped my mind | wyleciało mi z głowy | I meant to call, but *it slipped my mind*.
= to make up for | zrekompensować, nadrobić | Let me *make up for* it.
= no hard feelings | bez urazy | It was only a joke, *no hard feelings*.
= to blame | obwiniać | I don't *blame* you.
> Kolega | Did you take my drill this morning? I looked everywhere. | Wziąłeś rano moją wiertarkę? Szukałem jej wszędzie.
> Ty | Oh no, I must have mixed them up. They look the same. | O nie, musiałem je pomylić. Wyglądają tak samo.
> Kolega | I lost an hour because of that. | Straciłem przez to godzinę.
> Ty | I'm really sorry, it's my fault. I didn't do it on purpose. | Bardzo przepraszam, moja wina. Nie zrobiłem tego specjalnie.
> Kolega | I know. I was just annoyed. | Wiem. Po prostu się wkurzyłem.
> Ty | I don't blame you. Let me help you catch up after the break. | Nie dziwię ci się. Pomogę ci to nadrobić po przerwie.
> Kolega | Deal. And let's put our names on the tools. | Umowa stoi. I podpiszmy narzędzia.
> Ty | Good idea. No hard feelings? | Dobry pomysł. Bez urazy?
? What happened to the drill? | It was taken by mistake | It broke | It was stolen
? How will they avoid the problem in future? | By putting names on the tools | By buying new drills | By working separately

# rozmowy | Rozmowa przez telefon | Słaby zasięg, a trzeba umówić się z biurem.
= to hang on | poczekać chwilę | *Hang on*, I'll find a pen.
= to call back | oddzwonić | Can I *call you back* in five minutes?
= to break up | przerywać (o połączeniu) | You're *breaking up*, I can't hear you.
= to put someone through | połączyć z kimś | I'll *put you through* to the office.
= to get hold of | złapać kogoś, skontaktować się | I can't *get hold of* the manager.
= to speak up | mówić głośniej | You'll have to *speak up*, the fan is on.
= to spell | przeliterować | Can you *spell* your surname, please?
> Biuro | Good morning, how can I help? | Dzień dobry, w czym mogę pomóc?
> Ty | Hello, I'm trying to get hold of Kari from the pay office. | Dzień dobry, próbuję złapać Kari z działu płac.
> Biuro | Sorry, you're breaking up. Could you speak up a bit? | Przepraszam, przerywa. Może pan mówić trochę głośniej?
> Ty | Hang on, I'll go outside. Is that better now? | Chwileczkę, wyjdę na zewnątrz. Teraz lepiej?
> Biuro | Much better. Kari is in a meeting. Can I take a message? | Dużo lepiej. Kari jest na spotkaniu. Coś przekazać?
> Ty | Yes, please. Could she call me back after three? | Tak, poproszę. Czy mogłaby oddzwonić po trzeciej?
> Biuro | Of course. Could you spell your surname for me? | Oczywiście. Może pan przeliterować nazwisko?
> Ty | Sure, and I'll give you my number as well. | Jasne, podam też od razu numer.
? Why does he go outside? | To get a better signal | To meet Kari | To smoke
? When should Kari call back? | After three | Before three | Tomorrow morning

# rozmowy | Luźne gadki w ekipie | Żarty i potoczne zwroty, których nie ma w podręczniku.
= piece of cake | bułka z masłem | Don't worry, it's a *piece of cake*.
= to call it a day | kończyć na dziś | It's late, let's *call it a day*.
= to get the hang of | złapać, o co chodzi, nabrać wprawy | You'll soon *get the hang of* it.
= you're kidding | żartujesz | They cancelled it again? *You're kidding!*
= to pull someone's leg | wkręcać kogoś, nabierać | Is that true, or are you *pulling my leg*?
= to be fed up with | mieć czegoś dość | I'm *fed up with* this rain.
= fingers crossed | trzymam kciuki | The test is tomorrow, *fingers crossed*.
> Kolega | The boss says we're working on Christmas Day. | Szef mówi, że w Boże Narodzenie pracujemy.
> Ty | You're kidding! I've already bought my ticket home. | Żartujesz! Mam już kupiony bilet do domu.
> Kolega | Relax, I'm just pulling your leg. | Spokojnie, tylko cię wkręcam.
> Ty | Very funny. My heart almost stopped. | Bardzo śmieszne. O mało nie dostałem zawału.
> Kolega | How's the new bending machine, by the way? | A jak tam nowa giętarka?
> Ty | It was a nightmare at first, but I'm getting the hang of it. | Na początku koszmar, ale powoli łapię, o co chodzi.
> Kolega | See? Piece of cake. Shall we call it a day? | Widzisz? Bułka z masłem. Kończymy na dziś?
> Ty | Definitely. I'm fed up with these stairs. | Zdecydowanie. Mam dość tych schodów.
? Was the colleague serious about Christmas? | No, he was joking | Yes, he was | He wasn't sure
? How is the new machine going? | He is getting better at it | He can't use it at all | It has broken down
`;

// kategoria | angielski | polski
const PHRASES_SRC = `
Bezpieczeństwo | Stop! Don't touch that! | Stój! Nie dotykaj tego!
Bezpieczeństwo | Has anyone tested this for voltage? | Czy ktoś sprawdził tu napięcie?
Bezpieczeństwo | Is it live or dead? | Jest pod napięciem czy bez?
Bezpieczeństwo | Who has the key to this padlock? | Kto ma klucz do tej kłódki?
Bezpieczeństwo | Do we have a permit for this? | Mamy na to pozwolenie?
Bezpieczeństwo | I don't feel safe doing this. | To nie jest bezpieczne, nie chcę tego robić.
Bezpieczeństwo | Please stand back. | Proszę się odsunąć.
Bezpieczeństwo | I'd like to report a near miss. | Chcę zgłosić zdarzenie potencjalnie wypadkowe.
Nagły wypadek | Call an ambulance! | Wezwij karetkę!
Nagły wypadek | He's had an electric shock. | Poraził go prąd.
Nagły wypadek | Switch off the power now! | Wyłącz zasilanie natychmiast!
Nagły wypadek | Where is the first-aid kit? | Gdzie jest apteczka?
Nagły wypadek | Where is the nearest defibrillator? | Gdzie jest najbliższy defibrylator?
Nagły wypadek | There's a fire in the electrical room. | W rozdzielni jest pożar.
Gdy nie rozumiesz | Could you say that again, please? | Możesz powtórzyć?
Gdy nie rozumiesz | Could you speak a bit more slowly? | Możesz mówić trochę wolniej?
Gdy nie rozumiesz | What does that word mean? | Co znaczy to słowo?
Gdy nie rozumiesz | Do you mean this one or that one? | Chodzi ci o ten czy o tamten?
Gdy nie rozumiesz | Let me check that I've understood. | Sprawdzę, czy dobrze zrozumiałem.
Gdy nie rozumiesz | Could you show me on the drawing? | Możesz mi pokazać na rysunku?
Gdy nie rozumiesz | Can you text me the details? | Możesz mi wysłać szczegóły SMS-em?
Praca na co dzień | Can you give me a hand? | Możesz mi pomóc?
Praca na co dzień | Where should this cable go? | Dokąd ma iść ten kabel?
Praca na co dzień | Can you pass me the pliers? | Podasz mi kombinerki?
Praca na co dzień | Hold this for a second, please. | Przytrzymaj to przez chwilę.
Praca na co dzień | We need a longer ladder. | Potrzebujemy dłuższej drabiny.
Praca na co dzień | This cable is too short. | Ten kabel jest za krótki.
Praca na co dzień | It doesn't fit. | Nie pasuje.
Praca na co dzień | I'm nearly done. | Prawie skończyłem.
Praca na co dzień | I'll be back in ten minutes. | Wrócę za dziesięć minut.
Z kierownikiem | We're waiting for materials. | Czekamy na materiały.
Z kierownikiem | We need more time for testing. | Potrzebujemy więcej czasu na pomiary.
Z kierownikiem | That wasn't in the drawing. | Tego nie było na rysunku.
Z kierownikiem | Could you confirm that by email? | Możesz to potwierdzić mailem?
Z kierownikiem | I need Friday off, please. | Potrzebuję wolnego w piątek.
Z kierownikiem | There's a mistake in my payslip. | Mam błąd na pasku wypłaty.
Z kierownikiem | How many hours do I have this month? | Ile mam godzin w tym miesiącu?
Podróż | Where can I collect my luggage? | Gdzie mogę odebrać bagaż?
Podróż | My suitcase hasn't arrived. | Moja walizka nie dotarła.
Podróż | Which platform does the train leave from? | Z którego peronu odjeżdża pociąg?
Podróż | Is this seat taken? | Czy to miejsce jest zajęte?
Podróż | Could I have a receipt, please? | Mogę prosić o paragon?
Podróż | Can I check out later? | Mogę się wymeldować później?
Siłownia | Are you using this? | Używasz tego?
Siłownia | Do I need to book this class? | Czy na te zajęcia trzeba się zapisać?
Siłownia | Will you be much longer? | Długo ci jeszcze zejdzie?
Siłownia | Could you put the weights back, please? | Możesz odłożyć ciężary?
Jedzenie | Does this contain nuts? | Czy to zawiera orzechy?
Jedzenie | No sugar for me, thanks. | Dla mnie bez cukru, dzięki.
Jedzenie | Can I get that to take away? | Mogę to wziąć na wynos?
Jedzenie | Can we pay separately? | Możemy zapłacić osobno?
Zaczynasz rozmowę | How was your weekend? | Jak minął weekend?
Zaczynasz rozmowę | Have you got a second? | Masz sekundę?
Zaczynasz rozmowę | Long time no see! | Kopę lat!
Zaczynasz rozmowę | Mind if I join you? | Mogę się dosiąść?
Zaczynasz rozmowę | You look tired. Rough night? | Wyglądasz na zmęczonego. Ciężka noc?
Zaczynasz rozmowę | Have you heard the news? | Słyszałeś nowinę?
Zaczynasz rozmowę | How long have you worked here? | Jak długo tu pracujesz?
Zaczynasz rozmowę | I fly home every few weeks. | Co kilka tygodni lecę do domu.
Zaczynasz rozmowę | Any plans for tonight? | Masz plany na wieczór?
Reagujesz | That's a shame. | Szkoda.
Reagujesz | Good for you! | No i super, gratuluję!
Reagujesz | No way! | Nie gadaj!
Reagujesz | I know what you mean. | Wiem, co masz na myśli.
Reagujesz | It happens to everyone. | Każdemu się zdarza.
Reagujesz | You're absolutely right. | Masz całkowitą rację.
Reagujesz | I don't mind either way. | Wszystko mi jedno.
Reagujesz | It's up to you. | Ty decydujesz.
Szukasz słowa | How do I put it? | Jak by to powiedzieć?
Szukasz słowa | It's on the tip of my tongue. | Mam to na końcu języka.
Szukasz słowa | What do you call this in English? | Jak to się nazywa po angielsku?
Szukasz słowa | Let me think for a moment. | Daj mi chwilę pomyśleć.
Szukasz słowa | It's a kind of tool for cutting cables. | To takie narzędzie do cięcia kabli.
Kończysz rozmowę | Anyway, I'd better get back to work. | Dobra, muszę wracać do pracy.
Kończysz rozmowę | It was nice talking to you. | Miło się rozmawiało.
Kończysz rozmowę | Say hi to your family. | Pozdrów rodzinę.
Kończysz rozmowę | See you tomorrow! | Do jutra!
Kończysz rozmowę | Have a good one! | Trzymaj się, miłego dnia!
`;

const parts = l => l.split('|').map(s => s.trim());
const LESSONS = LESSONS_SRC.trim().split(/\n\s*\n/).map(block => {
  const o = { words: [], talk: [], quiz: [] };
  for (const line of block.split('\n')) {
    const p = parts(line.slice(1));
    if (line[0] === '#') [o.topic, o.title, o.scene] = p;
    if (line[0] === '=') o.words.push({ en: p[0], pl: p[1], ex: p[2] });
    if (line[0] === '>') o.talk.push({ who: p[0], en: p[1], pl: p[2] });
    if (line[0] === '?') o.quiz.push({ q: p[0], a: p.slice(1) });
  }
  return o;
});
// Kolejność nauki: lekcja rozmów (dopisane na końcu, od 30) wchodzi po każdych trzech pozostałych.
const ORDER = [];
for (let i = 0, talk = 30; i < 30; i++) { ORDER.push(i); if (i % 3 === 2 && talk < LESSONS.length) ORDER.push(talk++); }
const PHRASES = PHRASES_SRC.trim().split('\n').map(l => { const p = parts(l); return { cat: p[0], en: p[1], pl: p[2] }; });
// Pojedyncze zdania z dialogu do ćwiczenia "ułóż zdanie" (tylko gdy polska wersja ma tyle samo zdań).
const sentences = L => L.talk.flatMap(t => {
  const cut = s => s.match(/[^.?!]+[.?!]+/g).map(x => x.trim()), en = cut(t.en), pl = cut(t.pl);
  return en.length === pl.length ? en.map((e, i) => ({ en: e, pl: pl[i] })) : [];
}).filter(x => { const n = x.en.split(' ').length; return n >= 5 && n <= 10; });
if (typeof module !== 'undefined') module.exports = { LESSONS, ORDER, PHRASES, sentences };
