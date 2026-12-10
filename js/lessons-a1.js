/* A1 — Boşlanğiç daraja. Har bir dars: t (sarlavha), uz, s (qisqa mazmun), b (izoh HTML), ex (misollar), q (maşqlar).
   Maşq formatlari: ['mc', savol, 'töğri|xato|xato', izoh] · ['fill', '... ___ ...', 'javob|muqobil', izoh]
                    ['ord', 'Inglizça gap.', 'özbekça tarjima'] · ['lis', 'Tinglanadigan gap.', 'tarjima'] */
window.LESSONS = window.LESSONS || [];
LESSONS.push(
{
    id: "a1-01", lv: "A1", t: "To be: am / is / are", uz: "\"Bölmoq\" fe'li — men ...man, u ...dir",
    s: `Özbek tilida «Men talabaman» deymiz — fe'l yöq, qöşimça bor. Ingliz tilida esa gapda <b>har doim fe'l</b> bölişi şart. Şu böşliqni <b>am / is / are</b> töldiradi.`,
    b: `<h2>Olmoşlar va to be</h2>
<table><tr><th>Olmoş</th><th>To be</th><th>Qisqa şakl</th><th>Misol</th></tr>
<tr><td>I (men)</td><td><b>am</b></td><td>I'm</td><td><span class="say">I am a teacher.</span></td></tr>
<tr><td>you (sen / siz)</td><td><b>are</b></td><td>you're</td><td><span class="say">You are kind.</span></td></tr>
<tr><td>he (u — erkak)</td><td><b>is</b></td><td>he's</td><td><span class="say">He is tired.</span></td></tr>
<tr><td>she (u — ayol)</td><td><b>is</b></td><td>she's</td><td><span class="say">She is from Tashkent.</span></td></tr>
<tr><td>it (u — narsa, hayvon)</td><td><b>is</b></td><td>it's</td><td><span class="say">It is cold today.</span></td></tr>
<tr><td>we (biz)</td><td><b>are</b></td><td>we're</td><td><span class="say">We are friends.</span></td></tr>
<tr><td>they (ular)</td><td><b>are</b></td><td>they're</td><td><span class="say">They are at home.</span></td></tr></table>
<div class="rule"><span class="formula">Ega + am/is/are + ot / sifat / joy</span><br>To be şaxs, kasb, holat, yoş, joy va millatni bildiradi.</div>
<p>Özbek tilidagi «u» uçta söz bilan aytiladi: erkak — <b>he</b>, ayol — <b>she</b>, narsa yoki hayvon — <b>it</b>.</p>
<p>Yoş ham to be bilan aytiladi: <span class="say">I am thirty years old.</span> («Menda 30 yoş bor» emas!)</p>
<div class="warn"><span class="bad">I student.</span> → <span class="good">I am a student.</span> &nbsp; <span class="bad">She very busy.</span> → <span class="good">She is very busy.</span><br>Fe'lsiz gap ingliz tilida xato hisoblanadi.</div>
<div class="tip">Ögzaki nutqda deyarli har doim qisqa şakl işlatiladi: <span class="say">I'm fine. She's here. They're late.</span></div>`,
    ex: [["I am a software engineer.", "Men dasturiy ta'minot muhandisiman."], ["My brother is twenty-five.", "Akam yigirma beş yoşda."], ["The office is on the third floor.", "Ofis uçinçi qavatda."], ["We are hungry.", "Biz oçmiz."], ["It is a beautiful city.", "Bu çiroyli şahar."]],
    q: [
        ["mc", "She ___ a doctor.", "is|am|are"],
        ["mc", "They ___ my colleagues.", "are|is|am"],
        ["mc", "I ___ thirty years old.", "am|is|have", "Yoş «have» bilan emas, to be bilan aytiladi."],
        ["fill", "We ___ from Uzbekistan.", "are"],
        ["fill", "My phone ___ on the table.", "is"],
        ["fill", "I ___ very happy today.", "am|'m"],
        ["ord", "My sister is a nurse.", "Opam hamşira."],
        ["ord", "They are at the airport.", "Ular aeroportda."],
        ["lis", "I am from Samarkand.", "Men Samarqanddanman."],
        ["lis", "He is my best friend.", "U mening eng yaqin dostim."]
    ]
},
{
    id: "a1-02", lv: "A1", t: "To be: inkor va söroq", uz: "Emas va ...mi? — isn't, aren't, Are you...?",
    s: `Inkor uçun to be dan keyin <b>not</b> qöşiladi. Söroq uçun esa to be eganing <b>oldiga</b> çiqadi — boşqa heç narsa kerak emas.`,
    b: `<h2>Inkor (negative)</h2>
<table><tr><th>Töliq</th><th>Qisqa</th></tr>
<tr><td>I am not</td><td>I'm not</td></tr>
<tr><td>he / she / it is not</td><td>isn't</td></tr>
<tr><td>you / we / they are not</td><td>aren't</td></tr></table>
<p><span class="say">I'm not ready.</span> — Men tayyor emasman. <span class="say">It isn't expensive.</span> — Bu qimmat emas.</p>
<h2>Söroq (question)</h2>
<div class="rule"><span class="formula">Am/Is/Are + ega + ...?</span><br><span class="say">You are busy.</span> → <span class="say">Are you busy?</span></div>
<table><tr><th>Savol</th><th>Qisqa javob (+)</th><th>Qisqa javob (−)</th></tr>
<tr><td>Are you a student?</td><td>Yes, I am.</td><td>No, I'm not.</td></tr>
<tr><td>Is she married?</td><td>Yes, she is.</td><td>No, she isn't.</td></tr>
<tr><td>Are they here?</td><td>Yes, they are.</td><td>No, they aren't.</td></tr></table>
<div class="warn">Qisqa ijobiy javobda qisqartma işlatilmaydi: <span class="bad">Yes, I'm.</span> → <span class="good">Yes, I am.</span></div>
<h3>Söroq sözi bilan</h3>
<p><span class="say">Where are you from?</span> · <span class="say">How old is your son?</span> · <span class="say">What is your name?</span></p>
<div class="tip">Ingliz tilida söroq gapda ohang (intonatsiya) «Yes/No» savollarda oxirida kötariladi: <span class="say">Are you OK?</span></div>`,
    ex: [["Are you tired?", "Çarçadingizmi?"], ["No, I'm not. I'm fine.", "Yöq. Yaxşiman."], ["Is the shop open?", "Dökon oçiqmi?"], ["They aren't at work today.", "Ular bugun işda emas."], ["Where is the bathroom?", "Hojatxona qayerda?"]],
    q: [
        ["mc", "___ your brother a student?", "Is|Are|Am"],
        ["mc", "Are you from Bukhara? — Yes, ___.", "I am|I'm|I is", "Qisqa ijobiy javobda qisqartma işlatilmaydi."],
        ["mc", "We ___ late. We're on time!", "aren't|isn't|amn't"],
        ["fill", "I ___ not hungry, thanks.", "am"],
        ["fill", "The museum ___ open on Mondays. It's closed.", "isn't|is not"],
        ["fill", "___ they your parents?", "Are"],
        ["ord", "Is your office far from here?", "Ofisingiz bu yerdan uzoqmi?"],
        ["ord", "Where are your keys?", "Kalitlaringiz qayerda?"],
        ["lis", "Are you ready?", "Tayyormisiz?"],
        ["lis", "She is not at home.", "U uyda emas."]
    ]
},
{
    id: "a1-03", lv: "A1", t: "A / an, this / that", uz: "Noaniq artikl va körsatiş olmoşlari",
    s: `Birlikdagi sanaladigan ot oldidan <b>a</b> yoki <b>an</b> qöyiladi (bitta, qandaydir). Yaqin va uzoq narsalarni <b>this / that / these / those</b> bilan körsatamiz.`,
    b: `<h2>A yoki an?</h2>
<div class="rule">Qoida <b>harfga emas, tovuşga</b> qaraydi:<br><b>a</b> + undoş tovuş: a book, a car, <b>a university</b> (/juː/ — «yu» tovuşi)<br><b>an</b> + unli tovuş: an apple, an egg, <b>an hour</b> (h aytilmaydi)</div>
<p>Kasbni aytganda ham a/an şart: <span class="say">She is an engineer.</span> <span class="say">I am a teacher.</span></p>
<div class="warn"><span class="bad">He is doctor.</span> → <span class="good">He is a doctor.</span> Özbek tilida artikl yöq, şuning uçun uni unutiş eng köp uçraydigan xato.</div>
<p>Köplikda va sanalmaydigan otlarda a/an işlatilmaydi: <span class="bad">a books</span>, <span class="bad">a water</span>.</p>
<h2>This, that, these, those</h2>
<table><tr><th></th><th>Yaqin (bu)</th><th>Uzoq (u)</th></tr>
<tr><td>Birlik</td><td><b>this</b> book</td><td><b>that</b> house</td></tr>
<tr><td>Köplik</td><td><b>these</b> books</td><td><b>those</b> houses</td></tr></table>
<p><span class="say">This is my laptop.</span> · <span class="say">Those are my neighbours.</span> · <span class="say">What is that?</span></p>
<div class="tip">«This» va «these» tovuşlari farq qiladi: this — qisqa /ɪ/, these — çözik /iː/. Talaffuz böğlimida tinglab köring.</div>`,
    ex: [["I have an idea.", "Menda bir fikr bor."], ["This is an old photo.", "Bu eski surat."], ["That is a university.", "Anavi — universitet."], ["These shoes are new.", "Bu poyabzallar yangi."], ["Is that your car?", "Anavi sizning maşinangizmi?"]],
    q: [
        ["mc", "She is ___ architect.", "an|a|—"],
        ["mc", "It takes ___ hour to get there.", "an|a|—", "«hour» sözida h aytilmaydi, unli tovuş bilan boşlanadi."],
        ["mc", "He studies at ___ university.", "a|an|—", "university /juː/ — undoş «y» tovuşi bilan boşlanadi."],
        ["mc", "___ apples are very sweet. (qölimdagi olmalar)", "These|This|That"],
        ["fill", "My father is ___ driver.", "a"],
        ["fill", "Look at ___ birds in the sky! (uzoqda)", "those"],
        ["fill", "I eat ___ egg every morning.", "an"],
        ["ord", "This is an interesting book.", "Bu qiziqarli kitob."],
        ["ord", "Is that your umbrella?", "Anavi sizning soyaboningizmi?"],
        ["lis", "These are my children.", "Bular mening farzandlarim."]
    ]
},
{
    id: "a1-04", lv: "A1", t: "Köplik: -s, -es va notöğri otlar", uz: "Otlarning köplik şakli",
    s: `Köp otlar oxiriga <b>-s</b> qöşib köplikka aylanadi. Ba'zi otlarda <b>-es</b>, <b>-ies</b> yoki butunlay boşqa şakl bor.`,
    b: `<h2>Qoidalar</h2>
<table><tr><th>Ot oxiri</th><th>Qoida</th><th>Misol</th></tr>
<tr><td>Köpçilik otlar</td><td>+ s</td><td>book → books, car → cars</td></tr>
<tr><td>-s, -ss, -sh, -ch, -x</td><td>+ es</td><td>bus → buses, box → boxes, watch → watches</td></tr>
<tr><td>undoş + y</td><td>y → ies</td><td>city → cities, baby → babies</td></tr>
<tr><td>unli + y</td><td>+ s</td><td>day → days, boy → boys</td></tr>
<tr><td>-f / -fe</td><td>→ ves</td><td>knife → knives, wife → wives, leaf → leaves</td></tr></table>
<h2>Notöğri köplik</h2>
<table><tr><th>Birlik</th><th>Köplik</th></tr>
<tr><td>man / woman</td><td><span class="say">men / women</span></td></tr>
<tr><td>child</td><td><span class="say">children</span></td></tr>
<tr><td>person</td><td><span class="say">people</span></td></tr>
<tr><td>foot / tooth</td><td><span class="say">feet / teeth</span></td></tr>
<tr><td>mouse</td><td><span class="say">mice</span></td></tr>
<tr><td>sheep / fish</td><td>sheep / fish (özgarmaydi)</td></tr></table>
<div class="warn">Özbek tilida «uçta kitob» deymiz — sondan keyin köplik qöşimçasi kerak emas. Ingliz tilida esa <b>şart</b>: <span class="bad">three book</span> → <span class="good">three books</span>.</div>
<div class="tip">-es qöşilganda yangi böğin paydo böladi: bus /bʌs/ → buses /ˈbʌsɪz/. Oddiy -s esa böğin qöşmaydi: cats.</div>`,
    ex: [["I have two children.", "Mening ikkita farzandim bor."], ["There are many people here.", "Bu yerda odam köp."], ["These boxes are heavy.", "Bu qutilar oğir."], ["Brush your teeth.", "Tişingizni yuving."], ["We visited three cities.", "Biz uçta şaharga bordik."]],
    q: [
        ["mc", "one child, two ___", "children|childs|childrens"],
        ["mc", "one city, five ___", "cities|citys|cityes"],
        ["mc", "one knife, three ___", "knives|knifes|knifs"],
        ["fill", "one watch, two ___", "watches"],
        ["fill", "one woman, ten ___", "women"],
        ["fill", "one day, seven ___", "days"],
        ["mc", "There are four ___ in my family.", "people|peoples|persons"],
        ["ord", "My feet are cold.", "Oyoqlarim sovqotdi."],
        ["lis", "The babies are sleeping.", "Çaqaloqlar uxlayapti."]
    ]
},
{
    id: "a1-05", lv: "A1", t: "Egalik: my, your... va 's", uz: "Kimga tegişli? — egalik olmoşlari",
    s: `Özbek tilida egalik qöşimça bilan aytiladi (kitob<b>im</b>). Ingliz tilida esa ot oldidan alohida söz qöyiladi: <b>my</b> book. Odamga tegişlilikni <b>'s</b> bildiradi.`,
    b: `<h2>Egalik sifatlari</h2>
<table><tr><th>Olmoş</th><th>Egalik</th><th>Misol</th></tr>
<tr><td>I</td><td><b>my</b> (mening)</td><td>my name</td></tr>
<tr><td>you</td><td><b>your</b> (sening/sizning)</td><td>your phone</td></tr>
<tr><td>he</td><td><b>his</b> (uning — erkak)</td><td>his car</td></tr>
<tr><td>she</td><td><b>her</b> (uning — ayol)</td><td>her bag</td></tr>
<tr><td>it</td><td><b>its</b> (uning — narsa)</td><td>its colour</td></tr>
<tr><td>we</td><td><b>our</b> (bizning)</td><td>our house</td></tr>
<tr><td>they</td><td><b>their</b> (ularning)</td><td>their children</td></tr></table>
<h2>'s — kimningdir narsasi</h2>
<div class="rule"><span class="formula">Ega + 's + narsa</span> — <span class="say">Anna's phone</span> (Annaning telefoni), <span class="say">my father's car</span><br>Köplikdagi -s bilan tugagan söz: faqat apostrof — <span class="say">my parents' house</span></div>
<div class="warn"><b>its</b> (uning) va <b>it's</b> (= it is) — boşqa-boşqa sözlar! <span class="say">The dog is eating its food.</span> · <span class="say">It's late.</span></div>
<div class="warn">Erkak uçun his, ayol uçun her: <span class="bad">My sister and his husband</span> → <span class="good">My sister and her husband</span>.</div>`,
    ex: [["What's your name?", "Ismingiz nima?"], ["Her husband is a pilot.", "Uning eri uçuvçi."], ["This is my friend's laptop.", "Bu dostimning noutbuki."], ["Their flat is small but nice.", "Ularning kvartirasi kiçkina, lekin yaxşi."], ["Our teacher is from London.", "Bizning öqituvçimiz Londondan."]],
    q: [
        ["mc", "Malika lives with ___ parents.", "her|his|their"],
        ["mc", "We love ___ new house.", "our|us|we"],
        ["mc", "The cat is playing with ___ toy.", "its|it's|it"],
        ["fill", "This is Tom___ bike.", "'s"],
        ["fill", "I like my job. ___ colleagues are friendly. (mening)", "My"],
        ["fill", "Sardor and ___ wife are doctors.", "his"],
        ["mc", "The ___ room is upstairs. (ikki qizning xonasi)", "girls'|girl's|girls"],
        ["ord", "What is your brother's name?", "Akangizning ismi nima?"],
        ["lis", "Their son is very clever.", "Ularning öğli juda aqlli."]
    ]
},
{
    id: "a1-06", lv: "A1", t: "There is / there are", uz: "...da ... bor — narsaning mavjudligi",
    s: `Biror joyda narsa <b>bor</b> yoki <b>yöq</b> ekanini aytiş uçun <b>there is</b> (birlik) va <b>there are</b> (köplik) işlatiladi.`,
    b: `<div class="rule"><span class="formula">There is + birlik ot + joy</span> — <span class="say">There is a bank near my house.</span><br><span class="formula">There are + köplik ot + joy</span> — <span class="say">There are two bedrooms in the flat.</span></div>
<h2>Inkor va söroq</h2>
<table><tr><th></th><th>Birlik</th><th>Köplik</th></tr>
<tr><td>Inkor</td><td>There isn't a lift.</td><td>There aren't any chairs.</td></tr>
<tr><td>Söroq</td><td>Is there a pharmacy here?</td><td>Are there any shops?</td></tr>
<tr><td>Javob</td><td>Yes, there is. / No, there isn't.</td><td>Yes, there are. / No, there aren't.</td></tr></table>
<p>Söz tartibi özbekçaga teskari: «Stol ustida kitob bor» → <span class="say">There is a book on the table.</span></p>
<div class="warn">«Bor» deb <b>have</b> işlatmang: <span class="bad">In my room have a TV.</span> → <span class="good">There is a TV in my room.</span></div>
<div class="tip">How many...? savoli bilan: <span class="say">How many students are there in your group?</span></div>`,
    ex: [["There is a nice café on the corner.", "Muyulişda yaxşi kafe bor."], ["There are a lot of trees in the park.", "Boğda daraxtlar köp."], ["Is there a bus stop near here?", "Yaqin atrofda avtobus bekati bormi?"], ["There aren't any eggs in the fridge.", "Muzlatgiçda tuxum yöq."], ["How many rooms are there?", "Neçta xona bor?"]],
    q: [
        ["mc", "There ___ a cat under the bed.", "is|are|have"],
        ["mc", "There ___ five apples in the bag.", "are|is|be"],
        ["mc", "___ there any milk? (sanalmaydigan)", "Is|Are|Have"],
        ["fill", "There ___ any good restaurants here. (inkor, köplik)", "aren't|are not"],
        ["fill", "Is there a hospital in this town? — Yes, there ___.", "is"],
        ["fill", "How many people ___ there in your family?", "are"],
        ["ord", "There is a big window in the kitchen.", "Oşxonada katta deraza bor."],
        ["ord", "Are there any questions?", "Savollar bormi?"],
        ["lis", "There are two parks in our street.", "Köçamizda ikkita boğ bor."]
    ]
},
{
    id: "a1-07", lv: "A1", t: "Have / have got", uz: "Menda ... bor — egalik",
    s: `«Menda maşina bor» ingliz tilida <b>I have a car</b> deb aytiladi: ega + <b>have</b>. Uçinçi şaxs birlikda (he/she/it) <b>has</b> böladi.`,
    b: `<table><tr><th>Ega</th><th>Fe'l</th><th>Misol</th></tr>
<tr><td>I, you, we, they</td><td><b>have</b></td><td><span class="say">I have two sisters.</span></td></tr>
<tr><td>he, she, it</td><td><b>has</b></td><td><span class="say">She has a new job.</span></td></tr></table>
<h2>Inkor va söroq (do / does bilan)</h2>
<p><span class="say">I don't have a car.</span> · <span class="say">He doesn't have time.</span> · <span class="say">Do you have any brothers?</span> · <span class="say">Does she have a cat?</span></p>
<h2>Have got (Britaniya inglizçasi)</h2>
<p>Ma'nosi bir xil, faqat ögzaki nutqda: <span class="say">I've got a headache.</span> <span class="say">Have you got a pen?</span> <span class="say">She hasn't got a car.</span></p>
<div class="rule">Have harakatni ham bildiradi: <b>have breakfast</b> (nonuşta qilmoq), <b>have a shower</b> (duş qabul qilmoq), <b>have a good time</b> (yaxşi vaqt ötkazmoq).</div>
<div class="warn"><span class="bad">She have a dog.</span> → <span class="good">She has a dog.</span> &nbsp; <span class="bad">Does he has...?</span> → <span class="good">Does he have...?</span> (does dan keyin fe'l asl holida)</div>`,
    ex: [["I have a meeting at ten.", "Soat önda uçraşuvim bor."], ["My grandmother has six grandchildren.", "Buvimning oltita nevarasi bor."], ["Do you have a minute?", "Bir daqiqangiz bormi?"], ["We don't have any bread.", "Bizda non yöq."], ["I've got a question.", "Menda bitta savol bor."]],
    q: [
        ["mc", "My brother ___ two sons.", "has|have|is"],
        ["mc", "___ you have a pen?", "Do|Does|Are"],
        ["mc", "She doesn't ___ a car.", "have|has|having"],
        ["fill", "They ___ a big garden.", "have"],
        ["fill", "___ your sister have children?", "Does"],
        ["fill", "I ___ got a cold. (qisqa şakl emas, töliq)", "have"],
        ["ord", "We have breakfast at seven.", "Biz soat yettida nonuşta qilamiz."],
        ["ord", "Does he have a passport?", "Uning pasporti bormi?"],
        ["lis", "I don't have any money.", "Menda pul yöq."]
    ]
},
{
    id: "a1-08", lv: "A1", t: "Present Simple: darak gap", uz: "Hozirgi oddiy zamon — odatlar va faktlar",
    s: `Present Simple <b>doimiy, takrorlanadigan</b> harakat va <b>umumiy haqiqatlarni</b> bildiradi. Eng muhim qoida: he / she / it bilan fe'lga <b>-s</b> qöşiladi.`,
    b: `<div class="rule"><span class="formula">I / you / we / they + fe'l</span> — <span class="say">I work in an office.</span><br><span class="formula">he / she / it + fe'l + s</span> — <span class="say">She works in a hospital.</span></div>
<h2>Qaçon işlatiladi?</h2>
<ul><li>Odatlar: <span class="say">I drink coffee every morning.</span></li>
<li>Doimiy holat: <span class="say">They live in Tashkent.</span></li>
<li>Umumiy haqiqat: <span class="say">Water boils at 100 degrees.</span></li>
<li>Jadval: <span class="say">The train leaves at 8:15.</span></li></ul>
<h2>-s qöşiş qoidalari</h2>
<table><tr><th>Fe'l oxiri</th><th>Qoida</th><th>Misol</th></tr>
<tr><td>Köpçilik fe'llar</td><td>+ s</td><td>work → works, read → reads</td></tr>
<tr><td>-s, -sh, -ch, -x, -o</td><td>+ es</td><td>watch → watches, go → goes, do → does</td></tr>
<tr><td>undoş + y</td><td>y → ies</td><td>study → studies, fly → flies</td></tr>
<tr><td>istisno</td><td></td><td>have → <b>has</b></td></tr></table>
<p>Vaqt sözlari: every day, every week, on Mondays, in the morning, at weekends.</p>
<div class="warn"><span class="bad">He work here.</span> → <span class="good">He works here.</span> Bu ingliz tilini örganuvçilarning eng köp qiladigan xatosi — har gal tekşiring!</div>`,
    ex: [["I get up at six thirty.", "Men olti yarimda turaman."], ["My wife teaches English.", "Xotinim ingliz tilidan dars beradi."], ["The shop opens at nine.", "Dökon soat toqqizda oçiladi."], ["He watches the news every evening.", "U har oqşom yangiliklarni köradi."], ["We often go to the mountains.", "Biz tez-tez toğga boramiz."]],
    q: [
        ["mc", "My son ___ football on Saturdays.", "plays|play|playing"],
        ["mc", "They ___ near the river.", "live|lives|living"],
        ["mc", "She ___ Spanish at university.", "studies|studys|study"],
        ["fill", "He ___ to work by bus. (go)", "goes"],
        ["fill", "The baby ___ a lot at night. (cry)", "cries"],
        ["fill", "I ___ my homework after dinner. (do)", "do"],
        ["fill", "My father ___ the dishes every evening. (wash)", "washes"],
        ["ord", "She drinks green tea every morning.", "U har tongda kök çoy içadi."],
        ["lis", "He works in a big company.", "U katta kompaniyada işlaydi."]
    ]
},
{
    id: "a1-09", lv: "A1", t: "Present Simple: inkor va söroq", uz: "do / does — yordamçi fe'llar",
    s: `Present Simple'da inkor va söroq uçun yordamçi fe'l kerak: <b>do</b> (I, you, we, they) va <b>does</b> (he, she, it). Does işlatilsa, asosiy fe'l <b>-s siz</b> qoladi.`,
    b: `<table><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>Inkor</td><td>I <b>don't</b> eat meat.</td><td>She <b>doesn't</b> eat meat.</td></tr>
<tr><td>Söroq</td><td><b>Do</b> you eat meat?</td><td><b>Does</b> she eat meat?</td></tr>
<tr><td>Javob</td><td>Yes, I do. / No, I don't.</td><td>Yes, she does. / No, she doesn't.</td></tr></table>
<div class="rule"><span class="formula">(Söroq sözi) + do/does + ega + fe'l?</span><br><span class="say">Where do you live?</span> · <span class="say">What time does the film start?</span> · <span class="say">How often do you exercise?</span></div>
<div class="warn"><span class="bad">She doesn't likes coffee.</span> → <span class="good">She doesn't like coffee.</span> <br><span class="bad">Does he works?</span> → <span class="good">Does he work?</span> — -s faqat bir joyda böladi: yo does'da, yo fe'lda.</div>
<div class="warn">To be bilan do işlatilmaydi: <span class="bad">Do you are tired?</span> → <span class="good">Are you tired?</span></div>`,
    ex: [["I don't understand.", "Tuşunmayapman."], ["Does this bus go to the centre?", "Bu avtobus markazga boradimi?"], ["My parents don't speak English.", "Ota-onam inglizça gapirmaydi."], ["What do you do?", "Nima iş qilasiz? (kasbingiz nima?)"], ["He doesn't work on Fridays.", "U juma kunlari işlamaydi."]],
    q: [
        ["mc", "___ your sister live in Tashkent?", "Does|Do|Is"],
        ["mc", "I ___ like horror films.", "don't|doesn't|not"],
        ["mc", "He doesn't ___ fast food.", "eat|eats|eating"],
        ["fill", "Where ___ you work?", "do"],
        ["fill", "My boss ___ drink coffee. (inkor)", "doesn't|does not"],
        ["fill", "Do they have a car? — No, they ___.", "don't|do not"],
        ["ord", "What time do you usually wake up?", "Odatda soat neçada uyğonasiz?"],
        ["ord", "She doesn't eat meat.", "U göşt yemaydi."],
        ["lis", "Do you speak English?", "Inglizça gapirasizmi?"],
        ["lis", "He doesn't like cold weather.", "U sovuq havoni yoqtirmaydi."]
    ]
},
{
    id: "a1-10", lv: "A1", t: "Always, usually, never...", uz: "Takroriylik ravişlari",
    s: `Harakat qança tez-tez bölişini <b>always, usually, often, sometimes, rarely, never</b> bilan aytamiz. Ularning gapdagi joyi muhim.`,
    b: `<table><tr><th>Raviş</th><th>Ma'nosi</th><th>Taxminan</th></tr>
<tr><td>always</td><td>doim</td><td>100%</td></tr><tr><td>usually</td><td>odatda</td><td>80%</td></tr>
<tr><td>often</td><td>tez-tez</td><td>60%</td></tr><tr><td>sometimes</td><td>ba'zan</td><td>40%</td></tr>
<tr><td>rarely / seldom</td><td>kamdan-kam</td><td>10%</td></tr><tr><td>never</td><td>heç qaçon</td><td>0%</td></tr></table>
<div class="rule"><b>Asosiy fe'ldan oldin:</b> <span class="say">I usually walk to work.</span><br><b>To be dan keyin:</b> <span class="say">She is always late.</span></div>
<p>Inkor gapda: <span class="say">I don't often eat out.</span> Söroqda: <span class="say">Do you often travel?</span></p>
<div class="warn">Never — özi inkor ma'nosida, yana not qöşilmaydi: <span class="bad">I don't never smoke.</span> → <span class="good">I never smoke.</span></div>
<h3>Boşqa iboralar</h3>
<p>every day, once a week (haftada bir), twice a month (oyiga ikki marta), three times a year — gap oxirida keladi: <span class="say">I go to the gym three times a week.</span></p>
<p>Savol: <span class="say">How often do you call your parents?</span></p>`,
    ex: [["I always have breakfast.", "Men doim nonuşta qilaman."], ["He is never at home on Sundays.", "U yakşanba kunlari heç qaçon uyda bölmaydi."], ["We sometimes order pizza.", "Biz ba'zan pitsa buyurtma qilamiz."], ["She rarely watches TV.", "U kamdan-kam televizor köradi."], ["I visit my grandparents once a month.", "Buvim va bobomni oyda bir marta yöqlayman."]],
    q: [
        ["mc", "Choose the correct sentence.", "She often goes to the cinema.|She goes often to the cinema.|Often she go to the cinema."],
        ["mc", "Choose the correct sentence.", "He is always busy.|He always is busy.|He always busy."],
        ["mc", "I ___ eat sugar. (0%)", "never|don't never|always"],
        ["fill", "How ___ do you go swimming?", "often"],
        ["fill", "I go to the dentist twice a ___. (yilda ikki marta)", "year"],
        ["ord", "I usually drink tea in the evening.", "Odatda keçqurun çoy içaman."],
        ["ord", "They are sometimes late for work.", "Ular ba'zan işga keçikadi."],
        ["lis", "We never work on Sundays.", "Biz yakşanba kunlari heç qaçon işlamaymiz."]
    ]
},
{
    id: "a1-11", lv: "A1", t: "In, on, under: joy predloglari", uz: "Narsa qayerda? — joy predloglari",
    s: `Özbek tilida joy qöşimça bilan bildiriladi (stol<b>da</b>, quti<b>ning içida</b>). Ingliz tilida esa otdan <b>oldin</b> predlog keladi.`,
    b: `<table><tr><th>Predlog</th><th>Ma'nosi</th><th>Misol</th></tr>
<tr><td><b>in</b></td><td>içida</td><td><span class="say">in the box, in the room, in Tashkent</span></td></tr>
<tr><td><b>on</b></td><td>ustida (sirtida)</td><td><span class="say">on the table, on the wall, on the second floor</span></td></tr>
<tr><td><b>under</b></td><td>tagida</td><td><span class="say">under the bed</span></td></tr>
<tr><td><b>next to / beside</b></td><td>yonida</td><td><span class="say">next to the bank</span></td></tr>
<tr><td><b>between</b></td><td>örtasida</td><td><span class="say">between the school and the park</span></td></tr>
<tr><td><b>behind</b></td><td>orqasida</td><td><span class="say">behind the door</span></td></tr>
<tr><td><b>in front of</b></td><td>oldida</td><td><span class="say">in front of the cinema</span></td></tr>
<tr><td><b>opposite</b></td><td>röparasida</td><td><span class="say">opposite the station</span></td></tr>
<tr><td><b>above / over</b></td><td>tepasida</td><td><span class="say">above the sofa</span></td></tr>
<tr><td><b>at</b></td><td>(aniq nuqtada)</td><td><span class="say">at home, at work, at the bus stop</span></td></tr></table>
<div class="rule"><b>at</b> — nuqta yoki faoliyat joyi (at school, at the door), <b>in</b> — yopiq makon içida (in the classroom), <b>on</b> — sirt (on the floor).</div>
<div class="warn"><span class="bad">I am in home.</span> → <span class="good">I am at home.</span> &nbsp; <span class="bad">on the picture</span> → <span class="good">in the picture</span> (rasm içida)</div>`,
    ex: [["Your keys are on the shelf.", "Kalitlaringiz tokçada."], ["The pharmacy is next to the supermarket.", "Dorixona supermarket yonida."], ["There is a car in front of our house.", "Uyimiz oldida maşina turibdi."], ["The cat is hiding under the sofa.", "Muşuk divan tagiga yaşiringan."], ["I'm at work now.", "Hozir işdaman."]],
    q: [
        ["mc", "The milk is ___ the fridge.", "in|on|at"],
        ["mc", "There's a clock ___ the wall.", "on|in|under"],
        ["mc", "She is ___ home today.", "at|in|on"],
        ["fill", "The bank is ___ the post office and the café. (örtasida)", "between"],
        ["fill", "My shoes are ___ the bed. (tagida)", "under"],
        ["fill", "The bus stop is ___ the hotel. (röparasida)", "opposite"],
        ["ord", "The children are in the garden.", "Bolalar boğda."],
        ["ord", "There is a park behind my school.", "Maktabim orqasida boğ bor."],
        ["lis", "The book is next to the lamp.", "Kitob çiroq yonida."]
    ]
},
{
    id: "a1-12", lv: "A1", t: "At, on, in: vaqt predloglari", uz: "Qaçon? — soat, kun, oy, yil",
    s: `Vaqt uçun uçta asosiy predlog bor. Qoidani «kiçikdan kattaga» eslang: <b>at</b> — aniq vaqt, <b>on</b> — kun, <b>in</b> — uzoqroq davr.`,
    b: `<table><tr><th>Predlog</th><th>Nima bilan</th><th>Misol</th></tr>
<tr><td><b>at</b></td><td>soat, aniq payt</td><td>at 7 o'clock, at noon, at night, at the weekend</td></tr>
<tr><td><b>on</b></td><td>kun va sana</td><td>on Monday, on 5 May, on my birthday, on Friday evening</td></tr>
<tr><td><b>in</b></td><td>oy, yil, fasl, kun qismi</td><td>in June, in 2026, in summer, in the morning</td></tr></table>
<div class="rule">Diqqat: <b>in</b> the morning / afternoon / evening, lekin <b>at</b> night. Kun bilan birga: <b>on</b> Sunday morning.</div>
<p>Predlogsiz: <b>this</b> week, <b>next</b> year, <b>last</b> Monday, <b>every</b> day, today, tomorrow, yesterday.</p>
<div class="warn"><span class="bad">I'll see you on next Monday.</span> → <span class="good">I'll see you next Monday.</span> &nbsp; <span class="bad">in Monday</span> → <span class="good">on Monday</span></div>
<h3>Vaqtni aytiş</h3>
<p><span class="say">It's half past three.</span> (3:30) · <span class="say">It's quarter to five.</span> (4:45) · <span class="say">It's ten past nine.</span> (9:10) · <span class="say">It's eight fifteen.</span> (8:15)</p>`,
    ex: [["The meeting starts at 10 a.m.", "Majlis ertalab soat önda boşlanadi."], ["I was born in 1995.", "Men 1995-yilda tuğilganman."], ["We don't work on Sundays.", "Yakşanba kunlari işlamaymiz."], ["It's very hot here in July.", "Bu yerda iyulda juda issiq."], ["I usually read at night.", "Odatda keçasi kitob öqiyman."]],
    q: [
        ["mc", "My birthday is ___ March.", "in|on|at"],
        ["mc", "The shop closes ___ 9 p.m.", "at|in|on"],
        ["mc", "See you ___ Friday!", "on|in|at"],
        ["fill", "I go jogging ___ the morning.", "in"],
        ["fill", "The film starts ___ midnight.", "at"],
        ["fill", "We met ___ 14 February.", "on"],
        ["mc", "I'm going to Samarkand ___ week.", "next|on next|in next"],
        ["ord", "I always drink coffee in the morning.", "Men doim ertalab qahva içaman."],
        ["lis", "The train leaves at half past six.", "Poyezd olti yarimda jönaydi."]
    ]
},
{
    id: "a1-13", lv: "A1", t: "Can / can't", uz: "Qila olaman — qobiliyat, ruxsat, iltimos",
    s: `<b>Can</b> — «...a olmoq» ma'nosidagi modal fe'l. U barça şaxslarda bir xil (-s qöşilmaydi) va undan keyin fe'l asl holida keladi.`,
    b: `<div class="rule"><span class="formula">Ega + can / can't + fe'l</span><br><span class="say">I can swim.</span> · <span class="say">She can't drive.</span> · <span class="say">Can you help me?</span></div>
<h2>Ma'nolari</h2>
<ul><li><b>Qobiliyat:</b> <span class="say">My son can read.</span></li>
<li><b>Imkoniyat:</b> <span class="say">You can buy tickets online.</span></li>
<li><b>Ruxsat:</b> <span class="say">Can I sit here?</span> — <span class="say">Yes, of course.</span></li>
<li><b>Iltimos:</b> <span class="say">Can you open the window, please?</span> (yanada xuşmuomala: <span class="say">Could you...?</span>)</li></ul>
<p>Javoblar: <span class="say">Yes, I can.</span> / <span class="say">No, I can't.</span></p>
<div class="warn"><span class="bad">He cans speak.</span> → <span class="good">He can speak.</span> &nbsp; <span class="bad">I can to swim.</span> → <span class="good">I can swim.</span> &nbsp; <span class="bad">Do you can...?</span> → <span class="good">Can you...?</span></div>
<div class="tip">Talaffuz: darak gapda can kuçsiz aytiladi /kən/, can't esa çözik va aniq /kɑːnt/ yoki /kænt/. Şuning uçun inkorni eşitib ajratiş oson.</div>`,
    ex: [["I can speak three languages.", "Men uç tilda gapira olaman."], ["Can you repeat that, please?", "Iltimos, takrorlay olasizmi?"], ["She can't come today.", "U bugun kela olmaydi."], ["Can I pay by card?", "Karta bilan tölasam böladimi?"], ["We can meet after work.", "Işdan keyin uçraşişimiz mumkin."]],
    q: [
        ["mc", "My daughter ___ play the piano.", "can|cans|can to"],
        ["mc", "___ I use your phone?", "Can|Do|Am"],
        ["mc", "Can you cook? — No, I ___.", "can't|don't|am not"],
        ["fill", "I ___ hear you. Please speak louder. (inkor)", "can't|cannot|can not"],
        ["fill", "___ you help me with this bag?", "Can|Could"],
        ["ord", "Can you speak more slowly?", "Sekinroq gapira olasizmi?"],
        ["ord", "I can't find my glasses.", "Közoynagimni topa olmayapman."],
        ["lis", "Can I have the bill, please?", "Hisobni olsam böladimi?"],
        ["lis", "She can swim very well.", "U juda yaxşi suza oladi."]
    ]
},
{
    id: "a1-14", lv: "A1", t: "Buyruq gaplar va let's", uz: "Qiling! Qilmang! Qilaylik!",
    s: `Buyruq, körsatma va maslahatlar fe'lning asl holi bilan boşlanadi — egasiz. Taklif uçun <b>Let's</b> işlatiladi.`,
    b: `<div class="rule"><b>Buyruq:</b> fe'l + ... — <span class="say">Open the door.</span> <span class="say">Sit down, please.</span><br><b>Taqiq:</b> Don't + fe'l — <span class="say">Don't worry.</span> <span class="say">Don't touch that!</span><br><b>Taklif:</b> Let's + fe'l — <span class="say">Let's go!</span> <span class="say">Let's not wait.</span></div>
<p>Xuşmuomala böliş uçun <b>please</b> qöşing: <span class="say">Please be quiet.</span> yoki <span class="say">Close the window, please.</span></p>
<p>Körsatmalar (retsept, yöl körsatiş) ham buyruq şaklida: <span class="say">Turn left at the traffic lights.</span> <span class="say">Add some salt.</span></p>`,
    ex: [["Wait here, please.", "Iltimos, şu yerda kutib turing."], ["Don't be late!", "Keçikmang!"], ["Let's have lunch together.", "Birga tuşlik qilaylik."], ["Take the second street on the right.", "Öngdagi ikkinçi köçaga buriling."], ["Don't forget your umbrella.", "Soyaboningizni unutmang."]],
    q: [
        ["mc", "___ worry, everything is fine.", "Don't|Not|No"],
        ["mc", "It's late. ___ go home.", "Let's|Let|Lets us"],
        ["fill", "___ careful! The floor is wet.", "Be"],
        ["fill", "Please ___ the door. It's cold. (yopmoq)", "close|shut"],
        ["mc", "Choose the polite request.", "Pass me the salt, please.|You pass salt.|Passing the salt."],
        ["ord", "Don't open the window.", "Derazani oçmang."],
        ["ord", "Let's meet at the station.", "Bekatda uçraşaylik."],
        ["lis", "Turn right at the bank.", "Bank oldida önga buriling."]
    ]
},
{
    id: "a1-15", lv: "A1", t: "Söroq sözlari: what, where, when...", uz: "Wh- savollar tuziş",
    s: `Maxsus savollar söroq sözi bilan boşlanadi, undan keyin oddiy savol tartibi keladi: <b>Söroq sözi + to be / do / can + ega...?</b>`,
    b: `<table><tr><th>Söz</th><th>Ma'nosi</th><th>Misol</th></tr>
<tr><td>what</td><td>nima</td><td><span class="say">What do you want?</span></td></tr>
<tr><td>where</td><td>qayerda / qayerga</td><td><span class="say">Where is the station?</span></td></tr>
<tr><td>when</td><td>qaçon</td><td><span class="say">When does the lesson start?</span></td></tr>
<tr><td>who</td><td>kim</td><td><span class="say">Who is that man?</span></td></tr>
<tr><td>why</td><td>nima uçun</td><td><span class="say">Why are you sad?</span></td></tr>
<tr><td>how</td><td>qanday</td><td><span class="say">How do you spell it?</span></td></tr>
<tr><td>which</td><td>qaysi (tanlov)</td><td><span class="say">Which bus goes to the airport?</span></td></tr>
<tr><td>whose</td><td>kimning</td><td><span class="say">Whose bag is this?</span></td></tr>
<tr><td>how much / many</td><td>qança / neçta</td><td><span class="say">How much is it?</span> <span class="say">How many tickets?</span></td></tr>
<tr><td>how old / long / far</td><td>neça yoşda / qança vaqt / qança uzoq</td><td><span class="say">How far is it?</span></td></tr></table>
<div class="rule"><span class="formula">Wh- + am/is/are + ega</span> — Where <b>are</b> you?<br><span class="formula">Wh- + do/does + ega + fe'l</span> — What <b>does</b> she do?</div>
<div class="warn"><span class="bad">Where you live?</span> → <span class="good">Where do you live?</span> &nbsp; <span class="bad">What means this word?</span> → <span class="good">What does this word mean?</span></div>
<p><b>Who</b> ega haqida söralsa, do kerak emas: <span class="say">Who lives here?</span> (Bu yerda kim yaşaydi?)</p>`,
    ex: [["What time is it?", "Soat neça?"], ["How do you say 'kitob' in English?", "«Kitob» inglizça qanday aytiladi?"], ["Why are you laughing?", "Nega kulyapsiz?"], ["Which colour do you prefer?", "Qaysi rangni afzal körasiz?"], ["How long does the trip take?", "Safar qança vaqt oladi?"]],
    q: [
        ["mc", "___ is your birthday? — In May.", "When|Where|Who"],
        ["mc", "___ is that woman? — She's my aunt.", "Who|What|Whose"],
        ["mc", "___ much does it cost?", "How|What|Which"],
        ["fill", "___ do you live? — In Chilanzar.", "Where"],
        ["fill", "What ___ your brother do? — He's a lawyer.", "does"],
        ["fill", "___ phone is this? — It's mine.", "Whose"],
        ["ord", "What does this word mean?", "Bu söz nimani anglatadi?"],
        ["ord", "How often do you go to the gym?", "Sport zaliga qança tez-tez borasiz?"],
        ["lis", "Where do you work?", "Qayerda işlaysiz?"],
        ["lis", "Why is she so happy?", "U nega bunça xursand?"]
    ]
}
);
