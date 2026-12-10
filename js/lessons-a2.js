/* A2 — Elementar daraja */
window.LESSONS = window.LESSONS || [];
LESSONS.push(
{
    id: "a2-01", lv: "A2", t: "Present Continuous", uz: "Hozirgi davomli zamon — ayni paytda",
    s: `Hozir, gapirayotgan paytda davom etayotgan harakat: «...yapman». Tuzilişi: <b>am/is/are + fe'l-ing</b>.`,
    b: `<div class="rule"><span class="formula">Ega + am/is/are + fe'l-ing</span><br><span class="say">I am reading.</span> · <span class="say">She is talking on the phone.</span> · <span class="say">They are waiting for us.</span></div>
<table><tr><th></th><th>Misol</th></tr>
<tr><td>Inkor</td><td><span class="say">I'm not working today.</span> <span class="say">He isn't listening.</span></td></tr>
<tr><td>Söroq</td><td><span class="say">Are you coming?</span> <span class="say">What is she doing?</span></td></tr></table>
<h2>Qaçon işlatiladi?</h2>
<ul><li>Ayni paytda: <span class="say">Look! It's raining.</span></li>
<li>Vaqtinçalik holat (şu kunlarda): <span class="say">I'm learning English this year.</span></li>
<li>Rejalaştirilgan yaqin kelajak: <span class="say">We're flying to Istanbul on Friday.</span></li></ul>
<h2>-ing qöşiş</h2>
<table><tr><th>Qoida</th><th>Misol</th></tr>
<tr><td>Odatda + ing</td><td>read → reading, go → going</td></tr>
<tr><td>-e tuşib qoladi</td><td>write → writing, make → making</td></tr>
<tr><td>Qisqa: undoş-unli-undoş → undoş ikkilanadi</td><td>run → running, sit → sitting, swim → swimming</td></tr>
<tr><td>-ie → -ying</td><td>lie → lying, die → dying</td></tr></table>
<p>Vaqt sözlari: now, right now, at the moment, today, this week, Look! Listen!</p>
<div class="warn"><span class="bad">I reading now.</span> → <span class="good">I am reading now.</span> To be ni tuşirib qoldirmang.</div>`,
    ex: [["What are you doing?", "Nima qilyapsiz?"], ["I'm cooking dinner.", "Keçki ovqat tayyorlayapman."], ["The kids are playing outside.", "Bolalar taşqarida öynayapti."], ["She isn't sleeping, she's reading.", "U uxlamayapti, kitob öqiyapti."], ["We're staying at a hotel this week.", "Bu hafta mehmonxonada turibmiz."]],
    q: [
        ["mc", "Be quiet! The baby ___.", "is sleeping|sleeps|sleeping"],
        ["mc", "They ___ TV right now.", "are watching|is watching|watch"],
        ["mc", "write → ___", "writing|writeing|writting"],
        ["fill", "I ___ for the bus at the moment. (wait)", "am waiting|'m waiting"],
        ["fill", "What ___ you doing?", "are"],
        ["fill", "She ___ working today. She's at home. (inkor)", "isn't|is not"],
        ["fill", "Look! That man is ___ very fast. (run)", "running"],
        ["ord", "Why are you smiling?", "Nega jilmayyapsiz?"],
        ["ord", "We are having dinner now.", "Hozir keçki ovqat qilyapmiz."],
        ["lis", "It is raining again.", "Yana yomğir yoğyapti."]
    ]
},
{
    id: "a2-02", lv: "A2", t: "Simple yoki Continuous?", uz: "Odat va hozirgi harakat farqi",
    s: `<b>Present Simple</b> — doimiy, takrorlanadigan harakat. <b>Present Continuous</b> — hozir, vaqtinçalik harakat. Bir gapda ikkalasi ham kelişi mumkin.`,
    b: `<table><tr><th>Present Simple</th><th>Present Continuous</th></tr>
<tr><td>Odat: <span class="say">I usually drive to work.</span></td><td>Hozir: <span class="say">Today I'm taking the bus.</span></td></tr>
<tr><td>Doimiy: <span class="say">He lives in Tashkent.</span></td><td>Vaqtinçalik: <span class="say">He's living with his parents this month.</span></td></tr>
<tr><td>every day, usually, often, never</td><td>now, at the moment, today, this week</td></tr></table>
<h2>Holat fe'llari (state verbs)</h2>
<p>Ba'zi fe'llar harakat emas, holatni bildiradi va odatda <b>Continuous'da işlatilmaydi</b>:</p>
<p><b>know, understand, like, love, hate, want, need, believe, remember, seem, own, belong</b>.</p>
<div class="warn"><span class="bad">I am knowing the answer.</span> → <span class="good">I know the answer.</span> &nbsp; <span class="bad">She is wanting tea.</span> → <span class="good">She wants tea.</span></div>
<div class="tip">«Think» ikki ma'noda: fikr — <span class="say">I think it's a good idea.</span> (Simple); öylamoq jarayoni — <span class="say">I'm thinking about my holiday.</span> (Continuous).</div>`,
    ex: [["I work in a bank, but today I'm working from home.", "Men bankda işlayman, lekin bugun uydan işlayapman."], ["She doesn't usually wear a suit.", "U odatda kostyum kiymaydi."], ["Why are you wearing a suit today?", "Nega bugun kostyum kiyib oldingiz?"], ["Do you understand me?", "Meni tuşunyapsizmi?"], ["Water boils at 100 degrees.", "Suv 100 darajada qaynaydi."]],
    q: [
        ["mc", "I ___ coffee every morning.", "drink|am drinking|drinks"],
        ["mc", "Shh! I ___ to the radio.", "am listening|listen|listens"],
        ["mc", "I ___ what you mean.", "understand|am understanding|understanding"],
        ["mc", "She ___ in London, but this month she's working in Paris.", "lives|is living|live"],
        ["fill", "Where's Ali? — He ___ a shower. (have)", "is having|'s having"],
        ["fill", "I ___ chocolate. It's my favourite. (love)", "love"],
        ["fill", "How often ___ you visit your parents?", "do"],
        ["ord", "What are you thinking about?", "Nima haqida öylayapsiz?"],
        ["lis", "She usually walks, but today she is driving.", "U odatda piyoda yuradi, lekin bugun maşinada."]
    ]
},
{
    id: "a2-03", lv: "A2", t: "Some / any, much / many", uz: "Sanaladigan va sanalmaydigan otlar",
    s: `Ingliz tilida otlar ikki xil: <b>sanaladigan</b> (an apple, two apples) va <b>sanalmaydigan</b> (water, money, information). Miqdor sözlari şunga qarab tanlanadi.`,
    b: `<table><tr><th></th><th>Sanaladigan</th><th>Sanalmaydigan</th></tr>
<tr><td>Misollar</td><td>apple, book, chair, friend</td><td>water, bread, rice, money, advice, information, furniture</td></tr>
<tr><td>Köp</td><td><b>many</b> books</td><td><b>much</b> money</td></tr>
<tr><td>Oz</td><td><b>a few</b> friends</td><td><b>a little</b> sugar</td></tr>
<tr><td>Ikkalasi uçun</td><td colspan="2"><b>a lot of / lots of</b> — a lot of books, a lot of water</td></tr></table>
<div class="rule"><b>some</b> — darak gapda: <span class="say">I need some eggs.</span><br><b>any</b> — inkor va söroqda: <span class="say">We don't have any milk.</span> <span class="say">Is there any coffee?</span><br>Taklif va iltimosda some: <span class="say">Would you like some tea?</span></div>
<p>Savollar: <span class="say">How many apples?</span> (sanaladigan) · <span class="say">How much water?</span> (sanalmaydigan)</p>
<div class="warn">Özbek tilida «ma'lumotlar», «maslahatlar» deymiz, lekin ingliz tilida bu sözlar sanalmaydi: <span class="bad">informations, advices, furnitures</span> → <span class="good">information, some advice, a piece of furniture</span>.</div>
<div class="tip">Darak gapda much ögzaki nutqda kam işlatiladi: <span class="say">I have a lot of work.</span> deyiş tabiiyroq.</div>`,
    ex: [["There isn't much time.", "Vaqt köp emas."], ["How many students are in your class?", "Sinfingizda neçta öquvçi bor?"], ["Can I have some water, please?", "Iltimos, ozroq suv bersangiz."], ["I have a few questions.", "Menda bir neçta savol bor."], ["She gave me some good advice.", "U menga yaxşi maslahat berdi."]],
    q: [
        ["mc", "How ___ sugar do you take?", "much|many|a few"],
        ["mc", "There aren't ___ chairs in the room.", "any|some|much"],
        ["mc", "I need ___ information about the course.", "some|an|many"],
        ["fill", "How ___ brothers do you have?", "many"],
        ["fill", "Could I have ___ bread, please?", "some"],
        ["mc", "I have ___ friends in London. (bir neçta)", "a few|a little|much"],
        ["fill", "There is a ___ milk left. Just enough for one coffee.", "little"],
        ["ord", "We don't have any eggs.", "Bizda tuxum yöq."],
        ["lis", "How much does this cost?", "Bu qança turadi?"]
    ]
},
{
    id: "a2-04", lv: "A2", t: "Was / were", uz: "To be ning ötgan zamoni",
    s: `Ötgan zamonda to be ikki şaklda: <b>was</b> (I, he, she, it) va <b>were</b> (you, we, they).`,
    b: `<table><tr><th>Ega</th><th>Darak</th><th>Inkor</th><th>Söroq</th></tr>
<tr><td>I / he / she / it</td><td>was</td><td>wasn't</td><td>Was he...?</td></tr>
<tr><td>you / we / they</td><td>were</td><td>weren't</td><td>Were you...?</td></tr></table>
<p><span class="say">I was at home yesterday.</span> · <span class="say">The film wasn't very good.</span> · <span class="say">Were you at the party?</span> — <span class="say">Yes, I was.</span></p>
<p>Ötgan zamon sözlari: yesterday, last night, last week, two days ago, in 2020, when I was a child.</p>
<div class="rule"><b>There was / there were</b>: <span class="say">There was a problem with my ticket.</span> <span class="say">There were many people at the concert.</span></div>
<div class="tip">«Tuğilmoq» ingliz tilida majhul şaklda: <span class="say">I was born in Namangan.</span></div>
<div class="warn"><span class="bad">I was born at 1990.</span> → <span class="good">I was born in 1990.</span></div>`,
    ex: [["Where were you last night?", "Keça keçqurun qayerda edingiz?"], ["I was very tired after work.", "Işdan keyin juda çarçagan edim."], ["The weather was terrible.", "Havo juda yomon edi."], ["We weren't at home.", "Biz uyda emas edik."], ["There were three people in the room.", "Xonada uç kişi bor edi."]],
    q: [
        ["mc", "I ___ ill last week.", "was|were|am"],
        ["mc", "___ they happy with the hotel?", "Were|Was|Did"],
        ["mc", "There ___ a lot of cars on the road.", "were|was|be"],
        ["fill", "My grandfather ___ a teacher.", "was"],
        ["fill", "We ___ at the cinema yesterday. (inkor)", "weren't|were not"],
        ["fill", "Was the exam difficult? — No, it ___.", "wasn't|was not"],
        ["ord", "Where were you born?", "Qayerda tuğilgansiz?"],
        ["ord", "The shops were closed on Sunday.", "Yakşanba kuni dökonlar yopiq edi."],
        ["lis", "It was a wonderful day.", "Ajoyib kun edi."]
    ]
},
{
    id: "a2-05", lv: "A2", t: "Past Simple: töğri fe'llar", uz: "Oddiy ötgan zamon — -ed qöşimçasi",
    s: `Ötgan va tugagan harakat uçun Past Simple işlatiladi. Töğri fe'llarga <b>-ed</b> qöşiladi va u <b>barça şaxslarda bir xil</b>.`,
    b: `<div class="rule"><span class="formula">Ega + fe'l-ed</span><br><span class="say">I worked late yesterday.</span> · <span class="say">She called me last night.</span> · <span class="say">We visited Khiva in 2023.</span></div>
<h2>Imlo qoidalari</h2>
<table><tr><th>Qoida</th><th>Misol</th></tr>
<tr><td>+ ed</td><td>work → worked, watch → watched</td></tr>
<tr><td>-e bilan tugasa: + d</td><td>live → lived, like → liked</td></tr>
<tr><td>undoş + y → ied</td><td>study → studied, try → tried</td></tr>
<tr><td>unli + y → yed</td><td>play → played, stay → stayed</td></tr>
<tr><td>qisqa fe'l: undoş ikkilanadi</td><td>stop → stopped, plan → planned</td></tr></table>
<h2>-ed ning uç xil talaffuzi</h2>
<table><tr><th>Tovuş</th><th>Qaçon</th><th>Misol</th></tr>
<tr><td>/t/</td><td>p, k, s, sh, ch, f dan keyin</td><td><span class="say">worked, stopped, washed</span></td></tr>
<tr><td>/d/</td><td>jarangli tovuşlardan keyin</td><td><span class="say">played, lived, called</span></td></tr>
<tr><td>/ɪd/</td><td>t yoki d dan keyin</td><td><span class="say">wanted, needed, visited</span></td></tr></table>
<div class="warn">«worked» ni /workɛd/ deb aytmang — faqat /wɜːkt/. Qöşimça böğin faqat t/d dan keyin qöşiladi.</div>`,
    ex: [["I watched a great film last night.", "Keça keçasi ajoyib film kördim."], ["She studied medicine in Tashkent.", "U Toşkentda tibbiyotni örgangan."], ["We stayed at home all weekend.", "Dam oliş kunlari uyda qoldik."], ["The bus stopped suddenly.", "Avtobus birdan töxtadi."], ["They moved to a new flat.", "Ular yangi kvartiraga köçişdi."]],
    q: [
        ["mc", "study → ___", "studied|studyed|studed"],
        ["mc", "stop → ___", "stopped|stoped|stopt"],
        ["mc", "Qaysi fe'lda -ed /ɪd/ deb aytiladi?", "wanted|played|watched"],
        ["fill", "I ___ my grandmother yesterday. (visit)", "visited"],
        ["fill", "They ___ football after school. (play)", "played"],
        ["fill", "She ___ in Germany for two years. (live)", "lived"],
        ["ord", "We walked to the park yesterday.", "Keça boğgaça piyoda bordik."],
        ["lis", "I called you last night.", "Keça keçqurun sizga qöngiroq qildim."],
        ["lis", "She worked very hard.", "U juda qattiq işladi."]
    ]
},
{
    id: "a2-06", lv: "A2", t: "Past Simple: notöğri fe'llar, inkor va söroq", uz: "went, saw, did — va didn't",
    s: `Eng köp işlatiladigan fe'llar notöğri: ularning ötgan şaklini yodlaş kerak. Inkor va söroq esa hamma fe'llar uçun bir xil: <b>did / didn't + fe'lning asl holi</b>.`,
    b: `<h2>Eng kerakli notöğri fe'llar</h2>
<table><tr><th>Asl</th><th>Ötgan</th><th>Asl</th><th>Ötgan</th></tr>
<tr><td>go</td><td>went</td><td>see</td><td>saw</td></tr>
<tr><td>have</td><td>had</td><td>do</td><td>did</td></tr>
<tr><td>make</td><td>made</td><td>get</td><td>got</td></tr>
<tr><td>come</td><td>came</td><td>take</td><td>took</td></tr>
<tr><td>buy</td><td>bought</td><td>think</td><td>thought</td></tr>
<tr><td>eat</td><td>ate</td><td>drink</td><td>drank</td></tr>
<tr><td>write</td><td>wrote</td><td>read</td><td>read /red/</td></tr>
<tr><td>say</td><td>said</td><td>tell</td><td>told</td></tr>
<tr><td>give</td><td>gave</td><td>find</td><td>found</td></tr>
<tr><td>leave</td><td>left</td><td>meet</td><td>met</td></tr>
<tr><td>know</td><td>knew</td><td>speak</td><td>spoke</td></tr>
<tr><td>sleep</td><td>slept</td><td>feel</td><td>felt</td></tr>
<tr><td>pay</td><td>paid</td><td>lose</td><td>lost</td></tr></table>
<h2>Inkor va söroq</h2>
<div class="rule"><span class="formula">Ega + didn't + fe'l</span> — <span class="say">I didn't go to work.</span><br><span class="formula">(Wh-) + did + ega + fe'l?</span> — <span class="say">Did you see the match?</span> <span class="say">Where did you buy it?</span></div>
<div class="warn">Did dan keyin fe'l asl holida: <span class="bad">Did you went?</span> → <span class="good">Did you go?</span> &nbsp; <span class="bad">I didn't saw.</span> → <span class="good">I didn't see.</span></div>`,
    ex: [["I went to Bukhara last summer.", "Ötgan yozda Buxoroga bordim."], ["Did you have a good weekend?", "Dam oliş kunlari yaxşi ötdimi?"], ["We didn't buy anything.", "Heç narsa sotib olmadik."], ["What did she say?", "U nima dedi?"], ["I met my wife at university.", "Xotinim bilan universitetda tanişganman."]],
    q: [
        ["mc", "Yesterday I ___ a very interesting book.", "read|readed|reads"],
        ["mc", "___ you see Aziz at the party?", "Did|Do|Were"],
        ["mc", "She didn't ___ to the meeting.", "come|came|comes"],
        ["fill", "We ___ to the cinema last night. (go)", "went"],
        ["fill", "I ___ a new phone last week. (buy)", "bought"],
        ["fill", "Where ___ you have lunch yesterday?", "did"],
        ["fill", "He ___ me the truth. (tell)", "told"],
        ["ord", "What did you do last weekend?", "Ötgan dam oliş kunlari nima qildingiz?"],
        ["ord", "I didn't sleep well last night.", "Keça yaxşi uxlamadim."],
        ["lis", "We took a taxi to the airport.", "Aeroportgaça taksida bordik."]
    ]
},
{
    id: "a2-07", lv: "A2", t: "Be going to", uz: "Reja va aniq kutilgan kelajak",
    s: `Oldindan qaror qilingan reja yoki hozirgi belgilarga qarab aniq böladigan voqea uçun <b>am/is/are going to + fe'l</b> işlatiladi.`,
    b: `<div class="rule"><span class="formula">Ega + am/is/are + going to + fe'l</span><br><span class="say">I'm going to learn English this year.</span> · <span class="say">They're going to buy a house.</span></div>
<h2>Ikki ma'no</h2>
<ul><li><b>Reja, niyat:</b> <span class="say">We're going to visit my uncle on Sunday.</span></li>
<li><b>Dalilga asoslangan başorat:</b> <span class="say">Look at those clouds. It's going to rain.</span></li></ul>
<p>Inkor: <span class="say">I'm not going to tell anyone.</span> Söroq: <span class="say">What are you going to do after work?</span></p>
<div class="tip">Ögzaki nutqda «going to» köpinça <b>gonna</b> deb eşitiladi: «I'm gonna call her». Yozuvda töliq yozing.</div>
<div class="warn"><span class="bad">I going to study.</span> → <span class="good">I'm going to study.</span> To be kerak!</div>`,
    ex: [["I'm going to start a new job next month.", "Kelasi oy yangi işni boşlamoqçiman."], ["Is she going to come with us?", "U biz bilan kelmoqçimi?"], ["Be careful! You're going to fall!", "Ehtiyot böling! Yiqilib tuşasiz!"], ["We aren't going to stay long.", "Uzoq qolmoqçi emasmiz."], ["What are you going to cook?", "Nima pişirmoqçisiz?"]],
    q: [
        ["mc", "We ___ going to travel to Turkey in June.", "are|is|will"],
        ["mc", "The sky is very dark. It ___ rain.", "is going to|goes to|going"],
        ["fill", "I'm ___ to call my mother tonight.", "going"],
        ["fill", "What ___ you going to wear to the wedding?", "are"],
        ["fill", "He ___ going to sell his car. He loves it. (inkor)", "isn't|is not"],
        ["ord", "Are you going to watch the match?", "Örinni tomoşa qilmoqçimisiz?"],
        ["ord", "She is going to have a baby.", "U farzand kutyapti."],
        ["lis", "I am going to learn to drive.", "Maşina haydaşni örganmoqçiman."]
    ]
},
{
    id: "a2-08", lv: "A2", t: "Will: kelasi zamon", uz: "Başorat, söz beriş va darhol qaror",
    s: `<b>Will + fe'l</b> — gapirayotgan paytda qabul qilingan qaror, söz beriş, taklif va fikrga asoslangan başorat uçun.`,
    b: `<div class="rule"><span class="formula">Ega + will ('ll) + fe'l</span> · inkor: <b>won't</b> (= will not)<br><span class="say">I'll help you.</span> · <span class="say">It won't take long.</span> · <span class="say">Will you be at home tonight?</span></div>
<h2>Qaçon will, qaçon going to?</h2>
<table><tr><th>Will</th><th>Going to</th></tr>
<tr><td>Hozir qaror qildim: <span class="say">The phone's ringing. I'll answer it.</span></td><td>Avval rejalaştirganman: <span class="say">I'm going to call the bank today.</span></td></tr>
<tr><td>Fikr bildiriş: <span class="say">I think she'll pass the exam.</span></td><td>Aniq dalil: <span class="say">She's studied so much — she's going to pass.</span></td></tr>
<tr><td>Söz beriş: <span class="say">I'll never forget this.</span></td><td>Niyat: <span class="say">I'm going to save money.</span></td></tr></table>
<p>Taklif va iltimos: <span class="say">Shall I open the window?</span> · <span class="say">Will you marry me?</span></p>
<p>Will bilan köp işlatiladigan sözlar: I think, probably, maybe, I'm sure, I hope.</p>
<div class="warn"><span class="bad">I will to go.</span> → <span class="good">I will go.</span> &nbsp; <span class="bad">She wills come.</span> → <span class="good">She will come.</span></div>`,
    ex: [["Don't worry, I'll call you later.", "Xavotir olmang, keyinroq qöngiroq qilaman."], ["I think it will be sunny tomorrow.", "Menimça ertaga havo oçiq böladi."], ["I'm hungry. — I'll make you a sandwich.", "Qornim oç. — Senga buterbrod qilib beraman."], ["The shop won't be open on Sunday.", "Yakşanba kuni dökon oçiq bölmaydi."], ["Will you help me with this?", "Bunga yordam berasizmi?"]],
    q: [
        ["mc", "It's cold in here. — OK, I ___ close the window.", "'ll|am going to|close"],
        ["mc", "I promise I ___ be late again.", "won't|don't|willn't"],
        ["mc", "I think Barcelona ___ win the match.", "will|wills|is"],
        ["fill", "Maybe I ___ see you at the conference.", "will|'ll"],
        ["fill", "___ you come to my birthday party?", "Will"],
        ["fill", "Don't tell him. He ___ understand. (inkor)", "won't|will not"],
        ["ord", "I will send you the details tomorrow.", "Tafsilotlarni ertaga yuboraman."],
        ["ord", "Shall I carry your bag?", "Sumkangizni kötarib beraymi?"],
        ["lis", "I think it will snow tonight.", "Menimça bugun keçasi qor yoğadi."]
    ]
},
{
    id: "a2-09", lv: "A2", t: "Sifatlarni taqqoslaş: -er, more", uz: "Comparatives — ...roq",
    s: `Ikki narsani solişturiş uçun sifatning qiyosiy darajasi va <b>than</b> («...dan») işlatiladi: <span class="say">My brother is taller than me.</span>`,
    b: `<table><tr><th>Sifat turi</th><th>Qoida</th><th>Misol</th></tr>
<tr><td>Bir böğinli</td><td>+ er</td><td>cheap → cheaper, old → older</td></tr>
<tr><td>-e bilan</td><td>+ r</td><td>nice → nicer, large → larger</td></tr>
<tr><td>Qisqa: undoş-unli-undoş</td><td>undoş ikkilanadi</td><td>big → bigger, hot → hotter</td></tr>
<tr><td>-y bilan tugagan</td><td>y → ier</td><td>easy → easier, happy → happier</td></tr>
<tr><td>Ikki va undan köp böğinli</td><td>more + sifat</td><td>expensive → more expensive, interesting → more interesting</td></tr></table>
<h2>Notöğri şakllar</h2>
<p><b>good → better</b> · <b>bad → worse</b> · <b>far → further / farther</b> · <b>much / many → more</b> · <b>little → less</b></p>
<div class="rule"><b>as ... as</b> — «...dek»: <span class="say">She is as tall as her mother.</span><br><b>not as ... as</b> — «...çalik emas»: <span class="say">The bus isn't as fast as the metro.</span></div>
<p>Kuçaytiriş: <b>much / a lot / a bit</b> + qiyosiy: <span class="say">This one is much cheaper.</span> <span class="say">I feel a bit better.</span></p>
<div class="warn"><span class="bad">more cheaper</span> → <span class="good">cheaper</span> &nbsp; <span class="bad">more good</span> → <span class="good">better</span> &nbsp; <span class="bad">taller that me</span> → <span class="good">taller than me</span></div>`,
    ex: [["Tashkent is bigger than Samarkand.", "Toşkent Samarqanddan kattaroq."], ["This phone is more expensive than that one.", "Bu telefon anavinisidan qimmatroq."], ["Today is hotter than yesterday.", "Bugun keçagidan issiqroq."], ["I feel much better now.", "Hozir özimni ança yaxşi his qilyapman."], ["English isn't as difficult as I thought.", "Ingliz tili men öylagançalik qiyin emas."]],
    q: [
        ["mc", "The metro is ___ than the bus.", "faster|more fast|fastest"],
        ["mc", "This exercise is ___ than the first one.", "easier|more easy|easyer"],
        ["mc", "My cold is ___ today. I need a doctor.", "worse|badder|more bad"],
        ["fill", "A car is more ___ than a bike. (expensive)", "expensive"],
        ["fill", "Your English is ___ than mine. (good)", "better"],
        ["fill", "My sister is older ___ me.", "than"],
        ["fill", "Summer in Termez is ___ than in Tashkent. (hot)", "hotter"],
        ["ord", "This hotel is much nicer than the last one.", "Bu mehmonxona oldingisidan ança yaxşi."],
        ["lis", "He is not as tall as his father.", "U otasiçalik baland böyli emas."]
    ]
},
{
    id: "a2-10", lv: "A2", t: "Orttirma daraja: the -est, the most", uz: "Superlatives — eng ...",
    s: `Uç va undan ortiq narsa içida «eng» ekanini bildiriş uçun: <b>the + -est</b> yoki <b>the most + sifat</b>.`,
    b: `<table><tr><th>Sifat</th><th>Qiyosiy</th><th>Orttirma</th></tr>
<tr><td>tall</td><td>taller</td><td><b>the tallest</b></td></tr>
<tr><td>big</td><td>bigger</td><td><b>the biggest</b></td></tr>
<tr><td>happy</td><td>happier</td><td><b>the happiest</b></td></tr>
<tr><td>beautiful</td><td>more beautiful</td><td><b>the most beautiful</b></td></tr>
<tr><td>good</td><td>better</td><td><b>the best</b></td></tr>
<tr><td>bad</td><td>worse</td><td><b>the worst</b></td></tr>
<tr><td>far</td><td>further</td><td><b>the furthest</b></td></tr></table>
<div class="rule">Odatda <b>in</b> + joy/guruh: <span class="say">the tallest building in the world</span>, <span class="say">the best student in the class</span><br>Present perfect bilan: <span class="say">It's the best film I've ever seen.</span></div>
<p><b>the least</b> — «eng kam»: <span class="say">This is the least expensive option.</span></p>
<div class="warn"><span class="bad">He is best player.</span> → <span class="good">He is the best player.</span> &nbsp; <span class="bad">the most biggest</span> → <span class="good">the biggest</span></div>`,
    ex: [["Mount Everest is the highest mountain in the world.", "Everest — dunyodagi eng baland toğ."], ["She's the most talented person I know.", "U men biladigan eng iste'dodli odam."], ["This is the worst day of my life!", "Bu hayotimdagi eng yomon kun!"], ["What's the cheapest way to get there?", "U yerga borişning eng arzon yöli qaysi?"], ["July is the hottest month of the year.", "Iyul — yilning eng issiq oyi."]],
    q: [
        ["mc", "It's the ___ city in Uzbekistan.", "biggest|bigger|most big"],
        ["mc", "This is the ___ book I have ever read.", "most interesting|interestingest|more interesting"],
        ["mc", "He's the ___ cook in our family.", "best|goodest|better"],
        ["fill", "Who is the ___ person in your family? (old)", "oldest|eldest"],
        ["fill", "That was the ___ film of the year. (bad)", "worst"],
        ["fill", "This is the ___ expensive hotel in the city. (eng qimmat)", "most"],
        ["ord", "It was the happiest day of my life.", "Bu hayotimdagi eng baxtli kun edi."],
        ["lis", "This is the most beautiful place in the country.", "Bu mamlakatdagi eng çiroyli joy."]
    ]
},
{
    id: "a2-11", lv: "A2", t: "Me, him... va mine, yours...", uz: "Obyekt va mustaqil egalik olmoşlari",
    s: `Olmoş gapdagi vazifasiga qarab özgaradi: ega — <b>I</b>, töldiruvçi — <b>me</b>, mustaqil egalik — <b>mine</b>.`,
    b: `<table><tr><th>Ega</th><th>Obyekt</th><th>Egalik sifati</th><th>Mustaqil egalik</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>
<div class="rule"><b>Obyekt olmoşi</b> fe'ldan yoki predlogdan keyin: <span class="say">Call me.</span> <span class="say">I love them.</span> <span class="say">This is for you.</span> <span class="say">Come with us.</span><br><b>Mustaqil egalik</b> otsiz işlatiladi: <span class="say">This bag is mine.</span> <span class="say">Is this pen yours?</span></div>
<div class="warn"><span class="bad">She called I.</span> → <span class="good">She called me.</span> &nbsp; <span class="bad">This is mine book.</span> → <span class="good">This is my book. / This book is mine.</span></div>
<div class="tip">Ögzaki javoblarda: <span class="say">Who wants tea? — Me!</span> · <span class="say">I'm hungry. — Me too.</span></div>`,
    ex: [["Can you help me?", "Menga yordam bera olasizmi?"], ["I don't know him.", "Men uni tanimayman."], ["That car isn't ours.", "Anavi maşina bizniki emas."], ["Tell them the news.", "Ularga yangilikni ayting."], ["Is this coat yours or hers?", "Bu palto siznikimi yoki unikimi?"]],
    q: [
        ["mc", "Please give ___ the book.", "me|I|my"],
        ["mc", "This umbrella isn't ___. Mine is black.", "mine|my|me"],
        ["mc", "We visited our grandparents and had dinner with ___.", "them|they|their"],
        ["fill", "Where is Kamola? I need to talk to ___.", "her"],
        ["fill", "Is this your seat? — No, it's ___ (uniki — erkak).", "his"],
        ["fill", "Come and sit with ___ (biz).", "us"],
        ["ord", "Their house is bigger than ours.", "Ularning uyi biznikidan kattaroq."],
        ["lis", "Can you call him tomorrow?", "Unga ertaga qöngiroq qila olasizmi?"]
    ]
},
{
    id: "a2-12", lv: "A2", t: "Must, have to, should", uz: "Majburiyat va maslahat",
    s: `<b>Must</b> va <b>have to</b> — majburiyat («kerak», «şart»), <b>should</b> — maslahat («...ganingiz ma'qul»). Inkorda ma'nolari keskin farq qiladi!`,
    b: `<table><tr><th>Fe'l</th><th>Ma'nosi</th><th>Misol</th></tr>
<tr><td><b>must</b></td><td>şart (gapiruvçining fikri, qoida)</td><td><span class="say">I must call my mum.</span> <span class="say">You must wear a seatbelt.</span></td></tr>
<tr><td><b>have to / has to</b></td><td>kerak (taşqi majburiyat)</td><td><span class="say">I have to work on Saturday.</span> <span class="say">She has to wear a uniform.</span></td></tr>
<tr><td><b>should</b></td><td>maslahat, töğri iş</td><td><span class="say">You should see a doctor.</span> <span class="say">You shouldn't eat so much sugar.</span></td></tr></table>
<div class="rule"><b>mustn't</b> = mumkin emas (taqiq): <span class="say">You mustn't smoke here.</span><br><b>don't have to</b> = şart emas (ixtiyoriy): <span class="say">You don't have to come. It's optional.</span></div>
<p>Ötgan zamonda must yöq — <b>had to</b> işlatiladi: <span class="say">I had to wait for an hour.</span></p>
<p>Söroq: <span class="say">Do I have to pay now?</span> · <span class="say">What should I do?</span></p>
<div class="warn"><span class="bad">You must to go.</span> → <span class="good">You must go.</span> &nbsp; <span class="bad">She have to work.</span> → <span class="good">She has to work.</span></div>`,
    ex: [["You should drink more water.", "Köproq suv içganingiz ma'qul."], ["We have to leave at six.", "Soat oltida çiqib ketişimiz kerak."], ["Passengers must show their tickets.", "Yöloviçilar çiptalarini körsatişi şart."], ["You don't have to bring anything.", "Heç narsa olib kelişingiz şart emas."], ["I had to work late yesterday.", "Keça keç qolib işlaşimga töğri keldi."]],
    q: [
        ["mc", "You look tired. You ___ go to bed early.", "should|must to|have"],
        ["mc", "You ___ park here. It's for ambulances only.", "mustn't|don't have to|shouldn't to"],
        ["mc", "Tomorrow is Sunday, so I ___ get up early.", "don't have to|mustn't|haven't"],
        ["fill", "My brother ___ to wear a suit at work.", "has"],
        ["fill", "Yesterday I ___ to take a taxi because I was late.", "had"],
        ["fill", "What ___ I wear to the interview? (maslahat söraş)", "should"],
        ["ord", "You should practise every day.", "Har kuni maşq qilganingiz ma'qul."],
        ["ord", "Do we have to book a table?", "Stol band qilişimiz kerakmi?"],
        ["lis", "You must not use your phone here.", "Bu yerda telefondan foydalaniş mumkin emas."]
    ]
}
);
