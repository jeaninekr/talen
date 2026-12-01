// Eén kanji per dag, eerst JLPT N5, daarna N4.
// Formaat: kanji | betekenis | on-lezing (katakana) | kun-lezing (hiragana) | voorbeeldwoord | lezing | vertaling
// Haakjes in de kun-lezing geven de okurigana aan: た(べる) = 食べる.
const RUW = `
一|één|イチ、イツ|ひと、ひと(つ)|一つ|ひとつ|één (ding)
二|twee|ニ|ふた、ふた(つ)|二人|ふたり|twee personen
三|drie|サン|み、みっ(つ)|三月|さんがつ|maart
十|tien|ジュウ、ジッ|とお、と|十日|とおか|de tiende (van de maand)
口|mond|コウ、ク|くち|入口|いりぐち|ingang
日|dag, zon|ニチ、ジツ|ひ、か|日曜日|にちようび|zondag
月|maan, maand|ゲツ、ガツ|つき|月曜日|げつようび|maandag
木|boom, hout|モク、ボク|き|木曜日|もくようび|donderdag
山|berg|サン|やま|富士山|ふじさん|de berg Fuji
川|rivier|セン|かわ|川口|かわぐち|riviermonding
田|rijstveld|デン|た|田中|たなか|Tanaka (achternaam)
人|mens, persoon|ジン、ニン|ひと|日本人|にほんじん|Japanner
子|kind|シ、ス|こ|子ども|こども|kind
女|vrouw|ジョ、ニョ|おんな、め|女の人|おんなのひと|vrouw
男|man|ダン、ナン|おとこ|男の子|おとこのこ|jongen
上|boven, op|ジョウ|うえ、あ(がる)、のぼ(る)|上手|じょうず|goed in iets
下|onder|カ、ゲ|した、さ(がる)、くだ(さい)|地下鉄|ちかてつ|metro
中|midden, binnen|チュウ|なか|中国|ちゅうごく|China
大|groot|ダイ、タイ|おお(きい)|大学|だいがく|universiteit
小|klein|ショウ|ちい(さい)、こ|小学校|しょうがっこう|basisschool
四|vier|シ|よ、よっ(つ)、よん|四月|しがつ|april
五|vijf|ゴ|いつ、いつ(つ)|五月|ごがつ|mei
六|zes|ロク|む、むっ(つ)|六時|ろくじ|zes uur
七|zeven|シチ|なな、なな(つ)|七月|しちがつ|juli
八|acht|ハチ|や、やっ(つ)|八百屋|やおや|groenteboer
九|negen|キュウ、ク|ここの、ここの(つ)|九月|くがつ|september
百|honderd|ヒャク||三百|さんびゃく|driehonderd
千|duizend|セン|ち|千円|せんえん|duizend yen
万|tienduizend|マン、バン||一万円|いちまんえん|tienduizend yen
円|yen, cirkel|エン|まる(い)|百円|ひゃくえん|honderd yen
火|vuur|カ|ひ|火曜日|かようび|dinsdag
水|water|スイ|みず|水曜日|すいようび|woensdag
金|goud, geld|キン、コン|かね|お金|おかね|geld
土|aarde, grond|ド、ト|つち|土曜日|どようび|zaterdag
本|boek, oorsprong|ホン|もと|日本|にほん|Japan
目|oog|モク|め|一つ目|ひとつめ|de eerste
耳|oor|ジ|みみ|耳鼻科|じびか|KNO-arts
手|hand|シュ|て|切手|きって|postzegel
足|voet, been; genoeg|ソク|あし、た(りる)|足りる|たりる|genoeg zijn
天|hemel|テン|あめ|天気|てんき|het weer
気|geest, energie|キ、ケ||気分|きぶん|stemming
雨|regen|ウ|あめ|大雨|おおあめ|zware regen
花|bloem|カ|はな|花見|はなみ|bloesem kijken
年|jaar|ネン|とし|今年|ことし|dit jaar
時|tijd, uur|ジ|とき|時間|じかん|tijd
分|minuut; delen; begrijpen|ブン、フン、ブ|わ(かる)、わ(ける)|五分|ごふん|vijf minuten
半|half|ハン|なか(ば)|三時半|さんじはん|half vier
今|nu|コン、キン|いま|今日|きょう|vandaag
何|wat|カ|なに、なん|何時|なんじ|hoe laat
週|week|シュウ||今週|こんしゅう|deze week
毎|elke|マイ||毎日|まいにち|elke dag
午|middag (twaalf uur)|ゴ||午前|ごぜん|'s ochtends (a.m.)
前|voor, ervoor|ゼン|まえ|名前|なまえ|naam
後|na, achter|ゴ、コウ|あと、うし(ろ)、のち|午後|ごご|'s middags (p.m.)
左|links|サ|ひだり|左手|ひだりて|linkerhand
右|rechts|ウ、ユウ|みぎ|右手|みぎて|rechterhand
外|buiten|ガイ、ゲ|そと、ほか|外国|がいこく|buitenland
東|oost|トウ|ひがし|東京|とうきょう|Tokio
西|west|セイ、サイ|にし|西口|にしぐち|westuitgang
南|zuid|ナン|みなみ|南口|みなみぐち|zuiduitgang
北|noord|ホク|きた|北海道|ほっかいどう|Hokkaido
父|vader|フ|ちち|お父さん|おとうさん|vader
母|moeder|ボ|はは|お母さん|おかあさん|moeder
友|vriend|ユウ|とも|友だち|ともだち|vriend
名|naam|メイ、ミョウ|な|有名|ゆうめい|beroemd
白|wit|ハク|しろ、しろ(い)|白い|しろい|wit
先|vooraf, eerder|セン|さき|先生|せんせい|leraar
生|leven, geboren|セイ、ショウ|い(きる)、う(まれる)、なま|学生|がくせい|student
学|leren, studie|ガク|まな(ぶ)|大学生|だいがくせい|student (universiteit)
校|school|コウ||学校|がっこう|school
書|schrijven|ショ|か(く)|辞書|じしょ|woordenboek
読|lezen|ドク|よ(む)|読書|どくしょ|lezen (als hobby)
聞|horen; vragen|ブン、モン|き(く)|新聞|しんぶん|krant
話|praten, verhaal|ワ|はな(す)、はなし|電話|でんわ|telefoon
言|zeggen|ゲン、ゴン|い(う)、こと|言葉|ことば|woord, taal
語|taal, woord|ゴ|かた(る)|日本語|にほんご|Japans
見|zien|ケン|み(る)|見物|けんぶつ|bezichtiging
行|gaan|コウ、ギョウ|い(く)、おこな(う)|銀行|ぎんこう|bank
来|komen|ライ|く(る)|来週|らいしゅう|volgende week
出|uitgaan, eruit|シュツ|で(る)、だ(す)|出口|でぐち|uitgang
入|binnengaan|ニュウ|はい(る)、い(れる)|入学|にゅうがく|toelating tot school
食|eten|ショク|た(べる)|食事|しょくじ|maaltijd
飲|drinken|イン|の(む)|飲み物|のみもの|drankje
買|kopen|バイ|か(う)|買い物|かいもの|boodschappen
休|rusten|キュウ|やす(む)|休日|きゅうじつ|vrije dag
立|staan|リツ|た(つ)|国立|こくりつ|nationaal
高|hoog, duur|コウ|たか(い)|高校|こうこう|middelbare school
安|goedkoop, rustig|アン|やす(い)|安心|あんしん|gerustgesteld
長|lang; hoofd|チョウ|なが(い)|社長|しゃちょう|directeur
新|nieuw|シン|あたら(しい)|新年|しんねん|nieuwjaar
古|oud|コ|ふる(い)|中古|ちゅうこ|tweedehands
多|veel|タ|おお(い)|多分|たぶん|waarschijnlijk
少|weinig|ショウ|すく(ない)、すこ(し)|少し|すこし|een beetje
国|land|コク|くに|外国人|がいこくじん|buitenlander
道|weg|ドウ|みち|柔道|じゅうどう|judo
車|auto, wagen|シャ|くるま|電車|でんしゃ|trein
電|elektriciteit|デン||電気|でんき|elektriciteit, licht
駅|station|エキ||東京駅|とうきょうえき|station Tokio
社|bedrijf; schrijn|シャ|やしろ|神社|じんじゃ|shintoschrijn
店|winkel|テン|みせ|喫茶店|きっさてん|koffiehuis
間|tussen; tijdsduur|カン、ケン|あいだ、ま|人間|にんげん|mens
会|ontmoeten|カイ、エ|あ(う)|会社|かいしゃ|bedrijf
魚|vis|ギョ|さかな、うお|金魚|きんぎょ|goudvis
力|kracht|リョク、リキ|ちから|協力|きょうりょく|samenwerking
工|ambacht, bouwen|コウ、ク||工場|こうじょう|fabriek
文|tekst, zin|ブン、モン|ふみ|文化|ぶんか|cultuur
字|letter, teken|ジ|あざ|漢字|かんじ|kanji
漢|China (Han)|カン||漢方|かんぽう|Chinese kruidengeneeskunde
自|zelf|ジ、シ|みずか(ら)|自分|じぶん|zelf
体|lichaam|タイ、テイ|からだ|体育|たいいく|gym, sport
心|hart, gevoel|シン|こころ|心配|しんぱい|zorg, ongerustheid
頭|hoofd|トウ、ズ|あたま|頭痛|ずつう|hoofdpijn
顔|gezicht|ガン|かお|笑顔|えがお|glimlach
首|nek, hals|シュ|くび|首都|しゅと|hoofdstad
声|stem|セイ|こえ|大声|おおごえ|luide stem
色|kleur|ショク、シキ|いろ|景色|けしき|landschap
赤|rood|セキ|あか、あか(い)|赤ちゃん|あかちゃん|baby
青|blauw|セイ|あお、あお(い)|青空|あおぞら|blauwe lucht
黒|zwart|コク|くろ、くろ(い)|黒板|こくばん|schoolbord
春|lente|シュン|はる|春休み|はるやすみ|voorjaarsvakantie
夏|zomer|カ|なつ|夏休み|なつやすみ|zomervakantie
秋|herfst|シュウ|あき|秋分|しゅうぶん|herfst-equinox
冬|winter|トウ|ふゆ|冬休み|ふゆやすみ|wintervakantie
朝|ochtend|チョウ|あさ|朝ご飯|あさごはん|ontbijt
昼|middag|チュウ|ひる|昼ご飯|ひるごはん|lunch
夕|avond|セキ|ゆう|夕方|ゆうがた|vroege avond
夜|nacht|ヤ|よる、よ|今夜|こんや|vanavond
方|richting, manier|ホウ|かた|読み方|よみかた|manier van lezen
飯|rijst, maaltijd|ハン|めし|ご飯|ごはん|rijst, maaltijd
肉|vlees|ニク||牛肉|ぎゅうにく|rundvlees
牛|koe|ギュウ|うし|牛乳|ぎゅうにゅう|melk
鳥|vogel|チョウ|とり|焼き鳥|やきとり|gegrilde kipspiesjes
犬|hond|ケン|いぬ|子犬|こいぬ|puppy
茶|thee|チャ、サ||お茶|おちゃ|(groene) thee
味|smaak|ミ|あじ|意味|いみ|betekenis
料|materiaal, vergoeding|リョウ||料金|りょうきん|tarief, kosten
理|reden, logica|リ||料理|りょうり|koken, gerecht
菜|groente|サイ|な|野菜|やさい|groente
野|veld|ヤ|の|野球|やきゅう|honkbal
洋|oceaan, westers|ヨウ||洋服|ようふく|westerse kleding
服|kleding|フク||制服|せいふく|uniform
着|aantrekken; aankomen|チャク|き(る)、つ(く)|着物|きもの|kimono
物|ding|ブツ、モツ|もの|荷物|にもつ|bagage
品|artikel, kwaliteit|ヒン|しな|食品|しょくひん|voedingsmiddel
家|huis|カ、ケ|いえ、や|家族|かぞく|familie, gezin
族|familie, stam|ゾク||民族|みんぞく|volk
親|ouder; intiem|シン|おや、した(しい)|両親|りょうしん|ouders
兄|oudere broer|ケイ、キョウ|あに|お兄さん|おにいさん|oudere broer
弟|jongere broer|ダイ、テイ|おとうと|兄弟|きょうだい|broers en zussen
姉|oudere zus|シ|あね|お姉さん|おねえさん|oudere zus
妹|jongere zus|マイ|いもうと|姉妹|しまい|zussen
私|ik; privé|シ|わたし|私立|しりつ|particulier
主|hoofd-, heer|シュ|ぬし、おも|主人|しゅじん|echtgenoot, gastheer
者|persoon|シャ|もの|学者|がくしゃ|geleerde
医|geneeskunde|イ||医者|いしゃ|arts
病|ziekte|ビョウ|やまい|病気|びょうき|ziekte
院|instituut|イン||病院|びょういん|ziekenhuis
薬|medicijn|ヤク|くすり|薬局|やっきょく|apotheek
死|dood|シ|し(ぬ)|死亡|しぼう|overlijden
住|wonen|ジュウ|す(む)|住所|じゅうしょ|adres
所|plaats|ショ|ところ|近所|きんじょ|buurt
場|plek|ジョウ|ば|場所|ばしょ|plaats
町|stad(je)|チョウ|まち|町長|ちょうちょう|burgemeester (van een stadje)
村|dorp|ソン|むら|村人|むらびと|dorpeling
市|stad; markt|シ|いち|市長|しちょう|burgemeester
区|wijk|ク||区役所|くやくしょ|stadsdeelkantoor
県|prefectuur|ケン||県立|けんりつ|prefecturaal
都|hoofdstad, metropool|ト、ツ|みやこ|東京都|とうきょうと|Tokio (metropool)
京|hoofdstad|キョウ、ケイ||京都|きょうと|Kyoto
世|wereld; generatie|セイ、セ|よ|世話|せわ|zorg
界|wereld, grens|カイ||世界|せかい|wereld
地|grond, aarde|チ、ジ||地図|ちず|landkaart
図|tekening, kaart|ズ、ト|はか(る)|図書館|としょかん|bibliotheek
館|gebouw, hal|カン||旅館|りょかん|Japanse herberg
映|projecteren, weerspiegelen|エイ|うつ(る)|映画|えいが|film
画|beeld, schets|ガ、カク||画家|がか|schilder
写|kopiëren, fotograferen|シャ|うつ(す)|写真|しゃしん|foto
真|waar, echt|シン|ま|真ん中|まんなか|precies het midden
音|geluid|オン、イン|おと、ね|発音|はつおん|uitspraak
楽|plezier; muziek|ガク、ラク|たの(しい)|音楽|おんがく|muziek
歌|lied|カ|うた、うた(う)|歌手|かしゅ|zanger(es)
英|Engeland; uitmuntend|エイ||英語|えいご|Engels
教|onderwijzen|キョウ|おし(える)|教室|きょうしつ|klaslokaal
室|kamer|シツ|むろ|会議室|かいぎしつ|vergaderruimte
習|leren, oefenen|シュウ|なら(う)|練習|れんしゅう|oefening
勉|inspanning|ベン||勉強|べんきょう|studeren
強|sterk|キョウ、ゴウ|つよ(い)|強い|つよい|sterk
弱|zwak|ジャク|よわ(い)|弱点|じゃくてん|zwak punt
研|slijpen, onderzoeken|ケン|と(ぐ)|研修|けんしゅう|training
究|grondig onderzoeken|キュウ|きわ(める)|研究|けんきゅう|onderzoek
試|proberen|シ|ため(す)、こころ(みる)|試合|しあい|wedstrijd
験|test, ervaring|ケン||試験|しけん|examen
問|vraag|モン|と(う)|質問|しつもん|vraag
題|onderwerp, titel|ダイ||問題|もんだい|probleem
質|kwaliteit, aard|シツ||品質|ひんしつ|kwaliteit
答|antwoord|トウ|こた(える)|答え|こたえ|antwoord
考|denken|コウ|かんが(える)|考え|かんがえ|idee
思|denken, voelen|シ|おも(う)|思い出|おもいで|herinnering
知|weten|チ|し(る)|知人|ちじん|kennis (persoon)
意|betekenis; wil|イ||意見|いけん|mening
説|uitleggen|セツ|と(く)|小説|しょうせつ|roman
明|helder|メイ、ミョウ|あか(るい)、あ(ける)|説明|せつめい|uitleg
暗|donker|アン|くら(い)|暗記|あんき|uit het hoofd leren
光|licht|コウ|ひかり、ひか(る)|観光|かんこう|toerisme
風|wind; stijl|フウ|かぜ|和風|わふう|Japanse stijl
台|voetstuk; telwoord voor machines|ダイ、タイ||台所|だいどころ|keuken
海|zee|カイ|うみ|海外|かいがい|buitenland (overzee)
池|vijver|チ|いけ|電池|でんち|batterij
林|bosje|リン|はやし|森林|しんりん|bos
森|woud|シン|もり|青森|あおもり|Aomori
空|lucht; leeg|クウ|そら、あ(く)、から|空港|くうこう|luchthaven
運|vervoeren; geluk|ウン|はこ(ぶ)|運動|うんどう|beweging, sport
動|bewegen|ドウ|うご(く)|動物|どうぶつ|dier
働|werken|ドウ|はたら(く)|労働|ろうどう|arbeid
仕|dienen|シ、ジ|つか(える)|仕事|しごと|werk
事|zaak, ding|ジ|こと|事故|じこ|ongeluk
業|beroep, sector|ギョウ|わざ|工業|こうぎょう|industrie
員|lid, medewerker|イン||会社員|かいしゃいん|kantoormedewerker
用|gebruiken|ヨウ|もち(いる)|用事|ようじ|klusje, boodschap
使|gebruiken|シ|つか(う)|大使館|たいしかん|ambassade
作|maken|サク、サ|つく(る)|作文|さくぶん|opstel
持|vasthouden, hebben|ジ|も(つ)|金持ち|かねもち|rijk persoon
送|sturen|ソウ|おく(る)|送料|そうりょう|verzendkosten
借|lenen (van iemand)|シャク|か(りる)|借金|しゃっきん|schuld
貸|uitlenen|タイ|か(す)|貸し出し|かしだし|uitlening
売|verkopen|バイ|う(る)|売り場|うりば|verkoopafdeling
銀|zilver|ギン||銀色|ぎんいろ|zilverkleur
始|beginnen|シ|はじ(める)、はじ(まる)|開始|かいし|start
終|eindigen|シュウ|お(わる)|終電|しゅうでん|laatste trein
開|openen|カイ|あ(ける)、ひら(く)|開店|かいてん|opening van een winkel
閉|sluiten|ヘイ|し(める)、と(じる)|閉店|へいてん|sluiting van een winkel
止|stoppen|シ|と(まる)、と(める)|中止|ちゅうし|afgelasting
起|opstaan|キ|お(きる)|起床|きしょう|opstaan
急|haast; plotseling|キュウ|いそ(ぐ)|急行|きゅうこう|sneltrein
走|rennen|ソウ|はし(る)|走者|そうしゃ|hardloper
歩|lopen|ホ、ブ|ある(く)|散歩|さんぽ|wandeling
乗|instappen, rijden|ジョウ|の(る)|乗車|じょうしゃ|instappen
転|rollen, draaien|テン|ころ(ぶ)|運転|うんてん|autorijden
通|doorgaan; pendelen|ツウ|とお(る)、かよ(う)|交通|こうつう|verkeer
近|dichtbij|キン|ちか(い)|最近|さいきん|onlangs
遠|ver|エン|とお(い)|遠足|えんそく|schoolreisje
早|vroeg, snel|ソウ|はや(い)|早朝|そうちょう|vroege ochtend
低|laag|テイ|ひく(い)|最低|さいてい|het laagst
短|kort|タン|みじか(い)|短所|たんしょ|zwakke kant
重|zwaar|ジュウ、チョウ|おも(い)、かさ(ねる)|体重|たいじゅう|lichaamsgewicht
軽|licht (gewicht)|ケイ|かる(い)|軽食|けいしょく|lichte maaltijd
暑|heet (weer)|ショ|あつ(い)|暑中|しょちゅう|hoogzomer
寒|koud|カン|さむ(い)|寒気|さむけ|rillingen
悪|slecht|アク|わる(い)|悪口|わるぐち|roddel, kwaadspreken
正|juist, correct|セイ、ショウ|ただ(しい)|正月|しょうがつ|nieuwjaar
同|hetzelfde|ドウ|おな(じ)|同時|どうじ|tegelijk
別|apart, ander|ベツ|わか(れる)|特別|とくべつ|speciaal
特|speciaal|トク||特急|とっきゅう|snelste trein
有|hebben, bestaan|ユウ、ウ|あ(る)|有料|ゆうりょう|betaald
不|niet-, on-|フ、ブ||不便|ふべん|onhandig
便|handig; post|ベン、ビン|たよ(り)|郵便|ゆうびん|post
利|voordeel|リ|き(く)|便利|べんり|handig
旅|reis|リョ|たび|旅行|りょこう|reis
発|vertrekken; uitgeven|ハツ、ホツ||出発|しゅっぱつ|vertrek
帰|terugkeren|キ|かえ(る)|帰国|きこく|terugkeer naar je eigen land
去|voorbijgaan, weggaan|キョ、コ|さ(る)|去年|きょねん|vorig jaar
曜|weekdag|ヨウ||曜日|ようび|dag van de week
元|oorsprong|ゲン、ガン|もと|元気|げんき|gezond, energiek
代|tijdperk; vervangen|ダイ、タイ|か(わる)、よ|時代|じだい|tijdperk
民|volk|ミン|たみ|国民|こくみん|burgers (van een land)
注|gieten; aandacht|チュウ|そそ(ぐ)|注意|ちゅうい|let op, waarschuwing
計|meten|ケイ|はか(る)|時計|とけい|klok, horloge
度|graad; keer|ド|たび|今度|こんど|deze keer, binnenkort
以|met, vanaf|イ||以上|いじょう|meer dan
引|trekken|イン|ひ(く)|引っ越し|ひっこし|verhuizing
切|snijden|セツ|き(る)|大切|たいせつ|belangrijk
集|verzamelen|シュウ|あつ(める)、あつ(まる)|集合|しゅうごう|verzamelen (op een plek)
合|passen, samenkomen|ゴウ、ガッ|あ(う)|合計|ごうけい|totaal
建|bouwen|ケン|た(てる)|建物|たてもの|gebouw
産|produceren; geboorte|サン|う(む)|生産|せいさん|productie
広|breed, ruim|コウ|ひろ(い)|広場|ひろば|plein
好|houden van|コウ|す(き)、この(む)|大好き|だいすき|dol op
紙|papier|シ|かみ|手紙|てがみ|brief
洗|wassen|セン|あら(う)|洗濯|せんたく|de was doen
待|wachten|タイ|ま(つ)|招待|しょうたい|uitnodiging
門|poort|モン|かど|専門|せんもん|specialisme
堂|zaal|ドウ||食堂|しょくどう|kantine
屋|dak; winkel|オク|や|部屋|へや|kamer
太|dik|タイ、タ|ふと(い)|太陽|たいよう|de zon
`;

export const KANJI = RUW.trim().split('\n').map((regel) => {
  const [kanji, betekenis, on, kun, woord, lezing, vertaling] = regel.split('|');
  return { kanji, betekenis, on, kun, woord, lezing, vertaling };
});

// De kanji-reeks begint op deze dag met nummer 1.
export const KANJI_START = '2026-12-01';
