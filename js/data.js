// ---------- Produtos (para a lista de compras) ----------
// id: [nome, seção, unidade base (g|ml|un), tamanho da embalagem, rótulo da embalagem]
const P={
banana:['Banana','h','un'],mamao:['Mamão papaia','h','un'],mamaof:['Mamão formosa','h','g',1500,'unidade (~1,5 kg)'],
abacaxi:['Abacaxi','h','g',900,'unidade'],pera:['Pera','h','un'],mexerica:['Mexerica','h','un'],
morango:['Morango','h','g',250,'bandeja (250 g)'],manga:['Manga','h','un'],melancia:['Melancia','h','g',2000,'pedaço (~2 kg)'],
carambola:['Carambola','h','un'],kiwi:['Kiwi','h','un'],abacate:['Abacate','h','g',500,'unidade (~500 g)'],
uva:['Uva','h','g',500,'bandeja (500 g)'],melao:['Melão','h','g',1500,'unidade (~1,5 kg)'],pessego:['Pêssego','h','un'],
goiaba:['Goiaba','h','un'],laranja:['Laranja','h','un'],ameixa:['Ameixa vermelha','h','un'],maca:['Maçã','h','un'],
caqui:['Caqui','h','un'],figo:['Figo','h','un'],
alface:['Alface','h','g',200,'pé'],tomate:['Tomate','h','un'],cebola:['Cebola','h','un'],alho:['Alho','h','g',40,'cabeça'],
cebolinha:['Cebolinha','h','g',50,'maço'],manjericao:['Manjericão','h','g',30,'maço'],
brocolis:['Brócolis','h','g',400,'maço'],cenoura:['Cenoura','h','g'],beterraba:['Beterraba','h','g'],
couveflor:['Couve-flor','h','g',600,'unidade'],abobora:['Abóbora','h','g'],abobrinha:['Abobrinha','h','g'],
chuchu:['Chuchu','h','g'],vagem:['Vagem','h','g'],batata:['Batata inglesa','h','g'],batatad:['Batata-doce','h','g'],
mandioca:['Mandioca','h','g'],inhame:['Inhame','h','g'],
patinho:['Patinho (bife ou peça)','c','g'],moida:['Patinho moído','c','g'],lombo:['Lombo de porco','c','g'],
musculo:['Músculo bovino','c','g'],frango:['Peito de frango','c','g'],sobrecoxa:['Sobrecoxa de frango','c','g'],
coxa:['Coxa de frango','c','g'],peixe:['Filé de peixe','c','g'],
ovos:['Ovos','o','un',12,'dúzia'],
leite:['Leite desnatado','l','ml',1000,'caixa de 1 L'],leitezl:['Leite desnatado zero lactose','l','ml',1000,'caixa de 1 L'],
iogz:['Iogurte triplo zero (170 g)','l','un'],iogurte:['Iogurte natural integral','l','g',170,'pote (170 g)'],
mussarela:['Muçarela fatiada','l','g'],mussarelal:['Muçarela light','l','g'],
requeijao:['Requeijão light','l','g',200,'copo (200 g)'],ricota:['Creme de ricota light','l','g',200,'pote (200 g)'],
doceleite:['Doce de leite','m','g',400,'pote (400 g)'],
paoint:['Pão de forma integral','p','g',500,'pacote (500 g)'],paofr:['Pão francês','p','un'],paohamb:['Pão de hambúrguer','p','un',4,'pacote c/ 4'],
rap:['Rap10 / massa de pizza brotinho','p','un',6,'pacote c/ 6'],torrada:['Torrada','p','g',160,'pacote (160 g)'],
massapastel:['Massa de pastel (discos)','p','un',20,'pacote c/ 20'],
aveia:['Aveia em flocos','m','g',500,'pacote (500 g)'],pasta:['Pasta de amendoim','m','g',500,'pote (500 g)'],
arroz:['Arroz','m','g',1000,'pacote (1 kg)'],macarrao:['Macarrão','m','g',500,'pacote (500 g)'],
tapioca:['Goma de tapioca','m','g',500,'pacote (500 g)'],farelo:['Farelo de aveia','m','g',200,'pacote (200 g)'],
granola:['Granola','m','g',500,'pacote (500 g)'],chia:['Semente de chia','m','g',200,'pacote (200 g)'],
cafe:['Café em pó','m','g',500,'pacote (500 g)'],cha:['Chá (sachê)','m','un',10,'caixa c/ 10'],
geleia:['Geleia de frutas','m','g',230,'pote (230 g)'],ameixas:['Ameixa preta seca','m','g',200,'pacote (200 g)'],
milho:['Milho verde em conserva','m','g',170,'lata (170 g drenado)'],extrato:['Extrato de tomate','m','g',140,'sachê (140 g)'],
molhotom:['Molho de tomate','m','g',300,'sachê (300 g)'],ketchup:['Ketchup','m','g',400,'frasco (400 g)'],
azeite:['Azeite de oliva','m','ml',500,'garrafa (500 ml)'],amido:['Amido de milho','m','g',200,'caixa (200 g)'],
acafrao:['Açafrão','t','g'],canela:['Canela em pó','t','g'],oregano:['Orégano','t','g'],
vegcong:['Mix de legumes congelado','f','g',300,'pacote (300 g)'],morangoc:['Morango congelado','f','g',1000,'pacote (1 kg)']
};
const SEC={h:'Hortifrúti',c:'Açougue e peixaria',o:'Ovos',l:'Laticínios e frios',p:'Padaria',m:'Mercearia',f:'Congelados',t:'Temperos'};
const SEC_ORDER='hcolpmft';


// ---------- Preços médios estimados (R$ por kg, por litro ou por unidade) ----------
const PRICE={
banana:.7,mamao:6,mamaof:9,abacaxi:10,pera:2.5,mexerica:1,morango:60,manga:3,melancia:3,carambola:2,kiwi:3,abacate:10,uva:18,melao:7,pessego:3.5,goiaba:1.8,laranja:.8,ameixa:1.3,maca:1.8,caqui:2.5,figo:3.5,
alface:20,tomate:1,cebola:.7,alho:40,cebolinha:60,manjericao:130,brocolis:20,cenoura:5,beterraba:6,couveflor:13,abobora:5,abobrinha:7,chuchu:5,vagem:14,batata:6,batatad:6,mandioca:7,inhame:9,
patinho:50,moida:45,lombo:28,musculo:36,frango:22,sobrecoxa:16,coxa:14,peixe:50,
ovos:1,leite:5,leitezl:6.5,iogz:4.5,iogurte:28,mussarela:50,mussarelal:60,requeijao:50,ricota:55,doceleite:30,
paoint:20,paofr:.9,paohamb:2,rap:2,torrada:50,massapastel:.5,
aveia:20,pasta:45,arroz:6,macarrao:10,tapioca:16,farelo:35,granola:40,chia:50,cafe:60,cha:.5,geleia:50,ameixas:80,milho:30,extrato:25,molhotom:10,ketchup:25,azeite:70,amido:20,acafrao:150,canela:150,oregano:150,vegcong:30,morangoc:35
};

// ---------- Peso médio por unidade (g) e unidade padrão de preço ----------
const UW={banana:120,mamao:400,pera:180,mexerica:150,manga:350,carambola:150,kiwi:90,pessego:150,goiaba:180,laranja:200,ameixa:60,maca:150,caqui:150,figo:70,tomate:120,cebola:130,ovos:55,paofr:50,paohamb:60};
const DU={banana:'kg',pera:'kg',mexerica:'kg',laranja:'kg',maca:'kg',caqui:'kg',goiaba:'kg',pessego:'kg',tomate:'kg',cebola:'kg',kiwi:'kg',ameixa:'kg',ovos:'dz',paofr:'kg'};

// ---------- Tarefas de preparo ----------
// eq: equipamento (boca, forno, pressao, air, none) · pr/ck/fn: [min base, min por kg (ou por 10 un)]
// pr = preparo ativo · ck = cozimento (passivo, a não ser que act) · fn = finalização ativa
// keep: dias na geladeira · frz: congela bem · yld: rendimento cozido/cru · byp: uma tarefa por alimento
const TK={
arroz:{n:'Arroz',eq:'boca',pr:[3,2],ck:[22,6],fn:[2,0],yld:2.55,keep:4,frz:1,how:x=>[`Lave ${x.qs} de arroz e refogue com azeite e alho.`,`Junte ${x.w} de água quente e sal. Cozinhe tampado em fogo baixo.`,'Solte com um garfo e deixe esfriar destampado.']},
arrozcen:{n:'Arroz com cenoura e açafrão',eq:'boca',pr:[6,3],ck:[22,6],fn:[2,0],yld:2.55,keep:4,frz:1,how:x=>[`Rale a cenoura e refogue com cebola, alho, açafrão e azeite. Junte ${x.qs} de arroz.`,`Junte ${x.w} de água quente e sal. Cozinhe tampado em fogo baixo.`,'Solte com um garfo e deixe esfriar.']},
macarrao:{n:'Macarrão',eq:'boca',pr:[2,0],ck:[20,6],fn:[2,0],yld:2.3,keep:3,frz:1,how:x=>['Ponha bastante água com sal para ferver (cerca de 1 L para cada 100 g).',`Cozinhe ${x.qs} de macarrão 1 minuto a menos que o indicado na embalagem.`,'Escorra, misture um fio de azeite e espalhe para esfriar.']},
batata:{n:'Batata cozida',eq:'boca',pr:[4,8],ck:[25,5],fn:[2,0],yld:1,keep:4,frz:0,how:x=>[`Descasque e corte em cubos médios ${x.qs} de batata.`,'Cozinhe em água com sal até o garfo entrar fácil.','Escorra e deixe esfriar.']},
pure:{n:'Purê de batata',eq:'boca',pr:[4,8],ck:[25,5],fn:[6,4],yld:1.3,keep:4,frz:1,how:x=>[`Descasque e corte ${x.qs} de batata.`,'Cozinhe em água com sal até ficar bem macia.','Escorra e amasse ainda quente com o leite e o azeite. Acerte o sal.']},
batataAssada:{n:'Batata assada',eq:'forno',pr:[5,8],ck:[40,5],fn:[2,0],yld:.8,keep:4,frz:0,how:x=>[`Corte ${x.qs} de batata em cubos e tempere com azeite, sal e páprica.`,'Asse a 220 °C, virando na metade.','Deixe esfriar.']},
batatad:{n:'Batata-doce',eq:'boca',pr:[4,6],ck:[30,5],fn:[2,0],yld:1,keep:4,frz:1,how:x=>[`Descasque e corte ${x.qs} de batata-doce em rodelas grossas.`,'Cozinhe em água com sal até ficar macia, sem desmanchar.','Escorra e deixe esfriar.']},
mandioca:{n:'Mandioca',eq:'pressao',pr:[6,10],ck:[25,0],fn:[2,0],yld:1,keep:4,frz:1,how:x=>[`Descasque ${x.qs} de mandioca, corte em pedaços e tire o fio do meio.`,'Cozinhe na pressão por 20 minutos depois de pegar pressão.','Escorra e deixe esfriar.']},
inhame:{n:'Inhame',eq:'boca',pr:[5,8],ck:[25,4],fn:[2,0],yld:1,keep:4,frz:1,how:x=>[`Descasque e pique ${x.qs} de inhame.`,'Cozinhe em água com sal até ficar macio.','Escorra e deixe esfriar.']},
patinhoCozido:{n:'Patinho cozido',eq:'pressao',pr:[6,6],ck:[35,5],fn:[3,3],yld:.7,keep:4,frz:1,how:x=>[`Corte ${x.qs} de patinho em cubos e tempere com alho, cebola e sal.`,'Sele rapidamente e cozinhe na pressão por 25 minutos com um pouco de água.','Abra, reduza o caldo e deixe esfriar.']},
lombo:{n:'Lombo assado',eq:'forno',pr:[6,3],ck:[60,10],fn:[5,4],yld:.75,keep:4,frz:1,how:x=>[`Tempere ${x.qs} de lombo com alho, limão, sal e ervas.`,'Asse coberto com papel-alumínio a 200 °C. Descubra nos últimos 15 minutos para dourar.','Descanse 5 minutos e fatie.']},
assado:{n:'Frango assado',eq:'forno',pr:[5,3],ck:[45,5],fn:[3,3],yld:.6,keep:3,frz:1,how:x=>[`Tempere ${x.qs} de ${x.pn.toLowerCase()} com alho, limão, páprica e sal.`,'Asse a 200 °C até dourar.','Tire a pele nas porções “sem pele” e deixe esfriar.']},
coxaCozida:{n:'Coxa de frango cozida',eq:'boca',pr:[4,3],ck:[35,0],fn:[3,3],yld:.6,keep:3,frz:1,how:x=>[`Tire a pele de ${x.qs} de coxa e tempere.`,'Cozinhe em panela tampada com tomate, cebola e um pouco de água.','Reduza o molho e deixe esfriar.']},
peixe:{n:'Peixe grelhado',eq:'air',pr:[5,4],ck:[15,6],fn:[1,0],yld:.78,keep:2,frz:1,how:x=>[`Tempere ${x.qs} de filé de peixe com limão, sal e ervas.`,'Asse a 200 °C, em levas, por 12 a 15 minutos.','Deixe esfriar.']},
musculo:{n:'Músculo cozido',eq:'pressao',pr:[6,5],ck:[45,5],fn:[3,3],yld:.68,keep:4,frz:1,how:x=>[`Corte ${x.qs} de músculo em pedaços e tempere.`,'Sele e cozinhe na pressão por 35 minutos.','Reduza o caldo e deixe esfriar.']},
frangoDesf:{n:'Frango desfiado',eq:'pressao',pr:[3,3],ck:[20,3],fn:[5,8],yld:.75,keep:3,frz:1,how:x=>[`Corte ${x.qs} de peito de frango em pedaços e tempere com alho, cebola e sal.`,'Cozinhe na pressão por 15 minutos depois de pegar pressão.','Escorra (guarde 1 xícara do caldo) e desfie: com a panela fechada, chacoalhe bem.']},
fricasse:{n:'Fricassé de frango light',eq:'forno',after:['frangoDesf'],pr:[20,10],ck:[15,0],fn:[3,0],keep:3,frz:1,how:x=>['Cozinhe a couve-flor, bata com milho e creme de ricota e engrosse com o amido. Refogue cebola e alho, junte frango desfiado e milho, e misture ao creme.','Cubra com muçarela e gratine a 200 °C.','Deixe esfriar e porcione.']},
strogonoff:{n:'Strogonoff light',eq:'boca',act:1,pr:[6,6],ck:[18,4],fn:[3,0],keep:3,frz:0,how:x=>[`Corte ${x.qs} de frango em cubos. Pique cebola e alho.`,'Refogue, doure o frango e junte o extrato de tomate (mexendo).','Desligue o fogo e misture o iogurte.']},
grelhado:{n:'Patinho grelhado',eq:'boca',act:1,pr:[3,2],ck:[10,10],fn:[1,0],yld:.75,keep:3,frz:1,how:x=>[`Tempere os bifes (${x.qs}) com sal e alho.`,'Grelhe em frigideira bem quente, poucos de cada vez.','Deixe esfriar.']},
moida:{n:'Carne moída',eq:'boca',act:1,pr:[2,1],ck:[15,5],fn:[1,0],yld:.75,keep:3,frz:1,how:x=>['Pique cebola e alho.',`Refogue ${x.qs} de carne moída até secar a água e dourar. Tempere.`,'Deixe esfriar.']},
vapor:{n:'No vapor',byp:1,eq:'boca',pr:[5,6],ck:[10,3],fn:[2,0],keep:4,frz:1,how:x=>[`Corte ${x.qs} de ${x.pn.toLowerCase()} em pedaços.`,'Cozinhe no vapor até ficar al dente.','Passe em água gelada para manter a cor e escorra bem.']},
legCoz:{n:'Cozido',byp:1,eq:'boca',pr:[5,8],ck:[15,3],fn:[1,0],keep:4,frz:1,how:x=>[`Descasque e corte ${x.qs} de ${x.pn.toLowerCase()}.`,'Cozinhe em água com sal até ficar macio, sem desmanchar.','Escorra.']},
beterraba:{n:'Beterraba',eq:'pressao',pr:[2,1],ck:[20,0],fn:[5,8],keep:5,frz:0,how:x=>[`Lave ${x.qs} de beterraba, com casca.`,'Cozinhe na pressão por 15 minutos.','Descasque ainda morna e rale.']},
congelado:{n:'Mix de legumes congelado',eq:'boca',pr:[1,0],ck:[8,2],fn:[1,0],keep:3,frz:1,how:x=>['Ferva um pouco de água.',`Cozinhe ${x.qs} de legumes congelados por 5 a 6 minutos.`,'Escorra bem.']},
salada:{n:'Folhas da salada',eq:'none',pr:[10,10],keep:5,frz:0,how:x=>[`Higienize a alface (${x.qs}): 10 minutos em água com hipoclorito, enxágue, seque bem e guarde em pote com papel-toalha. Tomate e cebola: corte no dia.`]},
ovos:{n:'Ovos cozidos',eq:'boca',pr:[1,0],ck:[13,0],fn:[3,2],keep:5,frz:0,how:x=>[`Coloque ${x.qs} ovos em água fria.`,'Cozinhe por 10 minutos depois de ferver.','Choque em água gelada e guarde com casca.']},
hamb:{n:'Hambúrgueres (moldar)',eq:'none',pr:[8,15],keep:2,frz:1,how:x=>[`Tempere ${x.qs} de carne moída e modele os hambúrgueres. Separe com plástico e congele. No dia, grelhe 4 minutos de cada lado.`]},
pastel:{n:'Mini pastéis (montar)',eq:'none',pr:[5,12],keep:2,frz:1,how:x=>[`Recheie ${x.qs} massas, feche com um garfo e congele cruas. No dia: airfryer a 200 °C por 10 a 12 minutos.`]},
escond:{n:'Escondidinho (montar)',eq:'forno',after:['pure','frangoDesf','moida'],pr:[8,0],ck:[20,0],fn:[1,0],keep:3,frz:1,how:x=>['Monte nos potes: frango ou carne, requeijão, purê por cima e muçarela.','Gratine a 200 °C (ou congele cru e asse no dia).','Deixe esfriar.']},
protGen:{n:'Proteína trocada',byp:1,eq:'forno',pr:[5,4],ck:[35,5],fn:[2,0],keep:3,frz:1,how:x=>[`Tempere ${x.qs} de ${x.pn.toLowerCase()}.`,'Asse a 200 °C (ou prepare como preferir).','Deixe esfriar.']},
carbGen:{n:'Carboidrato trocado',byp:1,eq:'boca',pr:[4,5],ck:[25,4],fn:[2,0],keep:4,frz:1,how:x=>[`Prepare ${x.qs} de ${x.pn.toLowerCase()}.`,'Cozinhe até o ponto.','Deixe esfriar.']},
vegGen:{n:'Legume trocado',byp:1,eq:'boca',pr:[5,6],ck:[12,3],fn:[1,0],keep:4,frz:1,how:x=>[`Corte ${x.qs} de ${x.pn.toLowerCase()}.`,'Cozinhe no vapor até ficar al dente.','Escorra bem.']}
};
const GEN_TASK={4:'protGen',5:'carbGen',3:'vegGen'};
