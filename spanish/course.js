/* Course content. Each lesson line is  Spanish|other accepted answers = English.
   In tips, [square brackets] become tappable Spanish. The Spanish text is the
   key progress is saved under, so rewording a line resets that one item. */
const UNITS = [
{ name:'First words', es:'Primeras palabras', can:'greet someone, say who you are, and rescue a conversation when you get lost', lessons:[
 { name:'Say hello', tip:['Spanish has five vowel sounds and they never change. <b>a</b> as in father, <b>e</b> as in bet, <b>i</b> as in see, <b>o</b> as in more, <b>u</b> as in moon. Get these right and you will be understood from day one.','The letter h is always silent, so [hola] starts with the o. Questions open with ¿ and exclamations with ¡.'],
  items:`Hola = Hello
Buenos días = Good morning
Buenas tardes = Good afternoon
Buenas noches = Good evening, good night
¿Cómo estás? = How are you? (to a friend)
Bien, gracias = Fine, thanks
¿Y tú? = And you? (to a friend)` },
 { name:'Say who you are', tip:['The verb ending tells you who is speaking, so Spanish usually drops the word for I. [Soy Ana] already means “I am Ana”. You do not need [yo].','[Me llamo Ana] is literally “I call myself Ana”. Learn it as one chunk and do not take it apart yet.'],
  items:`Me llamo Ana = My name is Ana
¿Cómo te llamas? = What is your name? (to a friend)
Mucho gusto = Nice to meet you
Soy Ana|Yo soy Ana = I am Ana
¿De dónde eres?|¿De dónde eres tú? = Where are you from? (to a friend)
Soy de Chicago|Yo soy de Chicago = I am from Chicago
Soy estudiante|Yo soy estudiante = I am a student` },
 { name:'Rescue phrases', tip:['These lines keep a conversation in Spanish when you are lost. Real beginners use them all day, so learn them before any grammar.','Four sounds to copy: [ll] and [y] are like the y in yes, [ñ] is like ny in canyon, [j] is a breathy h, and [rr] is a tapped, rolled r: [perro].'],
  items:`Por favor = Please
Gracias = Thank you
De nada = You're welcome
Perdón = Sorry, excuse me
No entiendo|Yo no entiendo = I don't understand
Más despacio, por favor = Slower, please
¿Cómo se dice esto? = How do you say this?
Hasta luego = See you later
Adiós = Goodbye` } ],
 scene:{ name:'The blue door', intro:'Nina has just arrived in Puebla, Mexico, with an old photograph. Mateo runs the guesthouse.', lines:`Nina: ¡Hola! Buenas tardes. = Hello! Good afternoon.
Mateo: Buenas tardes. ¿Cómo te llamas? = Good afternoon. What is your name?
Nina: Me llamo Nina. ¿Y tú? = My name is Nina. And you?
Mateo: Soy Mateo. Mucho gusto. ¿De dónde eres? = I am Mateo. Nice to meet you. Where are you from?
Nina: Soy de Chicago. = I am from Chicago.
Mateo: ¡Bienvenida a Puebla! = Welcome to Puebla!
Nina: Perdón, no entiendo. Más despacio, por favor. = Sorry, I don't understand. Slower, please.
Mateo: Bienvenida a Puebla. = Welcome to Puebla.
Nina: ¡Ah! Muchas gracias. = Ah! Thank you very much.`,
  qs:[['Where is Nina from?','Chicago','Puebla','Madrid'],['What time of day is it?','Afternoon','Morning','Late at night'],['What does Nina ask Mateo to do?','Speak more slowly','Speak English','Carry her bag']] } },

{ name:'People and family', es:'La gente', can:'introduce your family and describe people', lessons:[
 { name:'El and la', tip:['Every noun is masculine or feminine. Most words ending in -o take [el], most ending in -a take [la]. Always learn the noun together with its little word, as if it were one word.','For more than one, add -s, or -es after a consonant: [los libros], [las mujeres].'],
  items:`el hombre = the man
la mujer = the woman
el niño = the boy
la niña = the girl
el amigo = the friend (male)
la casa = the house
el libro = the book
los libros = the books` },
 { name:'Soy, eres, es', tip:['[Ser] means “to be” for what something <b>is</b>: name, job, origin, character. [soy] I am, [eres] you are, [es] he, she or it is, [somos] we are, [son] they are.','Jobs take no word for “a”: [Ella es doctora].'],
  items:`Ella es doctora = She is a doctor
Él es mi hermano = He is my brother
Eres muy amable|Tú eres muy amable = You are very kind (to a friend)
Somos amigos|Nosotros somos amigos = We are friends
Ellos son mexicanos = They are Mexican
¿Quién es? = Who is it?
No es mi casa = It is not my house` },
 { name:'My family', tip:['Describing words come after the noun and match it: [un hermano alto], [una hermana alta].','[mi] is my, [tu] is your, [su] is his, her or their. Add -s for more than one: [mis padres].'],
  items:`la familia = the family
la madre = the mother
el padre = the father
la hermana = the sister
la abuela = the grandmother
Mi hermano es alto = My brother is tall
La casa es grande = The house is big
Mis padres son simpáticos = My parents are nice` } ],
 scene:{ name:'The photograph', intro:'At breakfast Nina shows Mateo why she came.', lines:`Nina: Es mi abuela. Se llama Rosa. = It's my grandmother. Her name is Rosa.
Mateo: ¿Y quién es la mujer alta? = And who is the tall woman?
Nina: Es Carmen. Son muy buenas amigas. = It's Carmen. They are very good friends.
Mateo: La casa es muy bonita. ¡Y la pared es increíble! = The house is very pretty. And the wall is incredible!
Nina: Sí, pero falta un azulejo. = Yes, but one tile is missing.
Mateo: ¿Dónde está el azulejo? = Where is the tile?
Nina: No sé. = I don't know.
Mateo: Eres muy curiosa, Nina. = You are very curious, Nina.`,
  qs:[['Who is Rosa?',"Nina's grandmother","Nina's sister","Mateo's mother"],['How is Carmen described?','Tall','Young','A doctor'],['What is missing?','A tile','A book','A door']] } },

{ name:'At the café', es:'En el café', can:'order food, ask for the price and pay', lessons:[
 { name:'Numbers to ten', tip:['Say these aloud in order, then backwards, then your phone number one digit at a time. Speed matters more than theory with numbers.','[uno] shortens to [un] before a masculine noun: [un café], [una mesa].'],
  items:`uno = one
dos = two
tres = three
cuatro = four
cinco = five
seis = six
siete = seven
ocho = eight
nueve = nine
diez = ten` },
 { name:'Order something', tip:['[Quiero] is “I want” and is fine in a café with [por favor]. [Quisiera] is “I would like”, softer and more polite.','Staff will usually call you [usted], the polite “you”. It uses the same verb form as he and she: [¿Quiere algo más?]'],
  items:`Quiero un café|Quiero un café, por favor = I want a coffee
Quisiera una mesa para dos = I would like a table for two
¿Quiere algo más? = Do you want anything else? (polite)
La cuenta, por favor = The bill, please
el agua = the water
el pan = the bread
la leche = the milk
con azúcar = with sugar
sin azúcar = without sugar` },
 { name:'How much is it?', tip:['[¿Cuánto cuesta?] for one thing, [¿Cuánto cuestan?] for several.','Tens to recognise: [veinte] 20, [treinta] 30, [cuarenta] 40, [cincuenta] 50, [cien] 100. Join them with y: [treinta y dos] 32.'],
  items:`¿Cuánto cuesta? = How much does it cost?
Cuesta veinte pesos = It costs twenty pesos
Es muy caro = It is very expensive
Es barato = It is cheap
la tarjeta = the card
el efectivo = the cash
Aquí tiene = Here you are (polite)
cien = one hundred` } ],
 scene:{ name:'Two sweet rolls', intro:'Nina takes the photo to the café on the square.', lines:`Mesera: Buenos días. ¿Qué quiere tomar? = Good morning. What would you like to drink?
Nina: Quiero un café con leche, por favor. = I want a coffee with milk, please.
Mesera: ¿Quiere algo más? = Do you want anything else?
Nina: Sí, quisiera dos panes dulces. = Yes, I would like two sweet rolls.
Nina: ¿Cuánto cuesta todo? = How much is everything?
Mesera: Cuesta cien pesos. = It costs one hundred pesos.
Nina: Aquí tiene. Perdón, ¿conoce esta casa? = Here you are. Excuse me, do you know this house?
Mesera: ¡Sí! Es la casa de doña Carmen. = Yes! It is Doña Carmen's house.`,
  qs:[['What does Nina drink?','Coffee with milk','Water','Hot chocolate'],['How much does she pay?','100 pesos','20 pesos','50 pesos'],['What does the waitress know?','Whose house is in the photo','Where the tile is','Who Nina is']] } },

{ name:'Finding your way', es:'¿Dónde está?', can:'ask for directions, follow the answer and say how you feel', lessons:[
 { name:'Where is it?', tip:['Spanish has a second “to be”: [estar], for where something is and how it is right now. [estoy] I am, [estás] you are, [está] he, she or it is, [estamos] we are, [están] they are.','Location is always [estar], even for a building that never moves: [El hotel está cerca].'],
  items:`¿Dónde está el baño? = Where is the bathroom?
Estoy aquí|Yo estoy aquí = I am here
Está cerca = It is near
Está lejos = It is far
la calle = the street
la estación = the station
El hotel está allí = The hotel is there` },
 { name:'Left, right, straight on', tip:['Careful with one pair: [a la derecha] is “to the right”, [derecho] is “straight ahead”. In Spain people say [todo recto] instead.','You only need to catch two or three words of an answer: the direction, the number of streets, and a landmark.'],
  items:`a la derecha = to the right
a la izquierda = to the left
todo derecho|todo recto|derecho|recto = straight ahead
en la esquina = on the corner
al lado del banco = next to the bank
enfrente de la iglesia = across from the church
Estoy perdido|Estoy perdida = I am lost` },
 { name:'How you feel', tip:['Feelings change, so they take [estar]. A man says [estoy cansado], a woman says [estoy cansada].','Compare: [Es aburrido] he is boring, [Está aburrido] he is bored. [Ser] is what you are, [estar] is how you are.'],
  items:`Estoy cansado|Estoy cansada = I am tired
Estoy feliz = I am happy
Estoy enfermo|Estoy enferma = I am ill
¿Estás bien? = Are you OK? (to a friend)
Está cerrado = It is closed
Está abierto = It is open
Estamos listos|Estamos listas = We are ready` } ],
 scene:{ name:'Turn at the church', intro:'Nina asks an older man on the street.', lines:`Nina: Perdón, señor. ¿Dónde está la casa de doña Carmen? = Excuse me, sir. Where is Doña Carmen's house?
Señor: No está lejos. Está cerca de la iglesia. = It's not far. It's near the church.
Nina: ¿A la derecha o a la izquierda? = To the right or to the left?
Señor: A la izquierda, y luego todo derecho. = To the left, and then straight ahead.
Nina: Gracias. Estoy un poco cansada. = Thank you. I am a little tired.
Señor: La casa tiene una puerta azul. = The house has a blue door.
Nina: ¡Aquí está! Pero está cerrada. = Here it is! But it is closed.`,
  qs:[['What is the house near?','The church','The station','The bank'],['Which way first?','Left','Right','Straight ahead'],['What does Nina find?','A closed blue door','An open café','The missing tile']] } },

{ name:'What you do', es:'Hablar y trabajar', can:'talk about your work, your languages and your day, and ask questions back', lessons:[
 { name:'I speak, you speak', tip:['Most Spanish verbs end in -ar. Take off -ar and add <b>-o</b> for I, <b>-as</b> for you, <b>-a</b> for he, she and polite you. [hablar]: [hablo], [hablas], [habla].','One pattern, hundreds of verbs: [trabajar], [estudiar], [comprar], [escuchar], [cocinar].'],
  items:`Hablo un poco de español|Yo hablo un poco de español = I speak a little Spanish
¿Hablas inglés?|¿Tú hablas inglés? = Do you speak English? (to a friend)
Trabajo en una oficina|Yo trabajo en una oficina = I work in an office
Ella estudia español = She studies Spanish
Escucho música|Yo escucho música = I listen to music
No hablo francés|Yo no hablo francés = I don't speak French
¿Qué estudias? = What do you study? (to a friend)` },
 { name:'We and they', tip:['For we, add <b>-amos</b>. For they, and for “you all” in Latin America, add <b>-an</b>: [hablamos], [hablan].','In Spain, friends say [vosotros habláis] for “you all”. You only need to recognise it.'],
  items:`Hablamos español en casa|Nosotros hablamos español en casa = We speak Spanish at home
Ellos trabajan mucho = They work a lot
Compramos pan|Nosotros compramos pan = We buy bread
Mis amigos cocinan bien = My friends cook well
¿Ustedes viajan mucho? = Do you all travel a lot?
el trabajo = the job, the work
la escuela = the school` },
 { name:'Question words', tip:['Question words carry an accent: [qué], [quién], [cuándo], [dónde], [cómo]. They sound the same; the accent only marks the question.','[¿Por qué?] in two words asks why. [porque] in one word answers because.'],
  items:`¿Qué es esto? = What is this?
¿Quién habla? = Who is speaking?
¿Cuándo trabajas? = When do you work? (to a friend)
¿Por qué estudias español? = Why do you study Spanish? (to a friend)
porque me gusta = because I like it
¿Dónde trabajas? = Where do you work? (to a friend)
¿Cuántos son? = How many are there?` } ],
 scene:{ name:'The neighbour', intro:'A man with clay on his hands stops at the blue door.', lines:`Luis: Hola. ¿Buscas a doña Carmen? = Hi. Are you looking for Doña Carmen?
Nina: Sí. ¿Hablas inglés? = Yes. Do you speak English?
Luis: Un poco, pero practicamos español, ¿no? = A little, but we're practising Spanish, right?
Nina: Claro. ¿Quién eres? = Of course. Who are you?
Luis: Soy Luis. Trabajo en un taller de azulejos. = I'm Luis. I work in a tile workshop.
Nina: ¿Y dónde está Carmen? = And where is Carmen?
Luis: Ahora trabaja en Cholula. Enseña en una escuela. = She works in Cholula now. She teaches at a school.
Nina: ¿Por qué está la casa cerrada? = Why is the house closed?
Luis: Porque ella viaja mucho. = Because she travels a lot.`,
  qs:[['What does Luis do?','He works in a tile workshop','He teaches at a school','He runs a guesthouse'],['Where does Carmen work now?','In Cholula','In Chicago','At the café'],['Which language does Luis suggest?','Spanish','English','Both']] } },

{ name:'Food and tastes', es:'Comer y vivir', can:'say what you eat, where you live and what you like', lessons:[
 { name:'Eat, drink, live', tip:['Verbs in -er and -ir share most endings: <b>-o, -es, -e, -en</b>. [comer]: [como], [comes], [come]. [vivir]: [vivo], [vives], [vive].','Only “we” differs: [comemos] but [vivimos].'],
  items:`Vivo en un apartamento|Yo vivo en un apartamento = I live in an apartment
¿Dónde vives? = Where do you live? (to a friend)
Como en casa|Yo como en casa = I eat at home
Bebo mucha agua|Yo bebo mucha agua = I drink a lot of water
Leo por la noche = I read at night
Aprendo español|Yo aprendo español = I am learning Spanish
Escribimos un mensaje = We are writing a message` },
 { name:'On the menu', tip:['Two sentences worth more than any menu vocabulary: [¿Qué me recomienda?] and [¿Qué lleva este plato?] (what is in this dish).','For diets: [Soy vegetariano] or [vegetariana], and [sin carne] for without meat.'],
  items:`el desayuno = the breakfast
la cena = the dinner
el pollo = the chicken
la carne = the meat
la fruta = the fruit
las verduras = the vegetables
sin carne = without meat
¿Qué me recomienda? = What do you recommend? (polite)` },
 { name:'I like it', tip:['[Me gusta] is really “it pleases me”, so the verb matches the thing you like: [me gusta el café], but [me gustan los perros].','Change the first word for other people: [te gusta] you like, [le gusta] he or she likes, [nos gusta] we like.'],
  items:`Me gusta el café = I like coffee
Me gustan los perros = I like dogs
No me gusta = I don't like it
¿Te gusta la música? = Do you like music? (to a friend)
Me gusta cocinar = I like to cook
Me encanta = I love it (a thing)
A ella le gusta bailar|Le gusta bailar = She likes to dance` } ],
 scene:{ name:'Mole for two', intro:'Luis takes Nina to eat.', lines:`Luis: ¿Te gusta el mole? = Do you like mole?
Nina: Me encanta. Mi abuela cocina mole también. = I love it. My grandmother cooks mole too.
Luis: ¿Dónde vive tu abuela? = Where does your grandmother live?
Nina: Vive con mi familia en Chicago. Lee mucho y escribe cartas. = She lives with my family in Chicago. She reads a lot and writes letters.
Luis: ¿Escribe cartas a Carmen? = Does she write letters to Carmen?
Nina: No. No hablan. No sé por qué. = No. They don't talk. I don't know why.
Luis: Qué triste. ¿Quieres postre? = How sad. Do you want dessert?
Nina: ¡Sí! Me gustan los postres mexicanos. = Yes! I like Mexican desserts.`,
  qs:[['What does Nina love?','Mole','Coffee','Dogs'],['What does Rosa do a lot?','Read','Travel','Dance'],['What is the mystery?','Rosa and Carmen do not talk','Rosa cannot cook','Luis knows Rosa']] } },

{ name:'Plans', es:'Tener e ir', can:'say your age, what you need to do, and what you are going to do', lessons:[
 { name:'To have, in odd places', tip:['Spanish <b>has</b> age, hunger, thirst and cold where English <b>is</b>: [Tengo hambre] is “I have hunger”.','[Tengo que] plus a verb means “I have to”: [Tengo que trabajar].'],
  items:`Tengo dos hermanos|Yo tengo dos hermanos = I have two brothers
¿Cuántos años tienes? = How old are you? (to a friend)
Tengo treinta años = I am thirty years old
Tengo hambre = I am hungry
Tengo sed = I am thirsty
Tengo frío = I am cold
Tengo que trabajar = I have to work
¿Tienes tiempo? = Do you have time? (to a friend)` },
 { name:'Going places', tip:['[ir] is irregular and used constantly: [voy], [vas], [va], [vamos], [van].','[a] plus [el] always melts into [al]: [voy al mercado], but [voy a la playa].'],
  items:`Voy al mercado = I am going to the market
¿Adónde vas?|¿A dónde vas? = Where are you going? (to a friend)
Vamos a la playa = We are going to the beach
Ellos van en autobús|Van en autobús = They are going by bus
Voy a pie = I am going on foot
el tren = the train
el avión = the airplane` },
 { name:'The easy future', tip:['You can talk about the future today: [voy a] plus any verb. [Voy a comer] I am going to eat. [Vamos a salir] we are going to go out.','Learn it with time words: [hoy], [mañana], [esta noche], [la semana que viene].'],
  items:`Voy a comer = I am going to eat
¿Qué vas a hacer mañana? = What are you going to do tomorrow? (to a friend)
Vamos a ver una película = We are going to see a movie
No voy a trabajar hoy|Hoy no voy a trabajar = I am not going to work today
esta noche = tonight
la semana que viene|la próxima semana = next week
Va a llover = It is going to rain` } ],
 scene:{ name:'The road to Cholula', intro:'Luis has a plan.', lines:`Luis: Carmen está en Cholula. ¿Vamos mañana? = Carmen is in Cholula. Shall we go tomorrow?
Nina: ¿Está lejos? = Is it far?
Luis: No. Vamos en autobús. ¿Tienes tiempo? = No. We'll go by bus. Do you have time?
Nina: Tengo todo el día. ¿Qué vamos a hacer allí? = I have all day. What are we going to do there?
Luis: Vamos a hablar con ella. = We are going to talk with her.
Nina: Tengo miedo, Luis. = I'm scared, Luis.
Luis: No pasa nada. Voy contigo. = It's all right. I'm going with you.
Nina: Bueno. Pero ahora tengo hambre. = OK. But now I'm hungry.`,
  qs:[['How will they travel?','By bus','By train','On foot'],['When are they going?','Tomorrow','Tonight','Next week'],['How does Nina feel about it?','Scared','Tired','Bored']] } },

{ name:'Time and routine', es:'La hora y el día', can:'tell the time, make an appointment and describe your day', lessons:[
 { name:'What time is it?', tip:['One o’clock is singular: [Es la una]. Every other hour is plural: [Son las tres].','Add [y cuarto] for quarter past, [y media] for half past. [¿A qué hora?] asks at what time.'],
  items:`¿Qué hora es? = What time is it?
Son las tres = It is three o'clock
Es la una = It is one o'clock
Son las ocho y media = It is half past eight
a las nueve y cuarto = at quarter past nine
¿A qué hora abre? = What time does it open?
de la mañana = in the morning (after a time)` },
 { name:'Days of the week', tip:['Days are not capitalised, and [el lunes] means “on Monday”. No word for “on” is needed.','Make it plural for every week: [los lunes] is “on Mondays”.'],
  items:`el lunes = on Monday
el martes = on Tuesday
el miércoles = on Wednesday
el jueves = on Thursday
el viernes = on Friday
el sábado = on Saturday
el domingo = on Sunday
el fin de semana = the weekend` },
 { name:'My day', tip:['Things you do to yourself carry a small extra word: [me levanto] I get (myself) up, [te levantas] you get up, [se levanta] he or she gets up.','You have known one of these since lesson two: [me llamo].'],
  items:`Me levanto a las siete = I get up at seven
Me ducho por la mañana = I shower in the morning
Me acuesto tarde = I go to bed late
siempre = always
a veces = sometimes
nunca = never
todos los días = every day
¿A qué hora te levantas? = What time do you get up? (to a friend)` } ],
 scene:{ name:'The missed bus', intro:'Morning at the bus station. Someone overslept.', lines:`Nina: Buenos días. ¿A qué hora sale el autobús a Cholula? = Good morning. What time does the bus to Cholula leave?
Empleado: Sale a las nueve y cuarto. = It leaves at quarter past nine.
Nina: ¿Y qué hora es? = And what time is it?
Empleado: Son las nueve y media. = It is half past nine.
Nina: ¡Ay, no! Siempre me levanto temprano, pero hoy no. = Oh no! I always get up early, but not today.
Empleado: El próximo autobús sale a las diez. = The next bus leaves at ten.
Luis: Tenemos media hora. ¿Un café? = We have half an hour. A coffee?
Nina: Siempre tienes buenas ideas. = You always have good ideas.`,
  qs:[['What time is it at the station?','9:30','9:15','10:00'],['When is the next bus?','10:00','9:30','9:15'],['What do they do meanwhile?','Have a coffee','Walk to Cholula','Go back to bed']] } },

{ name:'Shopping and help', es:'De compras', can:'shop for clothes, ask for help and talk about “it” and “them”', lessons:[
 { name:'Can I? Could you?', tip:['[poder] is “can”: [puedo], [puedes], [puede], [podemos], [pueden]. Put any verb straight after it: [¿Puedo pagar?]','[Hay] is both “there is” and “there are”. [¿Hay un banco aquí?] is one of the most useful questions in the language.'],
  items:`¿Puedo pagar con tarjeta? = Can I pay by card?
¿Puede ayudarme?|¿Me puede ayudar? = Can you help me? (polite)
¿Puedes repetir? = Can you repeat? (to a friend)
No puedo ir|Yo no puedo ir = I can't go
Necesito un taxi|Yo necesito un taxi = I need a taxi
¿Hay un banco aquí? = Is there a bank here?
No hay problema = There is no problem` },
 { name:'Clothes and colours', tip:['Colours follow the noun and usually agree: [la camisa blanca], [los zapatos negros]. [azul] and [verde] only change for plural.','Compare with [más] and [menos]: [más grande] bigger, [menos caro] less expensive.'],
  items:`la camisa = the shirt
los zapatos = the shoes
la camisa blanca = the white shirt
los zapatos negros = the black shoes
rojo = red
azul = blue
verde = green
¿Tiene uno más grande? = Do you have a bigger one? (polite)
¿Me lo puedo probar?|¿Puedo probármelo? = Can I try it on?` },
 { name:'It, him, her, them', tip:['The little word for “it” goes <b>before</b> the verb: [lo quiero] I want it. Use [lo] for masculine, [la] for feminine, [los] and [las] for them.','Same place for people: [te llamo] I call you, [me ayudas] you help me.'],
  items:`Lo quiero|La quiero = I want it
No lo sé|No sé = I don't know (it)
Me lo llevo|Me la llevo = I'll take it (in a shop)
Te llamo mañana|Mañana te llamo = I'll call you tomorrow
¿Me ayudas? = Will you help me? (to a friend)
No los veo|No las veo = I don't see them
Te quiero = I love you (family, friends, partner)` } ],
 scene:{ name:'Blue flowers', intro:'Nina does not want to arrive empty-handed.', lines:`Nina: Necesito un regalo para Carmen. = I need a present for Carmen.
Vendedora: Buenos días. ¿Le puedo ayudar? = Good morning. Can I help you?
Nina: Sí. ¿Puedo ver las flores rojas? = Yes. Can I see the red flowers?
Vendedora: Claro. También hay blancas y azules. = Of course. There are white and blue ones too.
Nina: Las azules son más bonitas. Me las llevo. = The blue ones are prettier. I'll take them.
Vendedora: Son ochenta pesos. = That's eighty pesos.
Nina: ¿Puedo pagar con tarjeta? = Can I pay by card?
Vendedora: No, solo efectivo. = No, cash only.
Nina: Luis, ¿me ayudas? = Luis, will you help me?`,
  qs:[['Which flowers does she choose?','Blue','Red','White'],['Why does she need Luis?','The stall takes only cash','The flowers are heavy','She does not know the way'],['How much are they?','80 pesos','18 pesos','8 pesos']] } },

{ name:'Yesterday', es:'El pasado', can:'tell someone what you did yesterday or last week', lessons:[
 { name:'I spoke, you spoke', tip:['For finished actions, -ar verbs take <b>-é, -aste, -ó, -amos, -aron</b>: [hablé], [hablaste], [habló].','The accent changes the meaning: [hablo] is I speak, [habló] is he or she spoke. Lean on that last vowel.'],
  items:`Hablé con mi madre = I spoke with my mother
Ayer trabajé mucho|Trabajé mucho ayer = Yesterday I worked a lot
¿Qué compraste? = What did you buy? (to a friend)
Ella compró una casa|Compró una casa = She bought a house
anoche = last night
la semana pasada = last week
Llegamos tarde = We arrived late` },
 { name:'I ate, I lived', tip:['-er and -ir verbs share one set: <b>-í, -iste, -ió, -imos, -ieron</b>. [comí], [comiste], [comió].','A complete story needs only this tense: [Salí], [comí], [volví].'],
  items:`Comí en un restaurante = I ate in a restaurant
¿Comiste bien? = Did you eat well? (to a friend)
Viví en España dos años|Viví dos años en España = I lived in Spain for two years
Perdí mi pasaporte = I lost my passport
Salimos a las diez = We left at ten
Ella escribió una carta|Escribió una carta = She wrote a letter
hace dos días = two days ago` },
 { name:'The irregular few', tip:['The commonest verbs are irregular, and worth learning as whole phrases. [ir] and [ser] even share a past: [fui] is both “I went” and “I was”.','More pairs: [hacer] [hice] I did, [tener] [tuve] I had, [estar] [estuve] I was, [decir] [dije] I said.'],
  items:`Fui al cine = I went to the movies
Fue increíble = It was incredible
¿Qué hiciste ayer? = What did you do yesterday? (to a friend)
No hice nada = I didn't do anything
Tuve un problema = I had a problem
Estuve en casa todo el día = I was at home all day
¿Qué dijo? = What did he say?` } ],
 scene:{ name:'Doña Carmen', intro:'A classroom in Cholula, after the last lesson of the day.', lines:`Nina: Doña Carmen, soy Nina, la nieta de Rosa. = Doña Carmen, I'm Nina, Rosa's granddaughter.
Carmen: ¿Rosa? ¡No puede ser! = Rosa? It can't be!
Nina: ¿Qué pasó entre ustedes? = What happened between you two?
Carmen: Hice un azulejo para ella. Fue un regalo. = I made a tile for her. It was a present.
Nina: ¿Y qué pasó? = And what happened?
Carmen: Rosa salió de Puebla y no dijo adiós. = Rosa left Puebla and didn't say goodbye.
Nina: ¿Y el azulejo? = And the tile?
Carmen: Lo guardé cuarenta años. = I kept it for forty years.`,
  qs:[['What did Carmen make for Rosa?','A tile','A dinner','A letter'],['What hurt Carmen?','Rosa left without a goodbye','Rosa broke the tile','Rosa sold the house'],['How long has she kept it?','40 years','14 years','4 years']] } },

{ name:'Telling stories', es:'Cuando era niño', can:'describe how things used to be and tell a story with a beginning and an end', lessons:[
 { name:'How things used to be', tip:['Spanish has a second past, for background and habits. -ar verbs take <b>-aba</b>, the rest take <b>-ía</b>: [jugaba] I used to play, [vivía] I used to live.','Only three verbs break the rule: [era] was, [iba] used to go, [veía] used to see.'],
  items:`cuando era niño|cuando era niña = when I was a child
Vivía en un pueblo pequeño = I used to live in a small town
Tenía un perro = I used to have a dog
Jugaba en la calle = I used to play in the street
Había mucha gente = There were a lot of people
Íbamos a la playa = We used to go to the beach
La casa era azul = The house was blue` },
 { name:'Scene and event', tip:['Think of a film. The -aba and -ía tense paints the scene; the other past is the moment something happens: [Dormía cuando llamaste].','Order your story with [primero], [después] and [al final].'],
  items:`Dormía cuando llamaste|Estaba durmiendo cuando llamaste = I was sleeping when you called
Llovía mucho = It was raining a lot
de repente = suddenly
primero = first
después = afterwards
al final = in the end
Estaba en casa cuando llegó|Estaba en casa cuando él llegó = I was at home when he arrived` },
 { name:'Give your opinion', tip:['[Creo que] opens almost any opinion. Then join ideas with [pero] but, [porque] because, [por eso] that is why, [aunque] although.','Longer sentences are only short ones with a good joint: [Estoy cansado, pero voy].'],
  items:`Creo que sí = I think so
Creo que es verdad = I think it is true
Tienes razón = You are right (to a friend)
Depende = It depends
por eso = that is why
entonces = so, then
aunque es difícil = although it is difficult
No estoy de acuerdo = I don't agree` } ],
 scene:{ name:'The same street', intro:'Carmen makes coffee and begins at the beginning.', lines:`Carmen: Cuando éramos niñas, vivíamos en la misma calle. = When we were girls, we lived on the same street.
Carmen: Rosa cocinaba y yo pintaba. = Rosa used to cook and I used to paint.
Nina: ¿Eran felices? = Were you happy?
Carmen: Muy felices. Pero un día su padre encontró trabajo en Chicago. = Very happy. But one day her father found work in Chicago.
Nina: ¿Y mi abuela escribió? = And did my grandmother write?
Carmen: No recibí nada. Creía que estaba enojada. = I received nothing. I thought she was angry.
Nina: Pero ella escribió una carta. ¡Creo que nunca llegó! = But she wrote a letter. I think it never arrived!
Carmen: Entonces… ella también esperaba. = So… she was waiting too.`,
  qs:[['What did Carmen use to do?','Paint','Cook','Write letters'],['Why did Rosa leave?','Her father found work','She was angry','She got married'],['What went wrong?','A letter never arrived','The tile broke','Carmen moved to Chicago']] } },

{ name:'Real life', es:'La vida real', can:'handle a problem, share experiences and keep a conversation going', lessons:[
 { name:'When something goes wrong', tip:['Pain works like [me gusta]: [Me duele la cabeza] is “the head hurts me”. Point and say [me duele aquí] if you lack the word.','Learn [¡Ayuda!] and the local emergency number before a trip: 911 in Mexico and much of Latin America, 112 in Spain.'],
  items:`¡Ayuda!|¡Socorro! = Help!
Me duele la cabeza = My head hurts
Necesito un médico|Necesito una médica|Necesito un doctor = I need a doctor
¿Dónde está la farmacia? = Where is the pharmacy?
Soy alérgico a los cacahuates|Soy alérgica a los cacahuates|Soy alérgico a los cacahuetes|Soy alérgica a los cacahuetes = I am allergic to peanuts
Llame a una ambulancia = Call an ambulance (polite)
Me robaron el teléfono = They stole my phone` },
 { name:'Have you ever?', tip:['For life experience use [he], [has], [ha], [hemos], [han] plus a word in <b>-ado</b> or <b>-ido</b>: [he viajado], [he comido].','A few are irregular: [visto] seen, [hecho] done, [escrito] written. In Spain this tense is also used for anything that happened today.'],
  items:`He estado en México = I have been in Mexico
¿Has probado el mole? = Have you tried mole? (to a friend)
Nunca he visto el mar = I have never seen the sea
Ya he comido = I have already eaten
Todavía no = Not yet
¿Has estado aquí antes? = Have you been here before? (to a friend)
Hemos aprendido mucho = We have learned a lot` },
 { name:'Keep it going', tip:['Fluent speakers fill gaps in Spanish, not English. [Pues], [bueno] and [a ver] buy you a second to think.','Good listeners react: [¿De verdad?], [¡Qué bueno!], [¡Qué lástima!] Learn three and people will keep talking to you.'],
  items:`¿Qué significa eso? = What does that mean?
¿De verdad? = Really?
¡Qué bueno! = How great!
¡Qué lástima! = What a pity!
Pues, no sé = Well, I don't know
Me gustaría volver = I would like to come back
Nos vemos pronto = See you soon
Cuídate = Take care (to a friend)` } ],
 scene:{ name:'The last tile', intro:'That evening, at the house with the blue door, Nina makes a call.', lines:`Nina: ¿Abuela? Soy yo. = Grandma? It's me.
Rosa: ¡Nina! ¿Estás bien? = Nina! Are you OK?
Nina: Muy bien. Abuela, encontré a Carmen. = Very well. Grandma, I found Carmen.
Rosa: ¿De verdad? = Really?
Carmen: Rosa, soy Carmen. Todavía tengo tu azulejo. = Rosa, it's Carmen. I still have your tile.
Rosa: Ay, Carmen. Nunca te he olvidado. = Oh, Carmen. I have never forgotten you.
Carmen: La pared te espera. ¿Cuándo vienes? = The wall is waiting for you. When are you coming?
Rosa: ¡Pronto! Me gustaría ver Puebla otra vez. = Soon! I would like to see Puebla again.
Nina: Y ahora, el último azulejo. = And now, the last tile.`,
  qs:[['Who does Nina call?','Her grandmother','Luis','Mateo'],['What does Carmen still have?','The tile','The letter','The photograph'],['What does Rosa want?','To see Puebla again','To sell the house','To paint again']] } }
];

/* Conversation practice, one situation per unit. */
const TALKS = [
 'You meet at a language exchange. Exchange greetings, names and where you are from.',
 'You are looking at family photos together. Ask who people are and what they are like.',
 'Lucía plays the waitress in a café. The learner orders, asks the price and pays.',
 'The learner is lost in the city centre. Lucía plays a passer-by who gives directions.',
 'You have just met at a party. Talk about work, study and languages.',
 'You are choosing where to eat. Talk about food, tastes and where you live.',
 'You are planning a weekend trip together. Decide where to go and what to do.',
 'You are trying to find a time to meet. Compare daily routines and pick a day and an hour.',
 'Lucía plays the assistant in a clothes shop. The learner looks for something, tries it on and buys it.',
 'It is Monday. Ask each other what you did at the weekend.',
 'Tell each other about your childhood: where you lived and what you used to do.',
 'You are old friends catching up. Share experiences, react and make a plan to meet again.'
];
