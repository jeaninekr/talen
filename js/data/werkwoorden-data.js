// Vervoegingen per taal.
// Blok per werkwoord: eerste regel = infinitief | hulpwerkwoord | voltooid deelwoord | kenmerken
//   kenmerken: refl = wederkerend, verborgen = alleen hulpwerkwoord (niet oefenen), geenwuerde = geen "würde"-alternatief
// Daarna per tijd: "tijd: vorm1,vorm2,vorm3,vorm4,vorm5,vorm6" (ik, jij, hij/zij, wij, jullie, zij).
//   "-" = bestaat niet (bijv. gebiedende wijs voor "ik").
//   "a|b" = beide vormen goed.
//   "@stam" = regelmatige uitgangen achter de stam (de site vult ze aan; bij wederkerende werkwoorden ook het voornaamwoord).
// Samengestelde tijden worden automatisch gemaakt.

export const IT = `
essere|essere|stato
presente: sono,sei,è,siamo,siete,sono
imperfetto: ero,eri,era,eravamo,eravate,erano
futuro: @sar
congiuntivo: sia,sia,sia,siamo,siate,siano
congiuntivo_imperfetto: @fos
passato_remoto: fui,fosti,fu,fummo,foste,furono
imperativo: -,sii,sia,siamo,siate,siano

avere|avere|avuto
presente: ho,hai,ha,abbiamo,avete,hanno
imperfetto: @avev
futuro: @avr
congiuntivo: abbia,abbia,abbia,abbiamo,abbiate,abbiano
congiuntivo_imperfetto: @aves
passato_remoto: ebbi,avesti,ebbe,avemmo,aveste,ebbero
imperativo: -,abbi,abbia,abbiamo,abbiate,abbiano

fare|avere|fatto
presente: faccio,fai,fa,facciamo,fate,fanno
imperfetto: @facev
futuro: @far
congiuntivo: faccia,faccia,faccia,facciamo,facciate,facciano
congiuntivo_imperfetto: @faces
passato_remoto: feci,facesti,fece,facemmo,faceste,fecero
imperativo: -,fa'|fai,faccia,facciamo,fate,facciano

andare|essere|andato
presente: vado,vai,va,andiamo,andate,vanno
imperfetto: @andav
futuro: @andr
congiuntivo: vada,vada,vada,andiamo,andiate,vadano
congiuntivo_imperfetto: @andas
passato_remoto: andai,andasti,andò,andammo,andaste,andarono
imperativo: -,va'|vai,vada,andiamo,andate,vadano

venire|essere|venuto
presente: vengo,vieni,viene,veniamo,venite,vengono
imperfetto: @veniv
futuro: @verr
congiuntivo: venga,venga,venga,veniamo,veniate,vengano
congiuntivo_imperfetto: @venis
passato_remoto: venni,venisti,venne,venimmo,veniste,vennero
imperativo: -,vieni,venga,veniamo,venite,vengano

dire|avere|detto
presente: dico,dici,dice,diciamo,dite,dicono
imperfetto: @dicev
futuro: @dir
congiuntivo: dica,dica,dica,diciamo,diciate,dicano
congiuntivo_imperfetto: @dices
passato_remoto: dissi,dicesti,disse,dicemmo,diceste,dissero
imperativo: -,di',dica,diciamo,dite,dicano

dare|avere|dato
presente: do,dai,dà,diamo,date,danno
imperfetto: @dav
futuro: @dar
congiuntivo: dia,dia,dia,diamo,diate,diano
congiuntivo_imperfetto: @des
passato_remoto: diedi|detti,desti,diede|dette,demmo,deste,diedero|dettero
imperativo: -,da'|dai,dia,diamo,date,diano

stare|essere|stato
presente: sto,stai,sta,stiamo,state,stanno
imperfetto: @stav
futuro: @star
congiuntivo: stia,stia,stia,stiamo,stiate,stiano
congiuntivo_imperfetto: @stes
passato_remoto: stetti,stesti,stette,stemmo,steste,stettero
imperativo: -,sta'|stai,stia,stiamo,state,stiano

potere|avere|potuto
presente: posso,puoi,può,possiamo,potete,possono
imperfetto: @potev
futuro: @potr
congiuntivo: possa,possa,possa,possiamo,possiate,possano
congiuntivo_imperfetto: @potes
passato_remoto: potei,potesti,poté,potemmo,poteste,poterono

volere|avere|voluto
presente: voglio,vuoi,vuole,vogliamo,volete,vogliono
imperfetto: @volev
futuro: @vorr
congiuntivo: voglia,voglia,voglia,vogliamo,vogliate,vogliano
congiuntivo_imperfetto: @voles
passato_remoto: volli,volesti,volle,volemmo,voleste,vollero

dovere|avere|dovuto
presente: devo,devi,deve,dobbiamo,dovete,devono
imperfetto: @dovev
futuro: @dovr
congiuntivo: debba,debba,debba,dobbiamo,dobbiate,debbano
congiuntivo_imperfetto: @doves
passato_remoto: dovetti|dovei,dovesti,dovette|dové,dovemmo,doveste,dovettero|doverono

sapere|avere|saputo
presente: so,sai,sa,sappiamo,sapete,sanno
imperfetto: @sapev
futuro: @sapr
congiuntivo: sappia,sappia,sappia,sappiamo,sappiate,sappiano
congiuntivo_imperfetto: @sapes
passato_remoto: seppi,sapesti,seppe,sapemmo,sapeste,seppero
imperativo: -,sappi,sappia,sappiamo,sappiate,sappiano

uscire|essere|uscito
presente: esco,esci,esce,usciamo,uscite,escono
imperfetto: @usciv
futuro: @uscir
congiuntivo: esca,esca,esca,usciamo,usciate,escano
congiuntivo_imperfetto: @uscis
passato_remoto: uscii,uscisti,uscì,uscimmo,usciste,uscirono
imperativo: -,esci,esca,usciamo,uscite,escano

rimanere|essere|rimasto
presente: rimango,rimani,rimane,rimaniamo,rimanete,rimangono
imperfetto: @rimanev
futuro: @rimarr
congiuntivo: rimanga,rimanga,rimanga,rimaniamo,rimaniate,rimangano
congiuntivo_imperfetto: @rimanes
passato_remoto: rimasi,rimanesti,rimase,rimanemmo,rimaneste,rimasero
imperativo: -,rimani,rimanga,rimaniamo,rimanete,rimangano

bere|avere|bevuto
presente: bevo,bevi,beve,beviamo,bevete,bevono
imperfetto: @bevev
futuro: @berr
congiuntivo: beva,beva,beva,beviamo,beviate,bevano
congiuntivo_imperfetto: @beves
passato_remoto: bevvi,bevesti,bevve,bevemmo,beveste,bevvero
imperativo: -,bevi,beva,beviamo,bevete,bevano

scegliere|avere|scelto
presente: scelgo,scegli,sceglie,scegliamo,scegliete,scelgono
imperfetto: @scegliev
futuro: @sceglier
congiuntivo: scelga,scelga,scelga,scegliamo,scegliate,scelgano
congiuntivo_imperfetto: @sceglies
passato_remoto: scelsi,scegliesti,scelse,scegliemmo,sceglieste,scelsero
imperativo: -,scegli,scelga,scegliamo,scegliete,scelgano

mettere|avere|messo
presente: metto,metti,mette,mettiamo,mettete,mettono
imperfetto: @mettev
futuro: @metter
congiuntivo: metta,metta,metta,mettiamo,mettiate,mettano
congiuntivo_imperfetto: @mettes
passato_remoto: misi,mettesti,mise,mettemmo,metteste,misero
imperativo: -,metti,metta,mettiamo,mettete,mettano

vivere|avere|vissuto
presente: vivo,vivi,vive,viviamo,vivete,vivono
imperfetto: @vivev
futuro: @vivr
congiuntivo: viva,viva,viva,viviamo,viviate,vivano
congiuntivo_imperfetto: @vives
passato_remoto: vissi,vivesti,visse,vivemmo,viveste,vissero
imperativo: -,vivi,viva,viviamo,vivete,vivano

parlare|avere|parlato
presente: parlo,parli,parla,parliamo,parlate,parlano
imperfetto: @parlav
futuro: @parler
congiuntivo: parli,parli,parli,parliamo,parliate,parlino
congiuntivo_imperfetto: @parlas
passato_remoto: parlai,parlasti,parlò,parlammo,parlaste,parlarono
imperativo: -,parla,parli,parliamo,parlate,parlino

prendere|avere|preso
presente: prendo,prendi,prende,prendiamo,prendete,prendono
imperfetto: @prendev
futuro: @prender
congiuntivo: prenda,prenda,prenda,prendiamo,prendiate,prendano
congiuntivo_imperfetto: @prendes
passato_remoto: presi,prendesti,prese,prendemmo,prendeste,presero
imperativo: -,prendi,prenda,prendiamo,prendete,prendano

finire|avere|finito
presente: finisco,finisci,finisce,finiamo,finite,finiscono
imperfetto: @finiv
futuro: @finir
congiuntivo: finisca,finisca,finisca,finiamo,finiate,finiscano
congiuntivo_imperfetto: @finis
passato_remoto: finii,finisti,finì,finimmo,finiste,finirono
imperativo: -,finisci,finisca,finiamo,finite,finiscano

dormire|avere|dormito
presente: dormo,dormi,dorme,dormiamo,dormite,dormono
imperfetto: @dormiv
futuro: @dormir
congiuntivo: dorma,dorma,dorma,dormiamo,dormiate,dormano
congiuntivo_imperfetto: @dormis
passato_remoto: dormii,dormisti,dormì,dormimmo,dormiste,dormirono
imperativo: -,dormi,dorma,dormiamo,dormite,dormano

svegliarsi|essere|svegliato|refl
presente: mi sveglio,ti svegli,si sveglia,ci svegliamo,vi svegliate,si svegliano
imperfetto: @svegliav
futuro: @sveglier
congiuntivo: mi svegli,ti svegli,si svegli,ci svegliamo,vi svegliate,si sveglino
congiuntivo_imperfetto: @sveglias
passato_remoto: mi svegliai,ti svegliasti,si svegliò,ci svegliammo,vi svegliaste,si svegliarono
imperativo: -,svegliati,si svegli,svegliamoci,svegliatevi,si sveglino

divertirsi|essere|divertito|refl
presente: mi diverto,ti diverti,si diverte,ci divertiamo,vi divertite,si divertono
imperfetto: @divertiv
futuro: @divertir
congiuntivo: mi diverta,ti diverta,si diverta,ci divertiamo,vi divertiate,si divertano
congiuntivo_imperfetto: @divertis
passato_remoto: mi divertii,ti divertisti,si divertì,ci divertimmo,vi divertiste,si divertirono
imperativo: -,divertiti,si diverta,divertiamoci,divertitevi,si divertano
`;

export const ES = `
haber|haber|habido|verborgen
presente: he,has,ha,hemos,habéis,han
indefinido: hube,hubiste,hubo,hubimos,hubisteis,hubieron
imperfecto: @hab
futuro: @habr
subjuntivo: haya,hayas,haya,hayamos,hayáis,hayan
subjuntivo_imperfecto: @hubie

ser|haber|sido
presente: soy,eres,es,somos,sois,son
indefinido: fui,fuiste,fue,fuimos,fuisteis,fueron
imperfecto: era,eras,era,éramos,erais,eran
futuro: @ser
subjuntivo: sea,seas,sea,seamos,seáis,sean
subjuntivo_imperfecto: @fue
imperativo: -,sé,sea,seamos,sed,sean

estar|haber|estado
presente: estoy,estás,está,estamos,estáis,están
indefinido: estuve,estuviste,estuvo,estuvimos,estuvisteis,estuvieron
imperfecto: @est
futuro: @estar
subjuntivo: esté,estés,esté,estemos,estéis,estén
subjuntivo_imperfecto: @estuvie
imperativo: -,está,esté,estemos,estad,estén

tener|haber|tenido
presente: tengo,tienes,tiene,tenemos,tenéis,tienen
indefinido: tuve,tuviste,tuvo,tuvimos,tuvisteis,tuvieron
imperfecto: @ten
futuro: @tendr
subjuntivo: tenga,tengas,tenga,tengamos,tengáis,tengan
subjuntivo_imperfecto: @tuvie
imperativo: -,ten,tenga,tengamos,tened,tengan

hacer|haber|hecho
presente: hago,haces,hace,hacemos,hacéis,hacen
indefinido: hice,hiciste,hizo,hicimos,hicisteis,hicieron
imperfecto: @hac
futuro: @har
subjuntivo: haga,hagas,haga,hagamos,hagáis,hagan
subjuntivo_imperfecto: @hicie
imperativo: -,haz,haga,hagamos,haced,hagan

ir|haber|ido
presente: voy,vas,va,vamos,vais,van
indefinido: fui,fuiste,fue,fuimos,fuisteis,fueron
imperfecto: iba,ibas,iba,íbamos,ibais,iban
futuro: @ir
subjuntivo: vaya,vayas,vaya,vayamos,vayáis,vayan
subjuntivo_imperfecto: @fue
imperativo: -,ve,vaya,vamos|vayamos,id,vayan

decir|haber|dicho
presente: digo,dices,dice,decimos,decís,dicen
indefinido: dije,dijiste,dijo,dijimos,dijisteis,dijeron
imperfecto: @dec
futuro: @dir
subjuntivo: diga,digas,diga,digamos,digáis,digan
subjuntivo_imperfecto: @dije
imperativo: -,di,diga,digamos,decid,digan

venir|haber|venido
presente: vengo,vienes,viene,venimos,venís,vienen
indefinido: vine,viniste,vino,vinimos,vinisteis,vinieron
imperfecto: @ven
futuro: @vendr
subjuntivo: venga,vengas,venga,vengamos,vengáis,vengan
subjuntivo_imperfecto: @vinie
imperativo: -,ven,venga,vengamos,venid,vengan

poner|haber|puesto
presente: pongo,pones,pone,ponemos,ponéis,ponen
indefinido: puse,pusiste,puso,pusimos,pusisteis,pusieron
imperfecto: @pon
futuro: @pondr
subjuntivo: ponga,pongas,ponga,pongamos,pongáis,pongan
subjuntivo_imperfecto: @pusie
imperativo: -,pon,ponga,pongamos,poned,pongan

saber|haber|sabido
presente: sé,sabes,sabe,sabemos,sabéis,saben
indefinido: supe,supiste,supo,supimos,supisteis,supieron
imperfecto: @sab
futuro: @sabr
subjuntivo: sepa,sepas,sepa,sepamos,sepáis,sepan
subjuntivo_imperfecto: @supie
imperativo: -,sabe,sepa,sepamos,sabed,sepan

querer|haber|querido
presente: quiero,quieres,quiere,queremos,queréis,quieren
indefinido: quise,quisiste,quiso,quisimos,quisisteis,quisieron
imperfecto: @quer
futuro: @querr
subjuntivo: quiera,quieras,quiera,queramos,queráis,quieran
subjuntivo_imperfecto: @quisie
imperativo: -,quiere,quiera,queramos,quered,quieran

poder|haber|podido
presente: puedo,puedes,puede,podemos,podéis,pueden
indefinido: pude,pudiste,pudo,pudimos,pudisteis,pudieron
imperfecto: @pod
futuro: @podr
subjuntivo: pueda,puedas,pueda,podamos,podáis,puedan
subjuntivo_imperfecto: @pudie

salir|haber|salido
presente: salgo,sales,sale,salimos,salís,salen
indefinido: salí,saliste,salió,salimos,salisteis,salieron
imperfecto: @sal
futuro: @saldr
subjuntivo: salga,salgas,salga,salgamos,salgáis,salgan
subjuntivo_imperfecto: @salie
imperativo: -,sal,salga,salgamos,salid,salgan

traer|haber|traído
presente: traigo,traes,trae,traemos,traéis,traen
indefinido: traje,trajiste,trajo,trajimos,trajisteis,trajeron
imperfecto: @tra
futuro: @traer
subjuntivo: traiga,traigas,traiga,traigamos,traigáis,traigan
subjuntivo_imperfecto: @traje
imperativo: -,trae,traiga,traigamos,traed,traigan

conducir|haber|conducido
presente: conduzco,conduces,conduce,conducimos,conducís,conducen
indefinido: conduje,condujiste,condujo,condujimos,condujisteis,condujeron
imperfecto: @conduc
futuro: @conducir
subjuntivo: conduzca,conduzcas,conduzca,conduzcamos,conduzcáis,conduzcan
subjuntivo_imperfecto: @conduje
imperativo: -,conduce,conduzca,conduzcamos,conducid,conduzcan

caber|haber|cabido
presente: quepo,cabes,cabe,cabemos,cabéis,caben
indefinido: cupe,cupiste,cupo,cupimos,cupisteis,cupieron
imperfecto: @cab
futuro: @cabr
subjuntivo: quepa,quepas,quepa,quepamos,quepáis,quepan
subjuntivo_imperfecto: @cupie
imperativo: -,cabe,quepa,quepamos,cabed,quepan

andar|haber|andado
presente: ando,andas,anda,andamos,andáis,andan
indefinido: anduve,anduviste,anduvo,anduvimos,anduvisteis,anduvieron
imperfecto: @and
futuro: @andar
subjuntivo: ande,andes,ande,andemos,andéis,anden
subjuntivo_imperfecto: @anduvie
imperativo: -,anda,ande,andemos,andad,anden

oír|haber|oído
presente: oigo,oyes,oye,oímos,oís,oyen
indefinido: oí,oíste,oyó,oímos,oísteis,oyeron
imperfecto: @o
futuro: @oir
subjuntivo: oiga,oigas,oiga,oigamos,oigáis,oigan
subjuntivo_imperfecto: @oye
imperativo: -,oye,oiga,oigamos,oíd,oigan

huir|haber|huido
presente: huyo,huyes,huye,huimos,huis|huís,huyen
indefinido: hui|huí,huiste,huyó,huimos,huisteis,huyeron
imperfecto: @hu
futuro: @huir
subjuntivo: huya,huyas,huya,huyamos,huyáis,huyan
subjuntivo_imperfecto: @huye
imperativo: -,huye,huya,huyamos,huid,huyan

pedir|haber|pedido
presente: pido,pides,pide,pedimos,pedís,piden
indefinido: pedí,pediste,pidió,pedimos,pedisteis,pidieron
imperfecto: @ped
futuro: @pedir
subjuntivo: pida,pidas,pida,pidamos,pidáis,pidan
subjuntivo_imperfecto: @pidie
imperativo: -,pide,pida,pidamos,pedid,pidan

sentir|haber|sentido
presente: siento,sientes,siente,sentimos,sentís,sienten
indefinido: sentí,sentiste,sintió,sentimos,sentisteis,sintieron
imperfecto: @sent
futuro: @sentir
subjuntivo: sienta,sientas,sienta,sintamos,sintáis,sientan
subjuntivo_imperfecto: @sintie
imperativo: -,siente,sienta,sintamos,sentid,sientan

dormir|haber|dormido
presente: duermo,duermes,duerme,dormimos,dormís,duermen
indefinido: dormí,dormiste,durmió,dormimos,dormisteis,durmieron
imperfecto: @dorm
futuro: @dormir
subjuntivo: duerma,duermas,duerma,durmamos,durmáis,duerman
subjuntivo_imperfecto: @durmie
imperativo: -,duerme,duerma,durmamos,dormid,duerman

satisfacer|haber|satisfecho
presente: satisfago,satisfaces,satisface,satisfacemos,satisfacéis,satisfacen
indefinido: satisfice,satisficiste,satisfizo,satisficimos,satisficisteis,satisficieron
imperfecto: @satisfac
futuro: @satisfar
subjuntivo: satisfaga,satisfagas,satisfaga,satisfagamos,satisfagáis,satisfagan
subjuntivo_imperfecto: @satisficie
imperativo: -,satisfaz|satisface,satisfaga,satisfagamos,satisfaced,satisfagan

prever|haber|previsto
presente: preveo,prevés,prevé,prevemos,prevéis,prevén
indefinido: preví,previste,previó,previmos,previsteis,previeron
imperfecto: @preve
futuro: @prever
subjuntivo: prevea,preveas,prevea,preveamos,preveáis,prevean
subjuntivo_imperfecto: @previe
imperativo: -,prevé,prevea,preveamos,preved,prevean

hablar|haber|hablado
presente: hablo,hablas,habla,hablamos,habláis,hablan
indefinido: hablé,hablaste,habló,hablamos,hablasteis,hablaron
imperfecto: @habl
futuro: @hablar
subjuntivo: hable,hables,hable,hablemos,habléis,hablen
subjuntivo_imperfecto: @habla
imperativo: -,habla,hable,hablemos,hablad,hablen

levantarse|haber|levantado|refl
presente: me levanto,te levantas,se levanta,nos levantamos,os levantáis,se levantan
indefinido: me levanté,te levantaste,se levantó,nos levantamos,os levantasteis,se levantaron
imperfecto: @levant
futuro: @levantar
subjuntivo: me levante,te levantes,se levante,nos levantemos,os levantéis,se levanten
subjuntivo_imperfecto: @levanta
imperativo: -,levántate,levántese,levantémonos,levantaos,levántense

reírse|haber|reído|refl
presente: me río,te ríes,se ríe,nos reímos,os reís,se ríen
indefinido: me reí,te reíste,se rio|se rió,nos reímos,os reísteis,se rieron
imperfecto: @re
futuro: @reir
subjuntivo: me ría,te rías,se ría,nos riamos,os riais|os riáis,se rían
subjuntivo_imperfecto: @rie
imperativo: -,ríete,ríase,riámonos,reíos,ríanse

irse|haber|ido|refl
presente: me voy,te vas,se va,nos vamos,os vais,se van
indefinido: me fui,te fuiste,se fue,nos fuimos,os fuisteis,se fueron
imperfecto: me iba,te ibas,se iba,nos íbamos,os ibais,se iban
futuro: @ir
subjuntivo: me vaya,te vayas,se vaya,nos vayamos,os vayáis,se vayan
subjuntivo_imperfecto: @fue
imperativo: -,vete,váyase,vámonos,idos|iros,váyanse
`;

export const FR = `
être|avoir|été
present: suis,es,est,sommes,êtes,sont
imparfait: @ét
futur: @ser
subjonctif: sois,sois,soit,soyons,soyez,soient
passe_simple: fus,fus,fut,fûmes,fûtes,furent
imperatif: -,sois,-,soyons,soyez,-

avoir|avoir|eu
present: ai,as,a,avons,avez,ont
imparfait: @av
futur: @aur
subjonctif: aie,aies,ait,ayons,ayez,aient
passe_simple: eus,eus,eut,eûmes,eûtes,eurent
imperatif: -,aie,-,ayons,ayez,-

aller|être|allé
present: vais,vas,va,allons,allez,vont
imparfait: @all
futur: @ir
subjonctif: aille,ailles,aille,allions,alliez,aillent
passe_simple: allai,allas,alla,allâmes,allâtes,allèrent
imperatif: -,va,-,allons,allez,-

faire|avoir|fait
present: fais,fais,fait,faisons,faites,font
imparfait: @fais
futur: @fer
subjonctif: fasse,fasses,fasse,fassions,fassiez,fassent
passe_simple: fis,fis,fit,fîmes,fîtes,firent
imperatif: -,fais,-,faisons,faites,-

venir|être|venu
present: viens,viens,vient,venons,venez,viennent
imparfait: @ven
futur: @viendr
subjonctif: vienne,viennes,vienne,venions,veniez,viennent
passe_simple: vins,vins,vint,vînmes,vîntes,vinrent
imperatif: -,viens,-,venons,venez,-

pouvoir|avoir|pu
present: peux,peux,peut,pouvons,pouvez,peuvent
imparfait: @pouv
futur: @pourr
subjonctif: puisse,puisses,puisse,puissions,puissiez,puissent
passe_simple: pus,pus,put,pûmes,pûtes,purent

vouloir|avoir|voulu
present: veux,veux,veut,voulons,voulez,veulent
imparfait: @voul
futur: @voudr
subjonctif: veuille,veuilles,veuille,voulions,vouliez,veuillent
passe_simple: voulus,voulus,voulut,voulûmes,voulûtes,voulurent
imperatif: -,veuille,-,veuillons,veuillez,-

devoir|avoir|dû
present: dois,dois,doit,devons,devez,doivent
imparfait: @dev
futur: @devr
subjonctif: doive,doives,doive,devions,deviez,doivent
passe_simple: dus,dus,dut,dûmes,dûtes,durent

savoir|avoir|su
present: sais,sais,sait,savons,savez,savent
imparfait: @sav
futur: @saur
subjonctif: sache,saches,sache,sachions,sachiez,sachent
passe_simple: sus,sus,sut,sûmes,sûtes,surent
imperatif: -,sache,-,sachons,sachez,-

prendre|avoir|pris
present: prends,prends,prend,prenons,prenez,prennent
imparfait: @pren
futur: @prendr
subjonctif: prenne,prennes,prenne,prenions,preniez,prennent
passe_simple: pris,pris,prit,prîmes,prîtes,prirent
imperatif: -,prends,-,prenons,prenez,-

mettre|avoir|mis
present: mets,mets,met,mettons,mettez,mettent
imparfait: @mett
futur: @mettr
subjonctif: mette,mettes,mette,mettions,mettiez,mettent
passe_simple: mis,mis,mit,mîmes,mîtes,mirent
imperatif: -,mets,-,mettons,mettez,-

dire|avoir|dit
present: dis,dis,dit,disons,dites,disent
imparfait: @dis
futur: @dir
subjonctif: dise,dises,dise,disions,disiez,disent
passe_simple: dis,dis,dit,dîmes,dîtes,dirent
imperatif: -,dis,-,disons,dites,-

voir|avoir|vu
present: vois,vois,voit,voyons,voyez,voient
imparfait: @voy
futur: @verr
subjonctif: voie,voies,voie,voyions,voyiez,voient
passe_simple: vis,vis,vit,vîmes,vîtes,virent
imperatif: -,vois,-,voyons,voyez,-

partir|être|parti
present: pars,pars,part,partons,partez,partent
imparfait: @part
futur: @partir
subjonctif: parte,partes,parte,partions,partiez,partent
passe_simple: partis,partis,partit,partîmes,partîtes,partirent
imperatif: -,pars,-,partons,partez,-

tenir|avoir|tenu
present: tiens,tiens,tient,tenons,tenez,tiennent
imparfait: @ten
futur: @tiendr
subjonctif: tienne,tiennes,tienne,tenions,teniez,tiennent
passe_simple: tins,tins,tint,tînmes,tîntes,tinrent
imperatif: -,tiens,-,tenons,tenez,-

recevoir|avoir|reçu
present: reçois,reçois,reçoit,recevons,recevez,reçoivent
imparfait: @recev
futur: @recevr
subjonctif: reçoive,reçoives,reçoive,recevions,receviez,reçoivent
passe_simple: reçus,reçus,reçut,reçûmes,reçûtes,reçurent
imperatif: -,reçois,-,recevons,recevez,-

appeler|avoir|appelé
present: appelle,appelles,appelle,appelons,appelez,appellent
imparfait: @appel
futur: @appeller
subjonctif: appelle,appelles,appelle,appelions,appeliez,appellent
passe_simple: appelai,appelas,appela,appelâmes,appelâtes,appelèrent
imperatif: -,appelle,-,appelons,appelez,-

acheter|avoir|acheté
present: achète,achètes,achète,achetons,achetez,achètent
imparfait: @achet
futur: @achèter
subjonctif: achète,achètes,achète,achetions,achetiez,achètent
passe_simple: achetai,achetas,acheta,achetâmes,achetâtes,achetèrent
imperatif: -,achète,-,achetons,achetez,-

finir|avoir|fini
present: finis,finis,finit,finissons,finissez,finissent
imparfait: @finiss
futur: @finir
subjonctif: finisse,finisses,finisse,finissions,finissiez,finissent
passe_simple: finis,finis,finit,finîmes,finîtes,finirent
imperatif: -,finis,-,finissons,finissez,-

croire|avoir|cru
present: crois,crois,croit,croyons,croyez,croient
imparfait: @croy
futur: @croir
subjonctif: croie,croies,croie,croyions,croyiez,croient
passe_simple: crus,crus,crut,crûmes,crûtes,crurent
imperatif: -,crois,-,croyons,croyez,-

écrire|avoir|écrit
present: écris,écris,écrit,écrivons,écrivez,écrivent
imparfait: @écriv
futur: @écrir
subjonctif: écrive,écrives,écrive,écrivions,écriviez,écrivent
passe_simple: écrivis,écrivis,écrivit,écrivîmes,écrivîtes,écrivirent
imperatif: -,écris,-,écrivons,écrivez,-

vivre|avoir|vécu
present: vis,vis,vit,vivons,vivez,vivent
imparfait: @viv
futur: @vivr
subjonctif: vive,vives,vive,vivions,viviez,vivent
passe_simple: vécus,vécus,vécut,vécûmes,vécûtes,vécurent
imperatif: -,vis,-,vivons,vivez,-

se lever|être|levé|refl
present: me lève,te lèves,se lève,nous levons,vous levez,se lèvent
imparfait: @lev
futur: @lèver
subjonctif: me lève,te lèves,se lève,nous levions,vous leviez,se lèvent
passe_simple: me levai,te levas,se leva,nous levâmes,vous levâtes,se levèrent
imperatif: -,lève-toi,-,levons-nous,levez-vous,-

s'inquiéter|être|inquiété|refl
present: m'inquiète,t'inquiètes,s'inquiète,nous inquiétons,vous inquiétez,s'inquiètent
imparfait: @inquiét
futur: @inquiéter
subjonctif: m'inquiète,t'inquiètes,s'inquiète,nous inquiétions,vous inquiétiez,s'inquiètent
passe_simple: m'inquiétai,t'inquiétas,s'inquiéta,nous inquiétâmes,vous inquiétâtes,s'inquiétèrent
imperatif: -,inquiète-toi,-,inquiétons-nous,inquiétez-vous,-
`;

export const DE = `
sein|sein|gewesen|geenwuerde
praesens: bin,bist,ist,sind,seid,sind
praeteritum: war,warst,war,waren,wart,waren
konjunktiv2: wäre,wärst|wärest,wäre,wären,wärt|wäret,wären

haben|haben|gehabt|geenwuerde
praesens: habe,hast,hat,haben,habt,haben
praeteritum: @hat
konjunktiv2: @hät

werden|sein|geworden|geenwuerde
praesens: werde,wirst,wird,werden,werdet,werden
praeteritum: wurde,wurdest,wurde,wurden,wurdet,wurden
konjunktiv2: würde,würdest,würde,würden,würdet,würden

können|haben|gekonnt|geenwuerde
praesens: kann,kannst,kann,können,könnt,können
praeteritum: @konn
konjunktiv2: @könn

müssen|haben|gemusst|geenwuerde
praesens: muss,musst,muss,müssen,müsst,müssen
praeteritum: @muss
konjunktiv2: @müss

wollen|haben|gewollt|geenwuerde
praesens: will,willst,will,wollen,wollt,wollen
praeteritum: @woll
konjunktiv2: @woll

dürfen|haben|gedurft|geenwuerde
praesens: darf,darfst,darf,dürfen,dürft,dürfen
praeteritum: @durf
konjunktiv2: @dürf

sollen|haben|gesollt|geenwuerde
praesens: soll,sollst,soll,sollen,sollt,sollen
praeteritum: @soll
konjunktiv2: @soll

wissen|haben|gewusst|geenwuerde
praesens: weiß,weißt,weiß,wissen,wisst,wissen
praeteritum: @wuss
konjunktiv2: @wüss

gehen|sein|gegangen
praesens: gehe,gehst,geht,gehen,geht,gehen
praeteritum: ging,gingst,ging,gingen,gingt,gingen
konjunktiv2: ginge,gingest|gingst,ginge,gingen,ginget|gingt,gingen

kommen|sein|gekommen
praesens: komme,kommst,kommt,kommen,kommt,kommen
praeteritum: kam,kamst,kam,kamen,kamt,kamen
konjunktiv2: käme,kämest|kämst,käme,kämen,kämet|kämt,kämen

fahren|sein|gefahren
praesens: fahre,fährst,fährt,fahren,fahrt,fahren
praeteritum: fuhr,fuhrst,fuhr,fuhren,fuhrt,fuhren
konjunktiv2: führe,führest|führst,führe,führen,führet|führt,führen

nehmen|haben|genommen
praesens: nehme,nimmst,nimmt,nehmen,nehmt,nehmen
praeteritum: nahm,nahmst,nahm,nahmen,nahmt,nahmen
konjunktiv2: nähme,nähmest|nähmst,nähme,nähmen,nähmet|nähmt,nähmen

geben|haben|gegeben
praesens: gebe,gibst,gibt,geben,gebt,geben
praeteritum: gab,gabst,gab,gaben,gabt,gaben
konjunktiv2: gäbe,gäbest|gäbst,gäbe,gäben,gäbet|gäbt,gäben

sehen|haben|gesehen
praesens: sehe,siehst,sieht,sehen,seht,sehen
praeteritum: sah,sahst,sah,sahen,saht,sahen
konjunktiv2: sähe,sähest|sähst,sähe,sähen,sähet|säht,sähen

lesen|haben|gelesen
praesens: lese,liest,liest,lesen,lest,lesen
praeteritum: las,last|lasest,las,lasen,last,lasen
konjunktiv2: läse,läsest,läse,läsen,läset,läsen

sprechen|haben|gesprochen
praesens: spreche,sprichst,spricht,sprechen,sprecht,sprechen
praeteritum: sprach,sprachst,sprach,sprachen,spracht,sprachen
konjunktiv2: spräche,sprächest|sprächst,spräche,sprächen,sprächet|sprächt,sprächen

essen|haben|gegessen
praesens: esse,isst,isst,essen,esst,essen
praeteritum: aß,aßest|aßt,aß,aßen,aßt,aßen
konjunktiv2: äße,äßest,äße,äßen,äßet,äßen

finden|haben|gefunden
praesens: finde,findest,findet,finden,findet,finden
praeteritum: fand,fandest|fandst,fand,fanden,fandet,fanden
konjunktiv2: fände,fändest,fände,fänden,fändet,fänden

bleiben|sein|geblieben
praesens: bleibe,bleibst,bleibt,bleiben,bleibt,bleiben
praeteritum: blieb,bliebst,blieb,blieben,bliebt,blieben
konjunktiv2: bliebe,bliebest|bliebst,bliebe,blieben,bliebet|bliebt,blieben

denken|haben|gedacht
praesens: denke,denkst,denkt,denken,denkt,denken
praeteritum: @dach
konjunktiv2: @däch

bringen|haben|gebracht
praesens: bringe,bringst,bringt,bringen,bringt,bringen
praeteritum: @brach
konjunktiv2: @bräch

laufen|sein|gelaufen
praesens: laufe,läufst,läuft,laufen,lauft,laufen
praeteritum: lief,liefst,lief,liefen,lieft,liefen
konjunktiv2: liefe,liefest|liefst,liefe,liefen,liefet|lieft,liefen

treffen|haben|getroffen
praesens: treffe,triffst,trifft,treffen,trefft,treffen
praeteritum: traf,trafst,traf,trafen,traft,trafen
konjunktiv2: träfe,träfest|träfst,träfe,träfen,träfet|träft,träfen

helfen|haben|geholfen
praesens: helfe,hilfst,hilft,helfen,helft,helfen
praeteritum: half,halfst,half,halfen,halft,halfen
konjunktiv2: hülfe|hälfe,hülfest|hälfest,hülfe|hälfe,hülfen|hälfen,hülfet|hälfet,hülfen|hälfen

schlafen|haben|geschlafen
praesens: schlafe,schläfst,schläft,schlafen,schlaft,schlafen
praeteritum: schlief,schliefst,schlief,schliefen,schlieft,schliefen
konjunktiv2: schliefe,schliefest|schliefst,schliefe,schliefen,schliefet|schlieft,schliefen

arbeiten|haben|gearbeitet
praesens: arbeite,arbeitest,arbeitet,arbeiten,arbeitet,arbeiten
praeteritum: @arbeite
konjunktiv2: @arbeite

anfangen|haben|angefangen
praesens: fange an,fängst an,fängt an,fangen an,fangt an,fangen an
praeteritum: fing an,fingst an,fing an,fingen an,fingt an,fingen an
konjunktiv2: finge an,fingest an,finge an,fingen an,finget an,fingen an

aufstehen|sein|aufgestanden
praesens: stehe auf,stehst auf,steht auf,stehen auf,steht auf,stehen auf
praeteritum: stand auf,standst auf|standest auf,stand auf,standen auf,standet auf,standen auf
konjunktiv2: stünde auf|stände auf,stündest auf|ständest auf,stünde auf|stände auf,stünden auf|ständen auf,stündet auf|ständet auf,stünden auf|ständen auf
`;

// Nederlandse betekenis per werkwoord (getoond bij de oefening)
export const VERTALING = {
  it: {
    essere: 'zijn', avere: 'hebben', fare: 'doen, maken', andare: 'gaan', venire: 'komen', dire: 'zeggen',
    dare: 'geven', stare: 'zijn, blijven, staan', potere: 'kunnen', volere: 'willen', dovere: 'moeten',
    sapere: 'weten', uscire: 'uitgaan, naar buiten gaan', rimanere: 'blijven', bere: 'drinken', scegliere: 'kiezen',
    mettere: 'zetten, leggen', vivere: 'leven, wonen', parlare: 'praten, spreken', prendere: 'nemen',
    finire: 'eindigen, afmaken', dormire: 'slapen', svegliarsi: 'wakker worden', divertirsi: 'zich vermaken',
  },
  es: {
    haber: 'hebben (hulpwerkwoord)', ser: 'zijn', estar: 'zijn (toestand, plaats)', tener: 'hebben', hacer: 'doen, maken',
    ir: 'gaan', decir: 'zeggen', venir: 'komen', poner: 'zetten, leggen', saber: 'weten', querer: 'willen, houden van',
    poder: 'kunnen', salir: 'uitgaan, vertrekken', traer: 'meebrengen', conducir: '(auto)rijden', caber: 'passen (in)',
    andar: 'lopen', 'oír': 'horen', huir: 'vluchten', pedir: 'vragen, bestellen', sentir: 'voelen', dormir: 'slapen',
    satisfacer: 'tevredenstellen', prever: 'voorzien', hablar: 'praten, spreken', levantarse: 'opstaan',
    'reírse': 'lachen', irse: 'weggaan',
  },
  fr: {
    'être': 'zijn', avoir: 'hebben', aller: 'gaan', faire: 'doen, maken', venir: 'komen', pouvoir: 'kunnen',
    vouloir: 'willen', devoir: 'moeten', savoir: 'weten', prendre: 'nemen', mettre: 'zetten, leggen', dire: 'zeggen',
    voir: 'zien', partir: 'vertrekken', tenir: '(vast)houden', recevoir: 'ontvangen', appeler: 'roepen, bellen',
    acheter: 'kopen', finir: 'eindigen, afmaken', croire: 'geloven', 'écrire': 'schrijven', vivre: 'leven, wonen',
    'se lever': 'opstaan', "s'inquiéter": 'zich zorgen maken',
  },
  de: {
    sein: 'zijn', haben: 'hebben', werden: 'worden', 'können': 'kunnen', 'müssen': 'moeten', wollen: 'willen',
    'dürfen': 'mogen', sollen: 'moeten (opdracht), zouden', wissen: 'weten', gehen: 'gaan, lopen', kommen: 'komen',
    fahren: 'rijden, gaan (met vervoer)', nehmen: 'nemen', geben: 'geven', sehen: 'zien', lesen: 'lezen',
    sprechen: 'spreken', essen: 'eten', finden: 'vinden', bleiben: 'blijven', denken: 'denken', bringen: 'brengen',
    laufen: 'lopen, rennen', treffen: 'ontmoeten, raken', helfen: 'helpen', schlafen: 'slapen', arbeiten: 'werken',
    anfangen: 'beginnen', aufstehen: 'opstaan',
  },
};
