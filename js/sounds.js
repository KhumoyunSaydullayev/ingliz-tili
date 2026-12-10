/* Talaffuz: özbek tilida yöq yoki boşqaça aytiladigan tovuşlar */
window.SOUNDS = [
{ id: "th", t: "TH tovuşi", ipa: "/θ/ /ð/",
  b: `<p>Özbek tilida yöq tovuş. <b>Til uçini yuqori va pastki tişlar orasiga</b> qöying va havoni puflang. <b>/θ/</b> — jarangsiz (think), <b>/ð/</b> — jarangli, ovoz bilan (this).</p>
<div class="warn">TH ni /s/, /t/ yoki /z/ deb aytmang: <b>think</b> ≠ sink, <b>three</b> ≠ tree.</div>`,
  words: ["think", "three", "thank you", "birthday", "mouth", "this", "that", "mother", "weather", "together"],
  pairs: [["think", "sink"], ["three", "tree"], ["thin", "tin"], ["mouth", "mouse"], ["they", "day"]],
  sent: ["Thank you for the three things.", "This is my mother and that is my brother.", "I think it's Thursday."] },
{ id: "w-v", t: "W va V", ipa: "/w/ /v/",
  b: `<p><b>/w/</b> — lablar dumaloqlanib oldinga çiqadi, tişlar tegmaydi (özbekçadagi «u»ga yaqin). <b>/v/</b> — yuqori tişlar pastki labga tegadi.</p>
<div class="tip">Özbek tilida «v» ba'zan /w/ ga öxşab aytiladi, şuning uçun «west» va «vest» bir xil eşitiladi. Közguda labingizni kuzating.</div>`,
  words: ["water", "window", "work", "week", "very", "visit", "voice", "seven"],
  pairs: [["west", "vest"], ["wet", "vet"], ["wine", "vine"], ["while", "vile"]],
  sent: ["We watched a very good video.", "I visit my friends every week."] },
{ id: "ship-sheep", t: "Qisqa va çözik «i»", ipa: "/ɪ/ /iː/",
  b: `<p><b>/ɪ/</b> — qisqa, böşaşgan (ship, sit). <b>/iː/</b> — çözik, lablar biroz jilmaygandek tortiladi (sheep, seat). Bu farq sözning ma'nosini özgartiradi!</p>`,
  pairs: [["ship", "sheep"], ["sit", "seat"], ["live", "leave"], ["fill", "feel"], ["this", "these"], ["hit", "heat"]],
  sent: ["Please sit in this seat.", "I live here, but I leave tomorrow."] },
{ id: "bad-bed", t: "/æ/ va /e/", ipa: "/æ/ /e/",
  b: `<p><b>/æ/</b> — oğiz keng oçiladi, «a» va «e» orasidagi tovuş (cat, bad). <b>/e/</b> — oğiz kamroq oçiladi (bed, pen).</p>`,
  pairs: [["bad", "bed"], ["man", "men"], ["sad", "said"], ["pan", "pen"], ["had", "head"]],
  sent: ["The man had a bad cat.", "Ten men sat on the bed."] },
{ id: "cup", t: "/ʌ/ — cup, bus", ipa: "/ʌ/",
  b: `<p>Qisqa, oğiz örtaça oçiq tovuş — özbekçadagi «a»ga yaqin, lekin qisqaroq. U köpinça <b>u</b> yoki <b>o</b> harfi bilan yoziladi: cup, bus, love, mother, money.</p>
<div class="warn"><b>but</b> ni «but» (/u/) deb öqimang — /bʌt/. <b>come</b> — /kʌm/, «kom» emas.</div>`,
  words: ["cup", "bus", "but", "love", "money", "mother", "come", "son", "lunch"],
  pairs: [["cup", "cap"], ["hut", "hot"], ["luck", "lock"], ["cut", "cart"]],
  sent: ["My mother loves her son.", "Come for lunch on Sunday."] },
{ id: "schwa", t: "Şva — eng köp tovuş", ipa: "/ə/",
  b: `<p>Ingliz tilidagi eng köp uçraydigan tovuş — urğusiz böğindagi qisqa, noaniq «ə». U har qanday harf bilan yozilişi mumkin: <b>a</b>bout, teach<b>er</b>, doct<b>or</b>, <b>po</b>lice.</p>
<div class="tip">Kiçik sözlar gap içida kuçsiz aytiladi: «a cup <b>of</b> tea» → /ə kʌp əv tiː/, «I <b>can</b> swim» → /kən/. Sözma-söz aniq aytiş nutqni sun'iy qiladi.</div>`,
  words: ["about", "teacher", "doctor", "banana", "police", "today", "problem", "Saturday"],
  sent: ["A cup of tea, please.", "I can swim.", "What are you doing today?"] },
{ id: "ng", t: "NG tovuşi", ipa: "/ŋ/",
  b: `<p>Tilning orqa qismi tanglayga tegib, havo burundan çiqadi. Oxiridagi <b>g</b> alohida aytilmaydi: sing — /sɪŋ/, «sing-g» emas. Özbekçadagi «ming», «tong» sözlaridagi tovuşga öxşaydi.</p>`,
  words: ["sing", "song", "thing", "morning", "working", "long", "young", "English"],
  pairs: [["sin", "sing"], ["thin", "thing"], ["ban", "bang"], ["ran", "rang"]],
  sent: ["I'm singing a long song.", "Good morning! I'm working this morning."] },
{ id: "endings-s", t: "-s oxiri: /s/, /z/, /ɪz/", ipa: "-s",
  b: `<p>Köplik va uçinçi şaxs -s uç xil aytiladi:</p>
<ul><li><b>/s/</b> — jarangsiz tovuşdan keyin: books, cats, works</li><li><b>/z/</b> — jarangli tovuşdan keyin: dogs, plays, lives</li><li><b>/ɪz/</b> — s, z, sh, ch, x dan keyin (yangi böğin!): buses, watches, boxes</li></ul>`,
  words: ["books", "cats", "dogs", "plays", "buses", "watches", "houses", "pages"],
  sent: ["She watches films and plays games.", "The buses are full of boxes."] },
{ id: "silent", t: "Aytilmaydigan harflar", ipa: "ø",
  b: `<p>Ingliz tilida yozilgan harf har doim ham aytilmaydi. Eng köp uçraydiganlar:</p>
<ul><li><b>k</b>n: know, knife, knee</li><li><b>w</b>r: write, wrong</li><li><b>h</b>our, <b>h</b>onest — h aytilmaydi</li><li>com<b>b</b>, clim<b>b</b>, lam<b>b</b></li><li>i<b>s</b>land, lis<b>t</b>en, Wednesday (/ˈwenzdeɪ/)</li></ul>`,
  words: ["know", "knife", "write", "wrong", "hour", "honest", "listen", "island", "climb", "Wednesday"],
  sent: ["I know the answer is wrong.", "Listen! It's an hour on the island."] },
{ id: "stress", t: "Söz urğusi", ipa: "ˈ",
  b: `<p>Ingliz tilida urğu harakatçan: notöğri urğu sözni tanib bölmas qiladi. Ikki böğinli otlarda urğu köpinça <b>birinçi</b>, fe'llarda <b>ikkinçi</b> böğinda böladi:</p>
<p><b>RE</b>cord (ot — yozuv) · re<b>CORD</b> (fe'l — yozib olmoq) · <b>PRE</b>sent (sovğa) · pre<b>SENT</b> (taqdim etmoq)</p>
<p>Uzun sözlar: <b>pho</b>tograph · pho<b>to</b>grapher · photo<b>gra</b>phic. -tion, -ic bilan tugagan sözlarda urğu ulardan oldingi böğinda: infor<b>ma</b>tion, eco<b>no</b>mic.</p>`,
  words: ["important", "interesting", "comfortable", "vegetable", "hotel", "computer", "information", "photographer"],
  sent: ["This information is very important.", "Vegetables are important for your health."] },
{ id: "intonation", t: "Ohang (intonatsiya)", ipa: "↗ ↘",
  b: `<p><b>Ha/Yöq savollarida</b> ohang oxirida kötariladi ↗: <i>Are you ready?</i><br><b>Wh- savollarda va darak gaplarda</b> pasayadi ↘: <i>Where do you live?</i> · <i>I live in Tashkent.</i></p>
<div class="tip">Söroq gapni tekis ohangda aytsangiz, u savoldan köra buyruqqa öxşab eşitiladi. Gaplarni tinglab, ohangni takrorlang.</div>`,
  sent: ["Are you ready?", "Where do you live?", "Do you like coffee?", "What time is it?", "I live in Tashkent."] }
];
