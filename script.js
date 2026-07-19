// ======================================================
// "Un Versículo para Ti"
// Todos los versículos son de la version Reina-Valera 1960 (RV1960).
// ======================================================

const CATEGORIAS = [
  { id: "tristeza", label: "Tristeza", emoji: "😢", imagen: "images/historia_01.jpg" },
  { id: "ansiedad_miedo", label: "Ansiedad o miedo", emoji: "😰", imagen: "images/historia_02.jpg" },
  { id: "soledad", label: "Soledad", emoji: "🙁", imagen: "images/historia_03.jpg" },
  { id: "enojo", label: "Enojo", emoji: "😠", imagen: "images/historia_04.jpg" },
  { id: "culpa", label: "Culpa", emoji: "😔", imagen: "images/historia_05.jpg" },
  { id: "duda", label: "Duda", emoji: "❓", imagen: "images/historia_06.jpg" },
  { id: "gratitud", label: "Gratitud", emoji: "🙏", imagen: "images/historia_07.jpg" },
  { id: "esperanza", label: "Esperanza", emoji: "🌅", imagen: "images/historia_08.jpg" },
  { id: "cansancio_estres", label: "Cansancio o estrés", emoji: "😩", imagen: "images/historia_09.jpg" },
  { id: "duelo_perdida", label: "Duelo o pérdida", emoji: "🕊️", imagen: "images/historia_10.jpg" },
  { id: "alegria", label: "Alegría", emoji: "😄", imagen: "images/historia_11.jpg" },
  { id: "paz_interior", label: "Paz interior", emoji: "☮️", imagen: "images/historia_12.jpg" },
  { id: "amor", label: "Amor por ti mismo o por otros", emoji: "❤️", imagen: "images/historia_13.jpg" },
  { id: "fe_fortalecida", label: "Fe fortalecida", emoji: "✝️", imagen: "images/historia_14.jpg" },
  { id: "proyecto_nuevo", label: "Proyecto nuevo", emoji: "🌱", imagen: "images/historia_15.jpg" },
  { id: "satisfaccion", label: "Satisfacción", emoji: "😊", imagen: "images/historia_16.jpg" },
  { id: "adoracion", label: "Adoración", emoji: "🙌", imagen: "images/historia_17.jpg" },
  { id: "celebracion", label: "Celebración", emoji: "🎉", imagen: "images/historia_18.jpg" },
  { id: "emocion_futuro", label: "Emoción por el futuro", emoji: "✨", imagen: "images/historia_19.jpg" }
];

// Versículos por categoría (Reina-Valera 1960), con interpretación cálida para Julio.
const VERSICULOS = {
  tristeza: [
    { texto: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.", referencia: "Salmos 34:18", interpretacion: "Cuando el corazón se siente roto, Julio, Dios no se aleja: se acerca más. Este versículo te recuerda que tu tristeza no te aparta de Él, todo lo contrario." },
    { texto: "Bienaventurados los que lloran, porque ellos recibirán consolación.", referencia: "Mateo 5:4", interpretacion: "Llorar no es una debilidad, Julio, es parte de sanar. Jesús mismo promete que ese llanto no es el final de la historia: viene consuelo." },
    { texto: "Él sana a los quebrantados de corazón, y venda sus heridas.", referencia: "Salmos 147:3", interpretacion: "Dios se describe aquí casi como un médico paciente, Julio, que venda cada herida una por una. Tu proceso de sanar tiene su tiempo, y Él lo acompaña completo." },
    { texto: "Pero os volveré a ver, y se gozará vuestro corazón, y nadie os quitará vuestro gozo.", referencia: "Juan 16:22", interpretacion: "Jesús le habla a quienes están tristes por una despedida o una pérdida, Julio, prometiendo un reencuentro donde el gozo ya nadie se lo quita." },
    { texto: "A ordenar que a los afligidos de Sion se les dé gloria en lugar de ceniza, óleo de gozo en lugar de luto, manto de alegría en lugar del espíritu angustiado.", referencia: "Isaías 61:3", interpretacion: "Este versículo describe un cambio hermoso: cenizas por gloria, luto por alegría, Julio. No es fingir que estás bien, es que Dios promete transformar lo que hoy pesa." },
    { texto: "Mis huidas tú has contado; pon mis lágrimas en tu redoma; ¿no están ellas en tu libro?", referencia: "Salmos 56:8", interpretacion: "Imagina que cada lágrima tuya, Julio, Dios la guarda como algo valioso, no como algo vergonzoso. Nada de lo que sientes pasa desapercibido para Él." },
    { texto: "Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto... ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores.", referencia: "Isaías 53:3-4", interpretacion: "Jesús también conoció el dolor y el rechazo, Julio. No mira tu tristeza desde lejos: la entiende desde adentro." },
    { texto: "¿Por qué te abates, oh alma mía, y te turbas dentro de mí? Espera en Dios; porque aún he de alabarle, salvación mía y Dios mío.", referencia: "Salmos 42:5", interpretacion: "Es casi como si el salmista se hablara a sí mismo, Julio, animándose en medio de la tristeza. Tú también puedes recordarte: esto no es todo lo que hay." },
    { texto: "Que estamos atribulados en todo, mas no angustiados; en apuros, mas no desesperados... derribados, pero no destruidos.", referencia: "2 Corintios 4:8-9", interpretacion: "Puedes sentirte presionado por todos lados, Julio, y aun así no estar destruido. Eso es lo que este versículo promete: la tristeza no tiene la última palabra." },
    { texto: "Los que sembraron con lágrimas, con regocijo segarán.", referencia: "Salmos 126:5", interpretacion: "Las lágrimas de hoy, Julio, no son el final de la historia: este versículo promete que después de sembrar con llanto, llega la cosecha con alegría." }
  ],
  ansiedad_miedo: [
    { texto: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias.", referencia: "Filipenses 4:6", interpretacion: "Julio, cuando la preocupación te llene la cabeza, no tienes que cargarla solo. Puedes contarle a Dios exactamente lo que temes, con tus propias palabras." },
    { texto: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.", referencia: "Isaías 41:10", interpretacion: "No estás solo en esto, Julio. Dios te está diciendo, casi como un abrazo: no tengas miedo, yo mismo te voy a sostener con mi propia mano." },
    { texto: "Busqué a Jehová, y él me oyó, y me libró de todos mis temores.", referencia: "Salmos 34:4", interpretacion: "Este versículo lo escribió alguien que ya pasó por el miedo y salió de él, Julio. Cuando busques a Dios en medio del temor, puedes esperar lo mismo." },
    { texto: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.", referencia: "1 Pedro 5:7", interpretacion: "A veces cargamos preocupaciones como si fueran mochilas pesadas, Julio. Este versículo te invita a soltarlas, a dejarlas en manos de Alguien a quien sí le importas de verdad." },
    { texto: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.", referencia: "2 Timoteo 1:7", interpretacion: "El miedo no es lo que Dios puso en tu corazón, Julio. Él te dio algo distinto: fuerza, amor y la calma para mantenerte firme aunque todo parezca incierto." },
    { texto: "Jehová es mi luz y mi salvación; ¿de quién temeré?", referencia: "Salmos 27:1", interpretacion: "Cuando Dios es tu luz, Julio, ya no hay tanta oscuridad de qué temer. Es casi una pregunta retórica: si Él está contigo, ¿quién podría realmente hacerte daño?" },
    { texto: "En el día que temo, yo en ti confío.", referencia: "Salmos 56:3", interpretacion: "Es válido tener miedo, Julio, hasta quien escribió esto lo sintió. Lo importante no es dejar de sentirlo, sino a quién se lo entregas." },
    { texto: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.", referencia: "Salmos 91:1", interpretacion: "Imagina un lugar donde nada puede alcanzarte del todo, Julio: así describe este salmo estar cerca de Dios. Es un refugio al que puedes volver cuantas veces lo necesites." },
    { texto: "No temas, porque yo te redimí... cuando pases por las aguas, yo estaré contigo.", referencia: "Isaías 43:1-2", interpretacion: "Dios no promete que no habrá momentos difíciles que cruzar, Julio, sino que estará contigo mientras los cruzas. Eso ya cambia todo: no los atraviesas solo." },
    { texto: "No se turbe vuestro corazón; creéis en Dios, creed también en mí.", referencia: "Juan 14:1", interpretacion: "Jesús le habla directo al corazón inquieto, Julio. No se trata de no sentir nada, sino de dónde apoyas tu confianza cuando el corazón se quiere alborotar." }
  ],
  soledad: [
    { texto: "Esfuérzate y cobra ánimo; no temas, ni tengas miedo... porque Jehová tu Dios es el que va contigo; no te dejará, ni te desamparará.", referencia: "Deuteronomio 31:6", interpretacion: "Julio, aunque a veces sientas que nadie más entiende lo que vives, este versículo es una promesa directa: Dios no se va, no importa cuánto dure la soledad." },
    { texto: "Padre de huérfanos y defensor de viudas es Dios en su santa morada. Dios hace habitar en familia a los desamparados.", referencia: "Salmos 68:5-6", interpretacion: "Dios se presenta aquí casi como quien arma una familia para los que se sienten solos, Julio. Eso te incluye a ti, hoy." },
    { texto: "Porque él dijo: No te desampararé, ni te dejaré.", referencia: "Hebreos 13:5", interpretacion: "Es una promesa repetida a propósito, Julio: no te desamparará, ni te dejará. No es solo una frase bonita, es un compromiso." },
    { texto: "Y he aquí yo estoy con vosotros todos los días, hasta el fin del mundo.", referencia: "Mateo 28:20", interpretacion: "'Todos los días', dice Jesús, Julio, no solo en los momentos fáciles. Su compañía no depende de que tú te sientas acompañado o no." },
    { texto: "Aunque mi padre y mi madre me dejaran, con todo, Jehová me recogerá.", referencia: "Salmos 27:10", interpretacion: "Incluso si las personas más cercanas fallan o se alejan, Julio, este versículo asegura que Dios te recoge. Nunca te quedas completamente solo." },
    { texto: "He aquí, yo estoy contigo, y te guardaré por dondequiera que fueres.", referencia: "Génesis 28:15", interpretacion: "Jacob estaba huyendo, solo y con miedo, cuando Dios le hizo esta promesa, Julio. Tal vez tú también sientas que vas solo por un camino incierto: Dios te dice lo mismo." },
    { texto: "Aunque ande en valle de sombra de muerte, no temeré mal alguno, porque tú estarás conmigo.", referencia: "Salmos 23:4", interpretacion: "No dice que evitarás el valle oscuro, Julio, sino que no lo cruzas solo. Esa compañía cambia por completo cómo se siente el camino." },
    { texto: "No os dejaré huérfanos; vendré a vosotros.", referencia: "Juan 14:18", interpretacion: "Jesús usa una palabra fuerte aquí, Julio, como diciendo 'no te voy a dejar desamparado'. Prometió volver, y esa promesa sigue en pie." },
    { texto: "¿A dónde me iré de tu Espíritu? ¿Y a dónde huiré de tu presencia?... aun allí me guiará tu mano.", referencia: "Salmos 139:7-10", interpretacion: "No importa a dónde vayas, Julio, ni qué tan lejos sientas que estás de todo: este salmo dice que ni ahí Dios deja de estar contigo." },
    { texto: "Mírame, y ten misericordia de mí, porque estoy solo y afligido.", referencia: "Salmos 25:16", interpretacion: "Este versículo es una oración honesta, Julio, de alguien que admite sentirse solo y pide que lo miren. Está bien orar exactamente así, sin adornar lo que sientes." }
  ],
  enojo: [
    { texto: "Airaos, pero no pequéis; no se ponga el sol sobre vuestro enojo.", referencia: "Efesios 4:26", interpretacion: "Sentir enojo no es el problema, Julio: este versículo lo reconoce como algo humano. El cuidado está en qué haces con él antes de que termine el día." },
    { texto: "Todo hombre sea pronto para oír, tardo para hablar, tardo para airarse.", referencia: "Santiago 1:19", interpretacion: "'Tardo para airarse', dice, Julio, no 'nunca te enojes'. Es una invitación a darte un segundo antes de reaccionar." },
    { texto: "La blanda respuesta quita la ira, mas la palabra áspera hace subir el furor.", referencia: "Proverbios 15:1", interpretacion: "La forma en que respondes puede calmar una situación o encenderla más, Julio. Este versículo confía en que tú puedes elegir la respuesta suave." },
    { texto: "El necio da rienda suelta a toda su ira, mas el sabio al fin la sosiega.", referencia: "Proverbios 29:11", interpretacion: "Soltar todo el enojo de golpe se siente bien un segundo, Julio, pero este versículo invita a algo más sabio: procesarlo antes de explotar." },
    { texto: "Ahora dejad también vosotros todas estas cosas: ira, enojo, malicia, blasfemia, palabras deshonestas de vuestra boca.", referencia: "Colosenses 3:8", interpretacion: "Es una lista de cosas para 'dejar', Julio, como quien se quita ropa que ya no sirve. El enojo puede soltarse, no tiene que quedarse pegado a ti." },
    { texto: "Deja la ira, y desecha el enojo; no te excites en manera alguna a hacer lo malo.", referencia: "Salmos 37:8", interpretacion: "El enojo prolongado tiende a llevarnos a hacer cosas de las que después nos arrepentimos, Julio. Este versículo te invita a soltarlo antes de que eso pase." },
    { texto: "No te apresures en tu espíritu a enojarte; porque el enojo reposa en el seno de los necios.", referencia: "Eclesiastés 7:9", interpretacion: "No dice que el enojo esté mal sentirlo, Julio, sino que apresurarse a él no suele salir bien. Darte un respiro antes de reaccionar es sabiduría, no debilidad." },
    { texto: "La cordura del hombre detiene su furor, y su honra es pasar por alto la ofensa.", referencia: "Proverbios 19:11", interpretacion: "Pasar por alto una ofensa no es debilidad, Julio: este versículo lo llama honra. A veces la fuerza está en no responder como te provocaron." },
    { texto: "Quítense de vosotros toda amargura, enojo, ira, gritería... antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros.", referencia: "Efesios 4:31-32", interpretacion: "Cambiar enojo por bondad y perdón no siempre es fácil, Julio, pero este versículo lo pone como una decisión posible, no solo un sentimiento que te controla." },
    { texto: "No os venguéis vosotros mismos... Mía es la venganza, yo pagaré, dice el Señor.", referencia: "Romanos 12:19", interpretacion: "No tienes que encargarte tú de 'hacer justicia', Julio. Este versículo te invita a soltar esa carga y confiar en que Dios ve todo con claridad." }
  ],
  culpa: [
    { texto: "Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad.", referencia: "1 Juan 1:9", interpretacion: "No tienes que cargar la culpa en silencio, Julio. Este versículo describe algo concreto: confesar, y recibir perdón real, no solo una promesa vaga." },
    { texto: "Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones.", referencia: "Salmos 103:12", interpretacion: "Piensa en la distancia entre el oriente y el occidente, Julio: así de lejos dice Dios que aleja lo que hiciste mal." },
    { texto: "Ahora, pues, ninguna condenación hay para los que están en Cristo Jesús.", referencia: "Romanos 8:1", interpretacion: "'Ninguna condenación', dice, Julio, sin excepciones para quien está en Cristo. La culpa no tiene la autoridad de sentenciarte para siempre." },
    { texto: "Venid luego, dice Jehová, y estemos a cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos.", referencia: "Isaías 1:18", interpretacion: "Es casi una invitación a conversar, Julio: 'estemos a cuenta'. Dios no evita el tema de tu error, lo enfrenta, y ofrece limpiarlo por completo." },
    { texto: "Él volverá a tener misericordia de nosotros; sepultará nuestras iniquidades, y echará en lo profundo del mar todos nuestros pecados.", referencia: "Miqueas 7:19", interpretacion: "La imagen aquí es fuerte, Julio: tus errores hundidos en lo profundo del mar, no flotando cerca de la superficie." },
    { texto: "Ten piedad de mí, oh Dios, conforme a tu misericordia... Lávame más y más de mi maldad, y límpiame de mi pecado.", referencia: "Salmos 51:1-2", interpretacion: "Este salmo lo escribió alguien que había cometido un error grave, Julio, y aun así se atrevió a pedir limpieza. Ese mismo camino está abierto para ti." },
    { texto: "Mi pecado te declaré, y no encubrí mi iniquidad... Y tú perdonaste la maldad de mi pecado.", referencia: "Salmos 32:5", interpretacion: "Cuando dejas de esconder lo que hiciste, Julio, algo se libera. Este versículo describe exactamente eso: confesar, y recibir perdón inmediato." },
    { texto: "Acerquémonos con corazón sincero, en plena certidumbre de fe, purificados los corazones de mala conciencia.", referencia: "Hebreos 10:22", interpretacion: "Puedes acercarte con el corazón tranquilo, Julio, no porque no hayas fallado, sino porque ya fuiste limpiado de esa conciencia que te acusa." },
    { texto: "Ni yo te condeno; vete, y no peques más.", referencia: "Juan 8:11", interpretacion: "Jesús no minimiza el error, Julio, pero tampoco condena. Te da lo mismo que le dio a ella: la oportunidad de empezar de nuevo." },
    { texto: "Jehová, si mirares a los pecados, ¿quién, oh Señor, podrá mantenerse? Pero en ti hay perdón, para que seas reverenciado.", referencia: "Salmos 130:3-4", interpretacion: "Si Dios llevara cuenta estricta de cada error, nadie podría sostenerse, Julio. Pero este versículo dice lo contrario: en Él hay perdón, no lista de cargos." }
  ],
  duda: [
    { texto: "Y al momento el padre del muchacho clamó y dijo: Creo; ayuda mi incredulidad.", referencia: "Marcos 9:24", interpretacion: "Esta es una de las oraciones más honestas de la Biblia, Julio: 'creo, ayuda mi incredulidad'. Puedes creer y dudar al mismo tiempo, y seguir siendo escuchado." },
    { texto: "Pero pida con fe, no dudando nada; porque el que duda es semejante a la onda del mar, que es arrastrada por el viento y echada de una parte a otra.", referencia: "Santiago 1:6", interpretacion: "No es un llamado a fingir certeza total, Julio, sino a seguir pidiendo aunque haya dudas, en lugar de quedarte paralizado por ellas." },
    { texto: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.", referencia: "Proverbios 3:5", interpretacion: "No siempre vas a entender todo con lógica, Julio. Este versículo invita a confiar incluso cuando la mente no tiene todas las respuestas." },
    { texto: "Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.", referencia: "Hebreos 11:1", interpretacion: "La fe no elimina la incertidumbre, Julio, la sostiene. Es tener certeza de algo que todavía no puedes ver del todo." },
    { texto: "Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas.", referencia: "Isaías 40:31", interpretacion: "Esperar no es quedarse quieto sin hacer nada, Julio: este versículo lo describe como algo que renueva fuerzas, no que las agota." },
    { texto: "Y no seas incrédulo, sino creyente... bienaventurados los que no vieron, y creyeron.", referencia: "Juan 20:27-29", interpretacion: "Tomás necesitaba ver para creer, Julio, y Jesús no lo rechazó por eso: se le acercó igual. Tus dudas tampoco te alejan de Él." },
    { texto: "Hombre de poca fe, ¿por qué dudaste?", referencia: "Mateo 14:31", interpretacion: "Pedro caminó sobre el agua hasta que dudó, Julio. Pero incluso cuando empezó a hundirse, Jesús estaba ahí mismo para sostenerlo." },
    { texto: "Tampoco dudó, por incredulidad, de la promesa de Dios, sino que se fortaleció en fe... plenamente convencido de que era también poderoso para hacer todo lo que había prometido.", referencia: "Romanos 4:20-21", interpretacion: "Abraham se fortaleció en la fe con el tiempo, Julio, no de un día para otro. La confianza también se construye poco a poco." },
    { texto: "Mi carne y mi corazón desfallecen; mas la roca de mi corazón y mi porción es Dios para siempre.", referencia: "Salmos 73:26", interpretacion: "Cuando el cuerpo y la mente se sienten sin fuerzas, Julio, este versículo ofrece algo firme a lo cual sostenerte, incluso en la duda." },
    { texto: "¿No te he dicho que si crees, verás la gloria de Dios?", referencia: "Juan 11:40", interpretacion: "A veces la claridad llega después de dar el paso de confiar, Julio, no antes. Jesús invita a creer primero, para después ver." }
  ],
  gratitud: [
    { texto: "Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.", referencia: "1 Tesalonicenses 5:18", interpretacion: "'En todo', dice, Julio, no solo en lo bueno. Es un ejercicio de encontrar algo por lo cual agradecer incluso en medio de lo difícil." },
    { texto: "Entrad por sus puertas con acción de gracias, por sus atrios con alabanza; alabadle, bendecid su nombre.", referencia: "Salmos 100:4", interpretacion: "La gratitud aquí es casi como una puerta de entrada, Julio: entrar con acción de gracias abre el camino a algo más grande." },
    { texto: "Alabad a Jehová, porque él es bueno; porque para siempre es su misericordia.", referencia: "Salmos 107:1", interpretacion: "Es una frase simple que se repite mucho en los Salmos, Julio, casi como recordatorio: la bondad de Dios no es cosa de un día, es constante." },
    { texto: "Y sed agradecidos.", referencia: "Colosenses 3:15", interpretacion: "Ser agradecido aquí no es solo un sentimiento pasajero, Julio, es casi una postura de vida que se elige, día a día." },
    { texto: "Te alabaré, oh Jehová, entre los pueblos; a ti cantaré salmos entre las naciones.", referencia: "Salmos 108:3", interpretacion: "Agradecer en público, entre otros, Julio, tiene algo especial: contagia. Tu gratitud puede inspirar la de alguien más." },
    { texto: "Alabad a Jehová, porque él es bueno, porque para siempre es su misericordia.", referencia: "Salmos 118:1", interpretacion: "Esta frase corta resume mucho, Julio: bondad y misericordia constante. A veces basta con repetirla para recordar por qué agradecer." },
    { texto: "Dando gracias siempre por todo al Dios y Padre, en el nombre de nuestro Señor Jesucristo.", referencia: "Efesios 5:20", interpretacion: "'Siempre' y 'por todo' son palabras grandes, Julio. No significa que todo sea bueno, sino que en cada cosa hay algo por lo cual dar gracias." },
    { texto: "Te alabaré, oh Jehová, con todo mi corazón; contaré todas tus maravillas.", referencia: "Salmos 9:1", interpretacion: "Contar las maravillas de Dios una por una, Julio, es una forma concreta de practicar la gratitud, no solo sentirla." },
    { texto: "Alabad a Jehová, porque él es bueno, porque para siempre es su misericordia.", referencia: "Salmos 136:1", interpretacion: "Este salmo repite 'para siempre es su misericordia' muchísimas veces, Julio, como si quisiera que no se te olvide nunca esa verdad." },
    { texto: "Entonces uno de ellos, viendo que había sido sanado, volvió, glorificando a Dios a gran voz.", referencia: "Lucas 17:15-16", interpretacion: "De diez personas sanadas, solo una volvió a agradecer, Julio. Ser esa persona que sí regresa a decir gracias, marca la diferencia." }
  ],
  esperanza: [
    { texto: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.", referencia: "Jeremías 29:11", interpretacion: "Julio, este versículo se escribió para un pueblo que pasaba por un tiempo muy difícil, y aun así Dios le hablaba de un futuro con propósito. Lo mismo aplica para ti." },
    { texto: "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo.", referencia: "Romanos 15:13", interpretacion: "Nota que dice 'el Dios de esperanza', Julio, como si la esperanza fuera parte de quién es Él. Acercarte a Dios es acercarte también a eso." },
    { texto: "¿Por qué te abates, oh alma mía, y por qué te turbas dentro de mí? Espera en Dios; porque aún he de alabarle.", referencia: "Salmos 42:11", interpretacion: "El salmista se hace la pregunta y se responde a sí mismo, Julio: en vez de quedarse en el desánimo, elige esperar. Tú también puedes hacer esa elección." },
    { texto: "Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.", referencia: "Lamentaciones 3:22-23", interpretacion: "'Nuevas cada mañana', Julio: no importa cómo terminó el día anterior, hay una oportunidad fresca esperándote cada mañana." },
    { texto: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados.", referencia: "Romanos 8:28", interpretacion: "No dice que todo lo que pasa es bueno, Julio, sino que Dios puede tomar todo, incluso lo malo, y trabajarlo para bien." },
    { texto: "Y ahora, Señor, ¿qué esperaré? Mi esperanza está en ti.", referencia: "Salmos 39:7", interpretacion: "Es una pregunta que vale la pena hacerse, Julio: ¿en qué está puesta realmente tu esperanza? Este versículo apunta a algo que no falla." },
    { texto: "Porque si el árbol fuere cortado, aún queda esperanza; retoñará aún, y sus renuevos no faltarán.", referencia: "Job 14:7", interpretacion: "Incluso un árbol cortado puede volver a retoñar, Julio. Si eso es cierto en la naturaleza, hay esperanza también para lo que en ti se siente 'cortado'." },
    { texto: "Nos gloriamos en las tribulaciones... la tribulación produce paciencia; y la paciencia, prueba; y la prueba, esperanza; y la esperanza no avergüenza.", referencia: "Romanos 5:3-5", interpretacion: "Hay un proceso aquí, Julio: la dificultad no es el final, es parte de cómo se construye una esperanza que realmente sostiene." },
    { texto: "Mas yo siempre esperaré, y añadiré a toda tu alabanza.", referencia: "Salmos 71:14", interpretacion: "'Siempre esperaré', dice, Julio, no solo cuando las cosas van bien. Es una decisión que se sostiene incluso en los momentos difíciles." },
    { texto: "Aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo.", referencia: "Tito 2:13", interpretacion: "Esperar algo bueno que viene, Julio, cambia cómo vives el presente. Esta esperanza no es ilusión, es una promesa concreta." }
  ],
  cansancio_estres: [
    { texto: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.", referencia: "Mateo 11:28", interpretacion: "Jesús no dice 'esfuérzate más', Julio, dice 'ven y descansa'. Es una invitación directa a soltar la carga, no a cargarla mejor." },
    { texto: "Jehová es mi pastor; nada me faltará. En lugares de delicados pastos me hará descansar.", referencia: "Salmos 23:1-2", interpretacion: "La imagen de 'delicados pastos' es de calma, Julio, no de prisa. Este versículo describe a Dios llevándote a descansar, casi a la fuerza si hace falta." },
    { texto: "Mi presencia irá contigo, y te daré descanso.", referencia: "Éxodo 33:14", interpretacion: "El descanso aquí viene ligado a la presencia de Dios, Julio, no a que desaparezcan tus responsabilidades. A veces el descanso empieza por ahí." },
    { texto: "Todo lo puedo en Cristo que me fortalece.", referencia: "Filipenses 4:13", interpretacion: "No es una fuerza que sale solo de ti, Julio: es una fuerza que se renueva en Cristo, especialmente cuando la tuya ya se agotó." },
    { texto: "Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo.", referencia: "Salmos 55:22", interpretacion: "Puedes literalmente 'echar' la carga, Julio, como quien suelta algo pesado de los hombros. No tienes que sostenerla solo." },
    { texto: "Llevad mi yugo sobre vosotros... porque mi yugo es fácil, y ligera mi carga.", referencia: "Mateo 11:29-30", interpretacion: "Jesús compara la vida con Él a un yugo ligero, Julio, no a una carga más. A veces el cansancio viene de cargar cosas que no te tocan a ti solo." },
    { texto: "Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.", referencia: "Isaías 40:29", interpretacion: "Este versículo es específico para quien ya no tiene fuerzas, Julio, no solo para quien tiene un poco. Ahí, justo ahí, es donde Dios promete darlas." },
    { texto: "En Dios solamente está acallada mi alma; de él viene mi salvación.", referencia: "Salmos 62:1", interpretacion: "'Acallada' es una palabra fuerte, Julio: no es solo descansar el cuerpo, es aquietar el alma agitada." },
    { texto: "Venid vosotros aparte a un lugar desierto, y descansad un poco.", referencia: "Marcos 6:31", interpretacion: "Hasta Jesús invitaba a sus discípulos a apartarse a descansar, Julio, cuando había mucha gente demandando su atención. Descansar no es flojera, es necesario." },
    { texto: "Bástate mi gracia; porque mi poder se perfecciona en la debilidad.", referencia: "2 Corintios 12:9", interpretacion: "No tienes que llegar con toda tu fuerza intacta, Julio: este versículo dice que la gracia de Dios se nota más justamente cuando estás débil." }
  ],
  duelo_perdida: [
    { texto: "Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor.", referencia: "Apocalipsis 21:4", interpretacion: "Este versículo describe un lugar sin más lágrimas ni dolor, Julio. No borra lo que hoy duele, pero promete que ese dolor no es para siempre." },
    { texto: "Le dijo Jesús: Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá.", referencia: "Juan 11:25", interpretacion: "Jesús no solo consuela por la muerte, Julio, se presenta como quien la vence. Esa promesa es la base de una esperanza real." },
    { texto: "Padre de misericordias y Dios de toda consolación, el cual nos consuela en todas nuestras tribulaciones.", referencia: "2 Corintios 1:3-4", interpretacion: "Dios se describe aquí como quien consuela, Julio, y quien además usa ese consuelo para que después tú puedas acompañar a otros que pasen por lo mismo." },
    { texto: "Jehová dio, y Jehová quitó; sea el nombre de Jehová bendito.", referencia: "Job 1:21", interpretacion: "Job lo dijo en el peor momento de su vida, Julio, habiendo perdido casi todo. No es resignación vacía, es una forma profunda de seguir confiando incluso ahí." },
    { texto: "Estimada es a los ojos de Jehová la muerte de sus santos.", referencia: "Salmos 116:15", interpretacion: "A veces cuesta entender por qué alguien se va, Julio. Este versículo asegura que esa persona, a los ojos de Dios, tiene un valor precioso." },
    { texto: "Destruirá a la muerte para siempre; y enjugará Jehová el Señor toda lágrima de todos los rostros.", referencia: "Isaías 25:8", interpretacion: "'Para siempre' es la clave aquí, Julio: la muerte no tiene la última palabra en esta promesa, ni tampoco las lágrimas." },
    { texto: "Que no os entristezcáis como los otros que no tienen esperanza... así también traerá Dios con Jesús a los que durmieron en él.", referencia: "1 Tesalonicenses 4:13-14", interpretacion: "No dice que no hay que entristecerse, Julio, dice que hay diferencia entre llorar con esperanza y llorar sin ella." },
    { texto: "Ten misericordia de mí, oh Jehová, porque estoy en angustia; se han consumido de tristeza mis ojos, mi alma también y mi cuerpo.", referencia: "Salmos 31:9", interpretacion: "Es una oración muy honesta sobre el dolor físico y emocional que trae una pérdida, Julio. Está bien orar así, sin filtrar lo que realmente sientes." },
    { texto: "Porque para mí el vivir es Cristo, y el morir es ganancia.", referencia: "Filipenses 1:21", interpretacion: "Es una frase difícil de entender del todo, Julio, pero apunta a algo profundo: ni siquiera la muerte logra separar de Cristo a quien ya está unido a Él." },
    { texto: "No se turbe vuestro corazón... voy, pues, a preparar lugar para vosotros... vendré otra vez, y os tomaré a mí mismo.", referencia: "Juan 14:1-3", interpretacion: "Jesús habla de un lugar preparado, Julio, y de una promesa de volver a buscar. No es una despedida definitiva, es un 'hasta luego' con esperanza." }
  ],
  alegria: [
    { texto: "No os entristezcáis, porque el gozo de Jehová es vuestra fuerza.", referencia: "Nehemías 8:10", interpretacion: "La alegría aquí no depende de las circunstancias, Julio, se describe como una fuente de fuerza en sí misma." },
    { texto: "Me mostrarás la senda de la vida; en tu presencia hay plenitud de gozo.", referencia: "Salmos 16:11", interpretacion: "'Plenitud de gozo' suena a algo completo, Julio, no a una alegría a medias. Este versículo la ubica justo en la presencia de Dios." },
    { texto: "Estas cosas os he hablado, para que mi gozo esté en vosotros, y vuestro gozo sea cumplido.", referencia: "Juan 15:11", interpretacion: "Jesús habla de un gozo que quiere que sea 'cumplido', Julio, no solo pasajero. Es algo que Él mismo desea compartir contigo." },
    { texto: "Por la noche durará el lloro, y a la mañana vendrá la alegría.", referencia: "Salmos 30:5", interpretacion: "Después de una noche difícil, Julio, este versículo promete que llega la mañana con alegría. Nada doloroso es permanente." },
    { texto: "Regocijaos en el Señor siempre. Otra vez digo: ¡Regocijaos!", referencia: "Filipenses 4:4", interpretacion: "Lo repite dos veces, Julio: 'regocijaos... otra vez digo, regocijaos'. Como si quisiera asegurarse de que no se te olvide celebrar lo bueno." },
    { texto: "El corazón alegre constituye buen remedio, mas el espíritu triste seca los huesos.", referencia: "Proverbios 17:22", interpretacion: "Un corazón alegre incluso ayuda al cuerpo, Julio: este versículo conecta directamente cómo te sientes por dentro con tu bienestar completo." },
    { texto: "Tened por sumo gozo cuando os halléis en diversas pruebas.", referencia: "Santiago 1:2", interpretacion: "No es que las pruebas sean divertidas, Julio, sino que incluso ahí se puede encontrar un motivo de gozo, sabiendo que algo bueno se está formando." },
    { texto: "Tú diste alegría a mi corazón, mayor que la de ellos cuando abundaba su grano y su mosto.", referencia: "Salmos 4:7", interpretacion: "Hay una alegría que no depende de tener mucho, Julio: este versículo la describe como algo que Dios pone directamente en el corazón." },
    { texto: "Con gozo sacaréis aguas de las fuentes de la salvación.", referencia: "Isaías 12:3", interpretacion: "Sacar agua 'con gozo', Julio, describe tareas comunes hechas con un corazón alegre, no solo momentos extraordinarios." },
    { texto: "Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe.", referencia: "Gálatas 5:22", interpretacion: "El gozo aparece aquí junto a otras cualidades como algo que crece con el tiempo, Julio, como un fruto, no algo que aparece de un día para otro." }
  ],
  paz_interior: [
    { texto: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.", referencia: "Juan 14:27", interpretacion: "Jesús aclara que su paz es distinta a la que da el mundo, Julio: no depende de que todo alrededor esté tranquilo." },
    { texto: "Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.", referencia: "Filipenses 4:7", interpretacion: "Esta paz 'sobrepasa todo entendimiento', Julio, es decir, no siempre vas a poder explicarla con lógica: simplemente la puedes sentir." },
    { texto: "Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado.", referencia: "Isaías 26:3", interpretacion: "'Completa paz', dice, Julio, no una paz a medias. Y la condición es simple: mantener el pensamiento puesto en Dios." },
    { texto: "Jehová dará poder a su pueblo; Jehová bendecirá a su pueblo con paz.", referencia: "Salmos 29:11", interpretacion: "La paz aquí se describe casi como una bendición que se entrega, Julio, algo que Dios da a propósito a su pueblo." },
    { texto: "Y la paz de Dios gobierne en vuestros corazones, a la que asimismo fuisteis llamados en un solo cuerpo; y sed agradecidos.", referencia: "Colosenses 3:15", interpretacion: "Que la paz 'gobierne' tu corazón, Julio, es una imagen fuerte: no solo que esté presente, sino que dirija cómo reaccionas." },
    { texto: "En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me haces vivir confiado.", referencia: "Salmos 4:8", interpretacion: "Poder dormir tranquilo, Julio, sin importar lo que esté pasando afuera, es justo lo que describe este versículo: confianza real." },
    { texto: "Jehová te bendiga, y te guarde... y ponga en ti paz.", referencia: "Números 6:24-26", interpretacion: "Es una bendición antigua, Julio, que termina justamente deseando paz. Puedes recibirla también como algo dicho para ti hoy." },
    { texto: "Estas cosas os he hablado para que en mí tengáis paz... yo he vencido al mundo.", referencia: "Juan 16:33", interpretacion: "Jesús no promete una vida sin problemas, Julio, promete paz en medio de ellos, porque Él ya venció lo que más pesa." },
    { texto: "En verdad que he calmado y acallado mi alma como niño destetado de su madre.", referencia: "Salmos 131:2", interpretacion: "La imagen de un niño ya calmado en brazos de su madre, Julio, describe bien esa paz que se logra soltando el control, no aferrándose más fuerte." },
    { texto: "El Señor de paz mismo os dé siempre paz en toda manera.", referencia: "2 Tesalonicenses 3:16", interpretacion: "'Siempre' y 'en toda manera', Julio: no hay situación que quede fuera de esta paz que se puede pedir." }
  ],
  amor: [
    { texto: "Un mandamiento nuevo os doy: Que os améis unos a otros; como yo os he amado, que también os améis unos a otros.", referencia: "Juan 13:34", interpretacion: "Jesús pone el estándar en 'como yo os he amado', Julio, no en cómo el mundo suele amar. Es un amor que se da, no solo se siente." },
    { texto: "El amor es sufrido, es benigno; el amor no tiene envidia... Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.", referencia: "1 Corintios 13:4-7", interpretacion: "Esta descripción del amor, Julio, es casi una lista de cómo se comporta de verdad: paciente, sin llevar cuentas, sin rendirse." },
    { texto: "Nosotros le amamos a él, porque él nos amó primero.", referencia: "1 Juan 4:19", interpretacion: "El amor no empieza contigo esforzándote por merecerlo, Julio: empieza con Dios amándote primero, sin condiciones." },
    { texto: "Amarás a tu prójimo como a ti mismo.", referencia: "Marcos 12:31", interpretacion: "Amar al prójimo 'como a ti mismo' asume algo importante, Julio: que también te tienes que tratar con amor a ti mismo, no solo a los demás." },
    { texto: "Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien.", referencia: "Salmos 139:14", interpretacion: "'Formidables y maravillosas' son las palabras que usa este versículo para describirte a ti, Julio, tal cual fuiste hecho." },
    { texto: "Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.", referencia: "Romanos 5:8", interpretacion: "El amor de Dios no esperó a que tú estuvieras 'listo' o fueras perfecto, Julio: llegó primero, en medio de tus fallas." },
    { texto: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.", referencia: "Juan 3:16", interpretacion: "Es uno de los versículos más conocidos, Julio, porque resume algo enorme en pocas palabras: cuánto te ama Dios, hasta dar lo más valioso que tenía." },
    { texto: "Jehová... se gozará sobre ti con alegría, callará de amor, se regocijará sobre ti con cánticos.", referencia: "Sofonías 3:17", interpretacion: "Imagina a alguien que se alegra por ti con cánticos, Julio: así describe este versículo el amor de Dios, con alegría activa, no indiferencia." },
    { texto: "En el amor no hay temor, sino que el perfecto amor echa fuera el temor.", referencia: "1 Juan 4:18", interpretacion: "El miedo y el amor genuino no conviven bien, Julio. Cuanto más te sabes amado de verdad, menos espacio queda para el temor." },
    { texto: "Arraigados y cimentados en amor, seáis plenamente capaces de comprender... cuál sea la anchura, la longitud, la profundidad y la altura.", referencia: "Efesios 3:17-18", interpretacion: "El amor de Dios se describe aquí con dimensiones enormes, Julio: ancho, largo, profundo, alto, como algo que no se agota nunca." }
  ],
  fe_fortalecida: [
    { texto: "Porque por fe andamos, no por vista.", referencia: "2 Corintios 5:7", interpretacion: "La fe no elimina lo que no puedes ver todavía, Julio, pero te permite avanzar de todos modos, confiando en algo más allá de lo visible." },
    { texto: "Así que la fe es por el oír, y el oír, por la palabra de Dios.", referencia: "Romanos 10:17", interpretacion: "La fe crece al escuchar, Julio, casi como un músculo que se ejercita. Cuanto más te alimentas de la palabra de Dios, más se fortalece." },
    { texto: "Respondiendo Jesús, les dijo: Tened fe en Dios.", referencia: "Marcos 11:22", interpretacion: "Tener fe 'en Dios' específicamente, Julio, no en que todo saldrá como tú esperas, sino en Quien está detrás de cada situación." },
    { texto: "Mas el justo por su fe vivirá.", referencia: "Habacuc 2:4", interpretacion: "'Por su fe' vivirá, dice, Julio, no por tener todas las respuestas. La fe es el motor, incluso en la incertidumbre." },
    { texto: "Sobre todo, tomad el escudo de la fe, con que podáis apagar todos los dardos de fuego del maligno.", referencia: "Efesios 6:16", interpretacion: "La fe se compara aquí con un escudo, Julio, algo activo que te protege, no solo una idea abstracta." },
    { texto: "Si tuviereis fe como un grano de mostaza, diréis a este monte: Pásate de aquí allá, y se pasará.", referencia: "Mateo 17:20", interpretacion: "No se trata del tamaño de tu fe, Julio, sino de en quién está puesta. Incluso una fe pequeña, bien dirigida, puede mover montañas." },
    { texto: "Pero sin fe es imposible agradar a Dios; porque es necesario que el que se acerca a Dios crea que le hay, y que es galardonador de los que le buscan.", referencia: "Hebreos 11:6", interpretacion: "Acercarte a Dios empieza por creer que Él está ahí, Julio, y que le importa buscarte a ti también." },
    { texto: "Porque como el cuerpo sin espíritu está muerto, así también la fe sin obras está muerta.", referencia: "Santiago 2:26", interpretacion: "La fe se vuelve real cuando se traduce en acciones, Julio: no se trata solo de creer algo, sino de vivirlo." },
    { texto: "Velad, estad firmes en la fe; portaos varonilmente, y esforzaos.", referencia: "1 Corintios 16:13", interpretacion: "'Estad firmes' sugiere que habrá cosas que intenten moverte de tu fe, Julio, y este versículo te anima a sostenerte de todos modos." },
    { texto: "Mas vosotros, amados, edificándoos sobre vuestra santísima fe.", referencia: "Judas 1:20", interpretacion: "Edificar tu fe es un proceso, Julio, como construir algo poco a poco, no algo que se logra de una sola vez." }
  ],
  proyecto_nuevo: [
    { texto: "Encomienda a Jehová tus obras, Y tus pensamientos serán afirmados.", referencia: "Proverbios 16:3", interpretacion: "Encomendar tu proyecto a Dios, Julio, no significa dejar de esforzarte: significa empezarlo confiando en que Él también está involucrado." },
    { texto: "Estando persuadido de esto, que el que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo.", referencia: "Filipenses 1:6", interpretacion: "Lo que empezaste, Julio, no se queda a medias en manos de Dios: este versículo promete que Él lo lleva hasta el final." },
    { texto: "He aquí que yo hago cosa nueva; pronto saldrá a luz; ¿no la conoceréis?", referencia: "Isaías 43:19", interpretacion: "'Cosa nueva' es literalmente lo que describe este versículo, Julio: Dios no solo repite lo de antes, también hace cosas nuevas contigo." },
    { texto: "Todo tiene su tiempo, y todo lo que se quiere debajo del cielo tiene su hora.", referencia: "Eclesiastés 3:1", interpretacion: "Cada proyecto tiene su momento, Julio. Este puede ser justo el tuyo, el tiempo correcto para empezar." },
    { texto: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.", referencia: "Josué 1:9", interpretacion: "'Esfuérzate y sé valiente' se repite para alguien que estaba por empezar algo enorme, Julio. Ese mismo ánimo aplica a lo que tú estás comenzando." },
    { texto: "Y dijeron: Levantémonos y edifiquemos. Así esforzaron sus manos para bien.", referencia: "Nehemías 2:18", interpretacion: "El pueblo dijo 'levantémonos y edifiquemos' después de sentirse animados juntos, Julio. A veces un nuevo proyecto empieza justo con esa decisión." },
    { texto: "El corazón del hombre piensa su camino; mas Jehová endereza sus pasos.", referencia: "Proverbios 16:9", interpretacion: "Puedes planear con cuidado, Julio, y aun así confiar en que Dios va guiando tus pasos en el camino, incluso los que no planeaste." },
    { texto: "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.", referencia: "Colosenses 3:23", interpretacion: "Hacer las cosas 'de corazón', Julio, cambia cómo se siente un proyecto nuevo: no solo por cumplir, sino con verdadero sentido." },
    { texto: "Sea la luz de Jehová nuestro Dios sobre nosotros... confirma la obra de nuestras manos.", referencia: "Salmos 90:17", interpretacion: "Pedir que Dios 'confirme la obra de tus manos', Julio, es reconocer que tu esfuerzo importa, y pedir que dé fruto." },
    { texto: "Vete de tu tierra... y haré de ti una nación grande.", referencia: "Génesis 12:1-2", interpretacion: "Abraham salió sin saber exactamente a dónde iba, Julio, confiando en la promesa. A veces un proyecto nuevo empieza justamente así, dando el paso sin tener todo resuelto." }
  ],
  satisfaccion: [
    { texto: "Porque sacia al alma menesterosa, Y llena de bien al alma hambrienta.", referencia: "Salmos 107:9", interpretacion: "La satisfacción aquí no depende de tener de todo, Julio: depende de que Dios mismo sacie lo que realmente necesitas." },
    { texto: "No lo digo porque tenga escasez, pues he aprendido a contentarme, cualquiera que sea mi situación.", referencia: "Filipenses 4:11", interpretacion: "Pablo dice que 'aprendió' a contentarse, Julio, como si fuera una habilidad que se desarrolla, no algo automático." },
    { texto: "De mañana sácianos de tu misericordia, Y cantaremos y nos alegraremos todos nuestros días.", referencia: "Salmos 90:14", interpretacion: "Pedir ser saciado 'de mañana' por la misericordia de Dios, Julio, es empezar el día desde un lugar de plenitud, no de carencia." },
    { texto: "Y Jesús les dijo: Yo soy el pan de vida; el que a mí viene, nunca tendrá hambre; y el que en mí cree, no tendrá sed jamás.", referencia: "Juan 6:35", interpretacion: "Jesús habla de un hambre y una sed que se sacian de verdad, Julio, no solo temporalmente." },
    { texto: "Pero gran ganancia es la piedad acompañada de contentamiento.", referencia: "1 Timoteo 6:6", interpretacion: "Contentamiento junto con piedad se describe aquí como 'gran ganancia', Julio: más valioso que acumular cosas." },
    { texto: "Como de meollo y de grosura será saciada mi alma, y con labios de júbilo te alabará mi boca.", referencia: "Salmos 63:5", interpretacion: "La imagen de un alma 'saciada' y labios que alaban con júbilo, Julio, describe una satisfacción que se nota hacia afuera también." },
    { texto: "El que sacia de bien tu boca de modo que te rejuvenezcas como el águila.", referencia: "Salmos 103:5", interpretacion: "'Rejuvenezcas como el águila' es una imagen fuerte, Julio, de renovación completa, no solo un alivio pasajero." },
    { texto: "No hay nada mejor para el hombre, sino que coma y beba, y que su alma se alegre en su trabajo.", referencia: "Eclesiastés 2:24", interpretacion: "Encontrar alegría en las cosas simples del día a día, Julio, este versículo lo llama algo bueno, no algo menor." },
    { texto: "La esperanza que se demora es tormento del corazón; pero árbol de vida es el deseo cumplido.", referencia: "Proverbios 13:12", interpretacion: "Este versículo reconoce lo difícil que es esperar algo que se demora, Julio, y también lo dulce que es cuando por fin se cumple." },
    { texto: "Deléitate asimismo en Jehová, Y él te concederá las peticiones de tu corazón.", referencia: "Salmos 37:4", interpretacion: "Deleitarte en Dios primero, Julio, y después ver cómo se alinean los deseos de tu corazón con lo que Él quiere darte." }
  ],
  adoracion: [
    { texto: "Venid, adoremos y postrémonos; arrodillémonos delante de Jehová nuestro Hacedor.", referencia: "Salmos 95:6", interpretacion: "Adorar aquí se describe casi como un gesto físico, Julio: postrarse, arrodillarse. A veces el cuerpo también participa de la adoración." },
    { texto: "Dios es Espíritu; y los que le adoran, en espíritu y en verdad es necesario que adoren.", referencia: "Juan 4:24", interpretacion: "'En espíritu y en verdad' importa más que el lugar o la forma exacta, Julio: Dios busca sinceridad en la adoración, no solo ritual." },
    { texto: "Todo lo que respira alabe a JAH. Aleluya.", referencia: "Salmos 150:6", interpretacion: "'Todo lo que respira', Julio, incluye absolutamente a todos, sin excepción. Adorar está al alcance de cualquiera que respire." },
    { texto: "Señor, digno eres de recibir la gloria y la honra y el poder; porque tú creaste todas las cosas.", referencia: "Apocalipsis 4:11", interpretacion: "Este versículo adora a Dios simplemente por ser el creador de todo, Julio: a veces adorar empieza solo por reconocer eso." },
    { texto: "Adorad a Jehová en la hermosura de la santidad; temed delante de él, toda la tierra.", referencia: "Salmos 96:9", interpretacion: "'La hermosura de la santidad' describe una adoración con reverencia, Julio, no casual, sino con asombro genuino." },
    { texto: "Bendeciré a Jehová en todo tiempo; su alabanza estará de continuo en mi boca.", referencia: "Salmos 34:1", interpretacion: "'En todo tiempo', dice, Julio, no solo cuando las cosas van bien. La adoración puede sostenerse incluso en los momentos difíciles." },
    { texto: "Cantad alegres a Dios, habitantes de toda la tierra. Servid a Jehová con alegría.", referencia: "Salmos 100:1-2", interpretacion: "La alegría aparece unida a la adoración aquí, Julio, como si servir a Dios con gozo fuera parte natural de adorarlo." },
    { texto: "Mas la hora viene, y ahora es, cuando los verdaderos adoradores adorarán al Padre en espíritu y en verdad.", referencia: "Juan 4:23", interpretacion: "Jesús dice que este tipo de adoración ya está disponible 'ahora', Julio: no hace falta esperar el momento perfecto." },
    { texto: "Grande es Jehová, y digno de suprema alabanza; y su grandeza es inescrutable.", referencia: "Salmos 145:3", interpretacion: "Reconocer que la grandeza de Dios es 'inescrutable', Julio, es admitir que no hace falta entenderlo todo para adorarlo." },
    { texto: "Ofrezcamos siempre a Dios, por medio de él, sacrificio de alabanza.", referencia: "Hebreos 13:15", interpretacion: "La alabanza se describe aquí como un sacrificio, Julio: algo que a veces cuesta ofrecer, especialmente en días difíciles, y aun así vale la pena." }
  ],
  celebracion: [
    { texto: "Este es el día que hizo Jehová; Nos gozaremos y alegraremos en él.", referencia: "Salmos 118:24", interpretacion: "Cada día tiene algo por lo cual celebrar, Julio, según este versículo: no solo las ocasiones especiales." },
    { texto: "Tiempo de endechar, y tiempo de bailar.", referencia: "Eclesiastés 3:4", interpretacion: "Hay 'tiempo de bailar', Julio, así como hay tiempo de otras cosas. Este es momento válido para celebrar sin culpa." },
    { texto: "Alaben su nombre con danza; con pandero y arpa a él canten.", referencia: "Salmos 149:3", interpretacion: "La celebración aquí incluye danza y música, Julio: una alegría que se expresa con todo el cuerpo, no solo por dentro." },
    { texto: "Y te alegrarás en tu fiesta solemne... porque Jehová tu Dios te habrá bendecido.", referencia: "Deuteronomio 16:14-15", interpretacion: "La celebración se describe como algo compartido, Julio: con la familia, con la comunidad. Celebrar junto a otros multiplica la alegría." },
    { texto: "Mas los justos se alegrarán; se gozarán delante de Dios, y saltarán de alegría.", referencia: "Salmos 68:3", interpretacion: "'Saltarán de alegría', dice, Julio: una celebración tan grande que se nota físicamente, no se puede contener." },
    { texto: "Los tornase de tristeza en alegría, y de luto en día bueno; que los hiciesen días de banquete y de gozo.", referencia: "Ester 9:22", interpretacion: "Este versículo describe un cambio radical, Julio: de tristeza a alegría, de luto a fiesta. A veces se celebra precisamente porque algo difícil se superó." },
    { texto: "Has cambiado mi lamento en baile; desataste mi cilicio, y me ceñiste de alegría.", referencia: "Salmos 30:11", interpretacion: "Cambiar 'lamento en baile', Julio, es una de las imágenes más hermosas de celebración después del dolor." },
    { texto: "Y fue también invitado Jesús y sus discípulos a las bodas.", referencia: "Juan 2:1-2", interpretacion: "Jesús mismo estuvo presente en una fiesta de bodas, Julio, disfrutando junto a otros. Celebrar no está fuera de lo espiritual, es parte de la vida buena." },
    { texto: "Por cuanto me alegraste, oh Jehová, con tus obras; en las obras de tus manos me gozo.", referencia: "Salmos 92:4", interpretacion: "Alegrarte por las 'obras' de Dios, Julio, invita a notar y celebrar cosas concretas, no solo sentir alegría en general." },
    { texto: "Serán para la casa de Judá gozo y alegría, y fiestas solemnes.", referencia: "Zacarías 8:19", interpretacion: "Este versículo convierte incluso tiempos de ayuno en fiestas de alegría, Julio: un recordatorio de que las cosas pueden cambiar para bien." }
  ],
  emocion_futuro: [
    { texto: "Porque ciertamente hay fin, Y tu esperanza no será cortada.", referencia: "Proverbios 23:18", interpretacion: "'Tu esperanza no será cortada', Julio, es una promesa directa sobre tu futuro: no se acaba de repente." },
    { texto: "Cosas que ojo no vio, ni oído oyó, ni han subido en corazón de hombre, son las que Dios ha preparado para los que le aman.", referencia: "1 Corintios 2:9", interpretacion: "Este versículo habla de cosas tan buenas, Julio, que ni siquiera se pueden imaginar del todo. Tu futuro puede sorprenderte para bien." },
    { texto: "Prosigo a la meta, al premio del supremo llamamiento de Dios en Cristo Jesús.", referencia: "Filipenses 3:14", interpretacion: "'Prosigo a la meta', Julio, describe movimiento hacia adelante, con emoción por lo que viene, no mirando solo hacia atrás." },
    { texto: "Tengo por cierto que las aflicciones del tiempo presente no son comparables con la gloria venidera que en nosotros ha de manifestarse.", referencia: "Romanos 8:18", interpretacion: "Lo que se viene, Julio, se describe como algo tan grande que hace ver pequeño lo difícil de ahora." },
    { texto: "Y el que estaba sentado en el trono dijo: He aquí, yo hago nuevas todas las cosas.", referencia: "Apocalipsis 21:5", interpretacion: "'Hago nuevas todas las cosas', Julio: una promesa de renovación que incluye tu propio futuro." },
    { texto: "Y a Aquel que es poderoso para hacer todas las cosas mucho más abundantemente de lo que pedimos o entendemos.", referencia: "Efesios 3:20", interpretacion: "Dios puede hacer 'mucho más abundantemente' de lo que imaginas, Julio: tu futuro no está limitado a lo que hoy puedes planear." },
    { texto: "Aunque tardare, espéralo, porque sin duda vendrá, no tardará.", referencia: "Habacuc 2:3", interpretacion: "Aunque algo tarde en llegar, Julio, este versículo asegura que sí viene. Vale la pena seguir esperándolo con emoción." },
    { texto: "Levántate, resplandece; porque ha venido tu luz, y la gloria de Jehová ha nacido sobre ti.", referencia: "Isaías 60:1", interpretacion: "'Levántate, resplandece', Julio, es una invitación a mirar hacia adelante con confianza, no a quedarte donde estás." },
    { texto: "Mas la senda de los justos es como la luz de la aurora, que va en aumento hasta que el día es perfecto.", referencia: "Proverbios 4:18", interpretacion: "El camino se describe como luz que va en aumento, Julio, cada vez más clara: así puede sentirse también tu futuro." },
    { texto: "Esperanza hay también para tu porvenir, dice Jehová.", referencia: "Jeremías 31:17", interpretacion: "Esperanza para tu porvenir, dice literalmente este versículo, Julio, específico sobre lo que viene, no solo sobre el presente." }
  ]
};

// Historias bíblicas breves por categoría (al menos 2 por categoría).
const HISTORIAS = {
  tristeza: [
    { titulo: "Jesús lloró", texto: "Julio, cuando Lázaro murió, sus hermanas María y Marta estaban destrozadas, y fueron a buscar a Jesús con el corazón partido. Aunque Jesús sabía que en minutos resucitaría a su amigo, cuando vio llorar a María y a los que la acompañaban, la Biblia dice simplemente: 'Jesús lloró' (Juan 11:35). No se apuró a dar explicaciones ni a minimizar el dolor: se detuvo a sentirlo junto a ellas. Eso te dice algo importante: no necesitas apurarte a 'estar bien'. Incluso Jesús se tomó su tiempo para llorar con quienes amaba. (Juan 11)" },
    { titulo: "Ana derrama su tristeza en oración", texto: "Ana era una mujer profundamente triste, Julio, porque no podía tener hijos, y otra mujer de su casa se burlaba de ella por eso. Lloraba tanto que hasta dejaba de comer. Un día fue al templo y oró con tanta angustia, moviendo los labios sin emitir sonido, que el sacerdote pensó que estaba borracha. Pero ella solo estaba derramando su tristeza delante de Dios, sin esconder nada. Con el tiempo, Dios le respondió y cambió su historia. A veces lo único que hace falta, Julio, es no guardarte la tristeza: dejarla salir delante de Alguien que sí escucha. (1 Samuel 1)" }
  ],
  ansiedad_miedo: [
    { titulo: "David y Goliat", texto: "Julio, ¿recuerdas la historia de David? Era solo un joven pastor, mucho más pequeño y débil que el gigante Goliat, que tenía aterrorizado a todo un ejército. Todos sentían miedo, menos David, no porque no sintiera nada, sino porque confiaba en algo más grande que su propio miedo: sabía que Dios estaba con él. Tomó solo una honda y cinco piedras, y con esa confianza derrotó al gigante que nadie más se atrevía a enfrentar. A veces tus miedos se ven enormes, como Goliat, pero no los enfrentas con tus propias fuerzas: los enfrentas con la certeza de que no estás solo. (1 Samuel 17)" },
    { titulo: "Jesús calma la tormenta", texto: "Una noche, Jesús y sus discípulos cruzaban el mar en una barca cuando se desató una tormenta tan fuerte que el agua empezaba a entrar y hasta los pescadores más experimentados creyeron que morirían. Mientras todos gritaban de miedo, Jesús dormía tranquilo en la popa. Lo despertaron desesperados, y Él simplemente se puso de pie, miró el viento y las olas, y dijo: 'Calla, enmudece.' Y todo quedó en calma. Julio, a veces la tormenta que sientes por dentro parece que va a hundirte, pero la misma paz que calmó ese mar puede calmar lo que hoy te inquieta a ti. (Marcos 4:35-41)" }
  ],
  soledad: [
    { titulo: "Elías en el desierto", texto: "Julio, después de una gran victoria, el profeta Elías terminó huyendo al desierto, agotado y convencido de que era el único que le quedaba fiel a Dios. Se sentó bajo un árbol y hasta pidió morir de lo solo y cansado que se sentía. Pero Dios no lo regañó por sentirse así: le mandó comida, dejó que durmiera, y después le habló con una voz suave, no en el terremoto ni en el fuego, sino en un silbo apacible. Y le reveló algo que Elías no sabía: no estaba tan solo como creía, había miles más como él. A veces la soledad exagera lo que en verdad está pasando, Julio. (1 Reyes 19)" },
    { titulo: "José, lejos de su familia", texto: "José fue vendido por sus propios hermanos y llevado a un país extraño, lejos de todo lo que conocía, Julio. Pasó años como esclavo y hasta en la cárcel, completamente solo, sin nadie de su familia cerca. Pero la Biblia dice varias veces algo importante: 'Jehová estaba con José' (Génesis 39:2). Su circunstancia era de soledad, pero su realidad no lo era del todo. Con el tiempo, esa compañía silenciosa lo llevó a un lugar que él nunca imaginó. Estar lejos de los tuyos no siempre significa estar realmente solo, Julio. (Génesis 37, 39)" }
  ],
  enojo: [
    { titulo: "Jonás se enoja bajo la planta", texto: "Julio, Jonás se enojó muchísimo cuando Dios perdonó a la ciudad de Nínive en lugar de destruirla como él esperaba. Se fue afuera, se sentó bajo una planta que Dios hizo crecer para darle sombra, y cuando la planta se secó al día siguiente, Jonás se enojó todavía más, esta vez por la planta. Dios le hizo una pregunta sencilla: '¿Haces bien en enojarte tanto?' Jonás estaba tan atrapado en su enojo que perdió de vista lo que realmente importaba. A veces, Julio, vale la pena hacernos esa misma pregunta antes de dejar que el enojo decida por nosotros. (Jonás 4)" },
    { titulo: "Moisés golpea la roca con ira", texto: "El pueblo se quejaba otra vez, y Moisés, cansado y frustrado, golpeó la roca con su vara en lugar de simplemente hablarle como Dios le había pedido. Fue un momento de enojo que se le salió de las manos, Julio, y tuvo consecuencias que él no esperaba. No es una historia para hacerte sentir culpable, sino para recordarte que hasta los líderes más pacientes tienen momentos de enojo, y que vale la pena hacer una pausa antes de actuar desde ahí. (Números 20:2-12)" }
  ],
  culpa: [
    { titulo: "Pedro es restaurado", texto: "Julio, Pedro había prometido que nunca abandonaría a Jesús, pero cuando las cosas se pusieron difíciles, lo negó tres veces, hasta jurar que ni lo conocía. Cuando se dio cuenta de lo que había hecho, salió y lloró amargamente: la culpa lo destrozó. Pero esa no fue la última escena de Pedro en la historia: después de la resurrección, Jesús lo buscó personalmente, junto a un fuego, y le dio la oportunidad de decir tres veces que lo amaba, una por cada negación. No lo dejó atrapado en su error. Tu peor momento tampoco tiene que ser tu final, Julio. (Lucas 22, Juan 21)" },
    { titulo: "El hijo pródigo regresa a casa", texto: "Un joven tomó su herencia, se fue lejos y la gastó toda en una vida desordenada, hasta quedar sin nada, Julio. Cargado de vergüenza, decidió volver a casa de su padre, preparando incluso un discurso pidiendo perdón, dispuesto a ser tratado como un simple sirviente. Pero cuando su padre lo vio venir a lo lejos, corrió hacia él, lo abrazó y organizó una fiesta para celebrar su regreso, antes de que el hijo terminara de disculparse. Así recibe Dios a quien vuelve, Julio: no con reproches, sino corriendo a tu encuentro. (Lucas 15:11-24)" }
  ],
  duda: [
    { titulo: "Tomás el incrédulo", texto: "Julio, Tomás no estaba presente cuando Jesús resucitado se apareció a los demás discípulos, y cuando se lo contaron, no les creyó: dijo que necesitaba verlo y tocarlo con sus propias manos para creer. Una semana después, Jesús se apareció de nuevo, esta vez con Tomás presente, y en lugar de reprenderlo, simplemente le mostró sus manos y le dijo que dejara de dudar y creyera. Tomás no fue descartado por sus dudas: fue encontrado en medio de ellas. Está bien necesitar algo más antes de creer del todo, Julio. (Juan 20:24-29)" },
    { titulo: "Pedro camina sobre el agua", texto: "Cuando Pedro vio a Jesús caminando sobre el mar en medio de una tormenta, le pidió permiso para ir hacia Él caminando también sobre el agua, y por un momento, increíblemente, lo logró. Pero al sentir el viento fuerte, empezó a dudar, y comenzó a hundirse. Gritó pidiendo ayuda, y de inmediato Jesús extendió la mano y lo sostuvo. Julio, tal vez hoy sientas que empiezas a hundirte en tus propias dudas: la buena noticia es que no necesitas resolverlas todas antes de pedir ayuda, solo necesitas extender la mano. (Mateo 14:22-33)" }
  ],
  gratitud: [
    { titulo: "El samaritano agradecido", texto: "Julio, diez hombres con una enfermedad grave le pidieron ayuda a Jesús, y los diez fueron sanados al instante. Pero de los diez, solo uno regresó corriendo, gritando de alegría y agradeciendo a gran voz, y encima era un extranjero, alguien de quien menos se esperaba esa reacción. Jesús notó la ausencia de los otros nueve y valoró profundamente el gesto de aquel que sí volvió. A veces recibimos tantas cosas buenas, Julio, que se nos olvida regresar a decir gracias. Ser el que sí vuelve, cambia algo por dentro. (Lucas 17:11-19)" },
    { titulo: "María y el perfume costoso", texto: "María tomó un perfume muy costoso, prácticamente los ahorros de un año, y lo derramó completo sobre los pies de Jesús como una forma de agradecerle todo lo que había hecho por su familia, especialmente resucitar a su hermano Lázaro. Algunos criticaron el gesto por parecer exagerado, pero Jesús lo defendió, porque entendía lo que había detrás: gratitud genuina, sin medir cuánto costaba. Julio, no toda gratitud tiene que ser silenciosa o pequeña: a veces se expresa a lo grande, sin miedo a lo que piensen los demás. (Juan 12:1-8)" }
  ],
  esperanza: [
    { titulo: "Noé y el arca", texto: "Julio, Dios le pidió a Noé que construyera un arca enorme, aunque no había señales de lluvia ni de un diluvio cercano. Noé pasó años construyendo algo basado únicamente en una promesa que todavía no se veía cumplida, probablemente en medio de burlas de los que lo rodeaban. Cuando finalmente llegó la lluvia, la esperanza de Noé no había sido en vano. Al final, hasta apareció un arcoíris, símbolo de una nueva promesa de Dios. A veces la esperanza significa seguir construyendo algo, aunque todavía no veas el resultado, Julio. (Génesis 6-9)" },
    { titulo: "Los huesos secos de Ezequiel", texto: "Dios llevó al profeta Ezequiel a un valle lleno de huesos secos, una imagen de algo completamente muerto y sin esperanza, y le preguntó: '¿Vivirán estos huesos?' Ezequiel respondió con honestidad: 'Señor, tú lo sabes.' Entonces, ante sus ojos, los huesos se unieron, se cubrieron de carne, y recibieron aliento de vida, hasta convertirse en un ejército enorme, completamente vivo. Julio, si algo en tu vida hoy se siente tan seco y sin esperanza como esos huesos, esta historia recuerda que Dios puede devolver vida incluso ahí donde parece que ya no queda nada. (Ezequiel 37:1-14)" }
  ],
  cansancio_estres: [
    { titulo: "Elías es alimentado y descansa", texto: "Julio, después de un gran esfuerzo, Elías quedó tan agotado física y emocionalmente que solo quería rendirse. En vez de exigirle más, un ángel lo dejó dormir, lo despertó suavemente para darle de comer, y lo dejó dormir otra vez. Recién después de descansar y comer, Elías tuvo fuerzas para seguir el camino que le esperaba. A veces lo que más necesitas antes de seguir adelante, Julio, no es un consejo: es descansar y ser cuidado. (1 Reyes 19:3-8)" },
    { titulo: "Jetro aconseja a Moisés a delegar", texto: "Moisés estaba agotado, atendiendo él solo, de la mañana a la noche, todos los problemas de un pueblo enorme. Su suegro Jetro lo vio y le dijo con cariño: 'No está bien lo que haces... desfallecerás del todo.' Le sugirió compartir la carga con otras personas capaces, en lugar de cargar con todo solo. Moisés escuchó el consejo y todo mejoró. Julio, pedir ayuda o repartir lo que cargas no es fracasar: es sabiduría, tal como se lo mostraron a Moisés. (Éxodo 18:13-24)" }
  ],
  duelo_perdida: [
    { titulo: "Lázaro es resucitado", texto: "Julio, cuando Lázaro murió, sus hermanas Marta y María estaban devastadas, y hasta le dijeron a Jesús: 'Si hubieras estado aquí, mi hermano no habría muerto.' Jesús no las corrigió por su dolor, lloró con ellas. Pero después caminó hasta la tumba y, con voz fuerte, dijo: '¡Lázaro, ven fuera!', y Lázaro salió vivo, todavía envuelto en las vendas del entierro. Esta historia no promete que cada pérdida se resuelva así, pero sí muestra algo central: Jesús tiene poder incluso sobre la muerte, y le importa profundamente el dolor de quienes se quedan. (Juan 11:1-44)" },
    { titulo: "David llora y se levanta", texto: "David lloró y ayunó intensamente mientras su hijo estaba gravemente enfermo, suplicándole a Dios por su vida. Pero cuando el niño murió, David hizo algo que sorprendió a todos: se levantó, se lavó, y volvió a comer. Cuando le preguntaron por qué, respondió que mientras el niño vivía, tenía sentido rogar y llorar con esperanza de un cambio; pero una vez que ya había pasado, él podía seguir viviendo, confiando en que algún día se reencontrarían. Julio, no hay una única forma correcta de vivir el duelo: David lloró primero, y después encontró la manera de seguir adelante. (2 Samuel 12:15-23)" }
  ],
  alegria: [
    { titulo: "María canta de alegría", texto: "Julio, cuando María recibió la noticia de que sería la madre de Jesús, en vez de solo asombrarse, estalló en un canto de alegría profunda, alabando a Dios con todo su ser. No era una alegría superficial: venía de sentirse vista y elegida por Dios en medio de una situación que también traía incertidumbre. Su alegría convivía con preguntas y desafíos por delante, y aun así decidió cantar. A veces la alegría no espera a que todo esté resuelto, Julio: puede nacer incluso en medio de lo incierto. (Lucas 1:46-55)" },
    { titulo: "El padre celebra el regreso de su hijo", texto: "Cuando el hijo que se había ido regresó a casa, su padre no solo lo perdonó: organizó una fiesta enorme, con el mejor vestido, un anillo, y hasta mataron el ternero engordado para celebrar. Dijo algo hermoso: 'porque este mi hijo muerto era, y ha revivido; se había perdido, y es hallado.' Su alegría era tan grande que no le importó lo que la gente pudiera pensar de esa celebración tan generosa. Julio, así celebra Dios cuando algo que estaba perdido, vuelve. (Lucas 15:22-24)" }
  ],
  paz_interior: [
    { titulo: "Jesús duerme en medio de la tormenta", texto: "Julio, mientras una tormenta violenta sacudía la barca y los discípulos, pescadores experimentados, temían por sus vidas, Jesús dormía tranquilo. No estaba ignorando el peligro: tenía una paz que no dependía de que el mar estuviera calmado. Cuando lo despertaron, calmó la tormenta con una palabra, pero también les hizo notar que esa misma paz podía haber sido de ellos, incluso antes de que Él actuara. A veces la paz no llega cuando cambia la tormenta, Julio, sino cuando confías en quien va contigo en la barca. (Marcos 4:35-41)" },
    { titulo: "Elías encuentra a Dios en el silbo apacible", texto: "Elías esperaba encontrar a Dios en un terremoto, en un viento fuerte, o en el fuego: cosas grandes y ruidosas. Pero Dios no estaba en ninguna de esas. Estaba en un 'silbo apacible y delicado', un sonido suave, casi un susurro. Julio, a veces buscamos paz en cosas grandes y dramáticas, cuando en realidad Dios suele hablarnos en la calma y el silencio, si nos detenemos a escuchar. (1 Reyes 19:11-13)" }
  ],
  amor: [
    { titulo: "El buen samaritano", texto: "Julio, un hombre fue asaltado y dejado malherido en el camino, y dos personas religiosas pasaron de largo sin ayudarlo. Pero un samaritano, de un grupo que normalmente era rechazado, se detuvo, curó sus heridas, lo llevó a un lugar seguro y hasta pagó de su bolsillo para que lo cuidaran. Jesús contó esta historia para mostrar que el amor de verdad no se fija en quién merece ayuda o quién no: simplemente actúa. Amar al prójimo, Julio, muchas veces se trata justamente de detenerse por alguien que ni conoces. (Lucas 10:25-37)" },
    { titulo: "Rut se queda con Noemí por amor", texto: "Cuando Noemí perdió a su esposo e hijos y decidió regresar sola a su tierra, le dijo a sus nueras que se fueran, que rehicieran su vida. Pero Rut se negó a dejarla, y le dijo unas palabras hermosas: 'A dondequiera que tú fueres, iré yo... tu pueblo será mi pueblo, y tu Dios mi Dios.' Rut eligió el amor y la lealtad incluso cuando nada la obligaba a quedarse. Julio, ese tipo de amor que elige quedarse, sin buscar nada a cambio, es de los más valiosos que existen. (Rut 1:16-17)" }
  ],
  fe_fortalecida: [
    { titulo: "Abraham confía en la promesa de Dios", texto: "Julio, Dios le prometió a Abraham un hijo cuando él y su esposa ya eran muy mayores, algo que parecía imposible. Aun así, Abraham confió en esa promesa, incluso cuando pasaron años sin que se cumpliera. Cuando finalmente nació Isaac, la fe de Abraham fue puesta a prueba de nuevo de una manera muy difícil, y él siguió confiando en que Dios cumpliría lo que había prometido, pase lo que pase. Su historia se recuerda como un ejemplo enorme de fe sostenida en el tiempo, no solo en un momento. (Génesis 15, 22)" },
    { titulo: "El centurión con gran fe", texto: "Un centurión romano le pidió a Jesús que sanara a su siervo, pero le dijo algo sorprendente: no hacía falta que Jesús fuera hasta su casa, bastaba con que dijera la palabra, así como él, siendo un hombre con autoridad, sabía que sus órdenes se cumplían sin tener que estar presente. Jesús se sorprendió y dijo que no había encontrado una fe tan grande en todo Israel. Julio, esta historia muestra que la fe no depende de ver todo resuelto frente a tus ojos: a veces se trata de confiar en la palabra, incluso a la distancia. (Mateo 8:5-13)" }
  ],
  proyecto_nuevo: [
    { titulo: "Nehemías reconstruye el muro", texto: "Julio, cuando Nehemías se enteró de que las murallas de Jerusalén estaban destruidas, no se quedó solo triste: organizó un plan, reunió a la gente y empezó la reconstrucción. Enfrentó burlas, amenazas y muchos obstáculos en el camino, pero mantuvo a la gente trabajando, incluso con herramienta en una mano y arma en la otra para protegerse. En poco tiempo, un proyecto que parecía imposible se completó. Julio, todo proyecto nuevo puede encontrarse con obstáculos, pero eso no significa que no se pueda terminar. (Nehemías 2, 4, 6)" },
    { titulo: "Bezaleel y la construcción del tabernáculo", texto: "Dios eligió específicamente a Bezaleel, llenándolo de sabiduría, inteligencia y habilidad especial, para liderar la construcción del tabernáculo, un proyecto enorme y detallado. No lo hizo solo: trabajó junto a muchas otras personas con distintos talentos, cada una aportando su parte. Julio, cuando empiezas algo nuevo, no necesitas tener todas las habilidades tú solo; a veces el proyecto se completa mejor cuando se construye en equipo. (Éxodo 31, 35-36)" }
  ],
  satisfaccion: [
    { titulo: "Salomón pide sabiduría, no riquezas", texto: "Julio, Dios le ofreció a Salomón lo que quisiera pedir, y en lugar de riquezas o poder, Salomón pidió sabiduría para gobernar bien a su pueblo. A Dios le agradó tanto esa petición que le dio no solo sabiduría, sino también riquezas y honra que ni había pedido. Salomón encontró una satisfacción profunda al pedir lo correcto, no lo más grande o llamativo. A veces la verdadera satisfacción, Julio, viene de desear lo que realmente importa. (1 Reyes 3:5-14)" },
    { titulo: "El maná de cada día", texto: "En el desierto, Dios proveía maná todos los días para alimentar al pueblo, pero solo lo suficiente para ese día: quien guardaba de más, se dañaba. Tuvieron que aprender a confiar en que cada día habría suficiente, sin necesidad de acumular con ansiedad. Julio, esta historia enseña algo importante sobre la satisfacción: a veces se encuentra no en tener de más, sino en confiar en que hoy tienes lo que necesitas. (Éxodo 16)" }
  ],
  adoracion: [
    { titulo: "David danza ante el arca", texto: "Julio, cuando el arca del pacto finalmente regresó a Jerusalén, el rey David se emocionó tanto que danzó con todas sus fuerzas delante de Dios, sin importarle su imagen de rey. Su esposa lo criticó por parecer poco digno de su posición, pero David respondió que estaba dispuesto a humillarse aún más, porque su adoración era genuina, no una actuación para quedar bien. Julio, la adoración real a veces no se preocupa por cómo se ve desde afuera. (2 Samuel 6:12-16)" },
    { titulo: "Los pastores adoran al recién nacido Jesús", texto: "Unos simples pastores, cuidando ovejas de noche, recibieron la noticia del nacimiento de Jesús a través de ángeles, y fueron corriendo a encontrarlo. Al verlo, se llenaron de asombro y regresaron glorificando y alabando a Dios por todo lo que habían visto y oído. No eran personas importantes ni religiosas destacadas: eran gente común que se encontró con algo tan grande que no pudo evitar adorar. Julio, no hace falta ser alguien especial para adorar de corazón; solo hace falta reconocer lo que Dios ha hecho. (Lucas 2:8-20)" }
  ],
  celebracion: [
    { titulo: "Las bodas de Caná", texto: "Julio, en una boda a la que Jesús fue invitado, se acabó el vino, algo que en esa cultura hubiera sido una vergüenza enorme para los anfitriones. Jesús convirtió agua en el mejor vino de la fiesta, asegurándose de que la celebración pudiera seguir sin interrupciones. Fue su primer milagro, y lo hizo simplemente para que una fiesta familiar pudiera continuar bien. Julio, hasta Dios se preocupa por que tus celebraciones sean plenas y alegres, no a medias. (Juan 2:1-11)" },
    { titulo: "La fiesta por el hijo que regresó", texto: "Cuando el hijo pródigo volvió a casa después de haberlo perdido todo, su padre no organizó una charla seria sobre sus errores: organizó una fiesta grande, con música, danza y el mejor banquete disponible. Quería que todos supieran y celebraran que su hijo, que se había perdido, había vuelto. Julio, hay momentos que merecen celebrarse en grande, especialmente cuando algo bueno regresa después de un tiempo difícil. (Lucas 15:22-24)" }
  ],
  emocion_futuro: [
    { titulo: "José y sus sueños cumplidos", texto: "Julio, cuando era joven, José tuvo sueños que anunciaban un futuro importante para él, aunque en ese momento parecía imposible, y hasta sus hermanos se burlaron y lo vendieron como esclavo por eso. Pasó por años difíciles, pero con el tiempo, esos sueños se cumplieron de una manera que superó lo que él mismo hubiera imaginado, llegando a gobernar en Egipto y salvando a su propia familia del hambre. Julio, lo que hoy solo es una ilusión o un sueño, puede ser el comienzo de algo que ni te imaginas todavía. (Génesis 37, 41-45)" },
    { titulo: "Planes de bien después del destierro", texto: "El pueblo de Israel estaba viviendo en el exilio, lejos de casa, sin saber cuánto tiempo duraría esa situación difícil. En medio de eso, Dios les envió un mensaje de esperanza a través del profeta Jeremías: tenía planes de bien para ellos, un futuro y una esperanza, y prometió escucharlos cuando lo buscaran de corazón. Julio, incluso en tiempos inciertos, se puede mirar hacia adelante confiando en que hay un buen futuro preparado. (Jeremías 29:10-14)" }
  ]
};

// Versículos generales de aliento (cuando no se detecta ninguna categoría en el texto libre)
const VERSICULOS_GENERALES = [
  { texto: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.", referencia: "Salmos 46:1" },
  { texto: "Todas las cosas ayudan a bien, a los que aman a Dios.", referencia: "Romanos 8:28" },
  { texto: "No temas, porque yo estoy contigo.", referencia: "Isaías 41:10" }
];

// Palabras clave (sin acentos, en minúsculas) para relacionar el texto libre con una categoría
const PALABRAS_CLAVE = {
  tristeza: ["triste", "tristeza", "llorar", "llanto", "dolor", "deprimido", "deprimida", "desanimado", "desanimada", "pena"],
  ansiedad_miedo: ["ansiedad", "ansioso", "ansiosa", "miedo", "temor", "nervios", "nervioso", "nerviosa", "panico", "preocupado", "preocupada", "angustia", "asustado", "asustada"],
  soledad: ["solo", "sola", "soledad", "abandonado", "abandonada", "aislado", "aislada", "nadie"],
  enojo: ["enojo", "enojado", "enojada", "ira", "furioso", "furiosa", "rabia", "molesto", "molesta", "bravo", "brava", "enfadado", "enfadada"],
  culpa: ["culpa", "culpable", "arrepentido", "arrepentida", "error", "pecado", "remordimiento"],
  duda: ["duda", "dudas", "inseguro", "insegura", "confundido", "confundida", "incertidumbre", "indeciso", "indecisa"],
  gratitud: ["gracias", "agradecido", "agradecida", "bendecido", "bendecida", "agradecer"],
  esperanza: ["esperanza", "esperanzado", "esperanzada", "desesperado", "desesperada"],
  cansancio_estres: ["cansado", "cansada", "cansancio", "estres", "estresado", "estresada", "agotado", "agotada", "agobiado", "agobiada"],
  duelo_perdida: ["duelo", "perdida", "perdi", "muerte", "murio", "fallecio", "luto"],
  alegria: ["alegre", "alegria", "feliz", "felicidad"],
  paz_interior: ["paz", "tranquilidad", "tranquilo", "tranquila", "calma"],
  amor: ["amor", "amar", "amado", "amada", "querido", "querida"],
  fe_fortalecida: ["fe", "creer", "confianza", "confiar"],
  proyecto_nuevo: ["proyecto", "comenzar", "empezar", "emprender", "meta", "emprendimiento"],
  satisfaccion: ["satisfecho", "satisfecha", "satisfaccion", "pleno", "plena", "realizado", "realizada"],
  adoracion: ["adorar", "adoracion", "alabar", "alabanza", "culto"],
  celebracion: ["celebrar", "celebracion", "fiesta", "festejar"],
  emocion_futuro: ["emocionado", "emocionada", "ilusion", "ilusionado", "ilusionada", "futuro", "porvenir"]
};

// ======================================================
// Lógica de la aplicación
// ======================================================

const pantallaCategorias = document.getElementById("pantalla-categorias");
const pantallaVersiculo = document.getElementById("pantalla-versiculo");
const gridCategorias = document.getElementById("grid-categorias");
const tituloCategoria = document.getElementById("titulo-categoria");
const textoVersiculo = document.getElementById("texto-versiculo");
const referenciaVersiculo = document.getElementById("referencia-versiculo");
const interpretacionVersiculo = document.getElementById("interpretacion-versiculo");
const detalleHistorias = document.getElementById("detalle-historias");
const contenedorHistorias = document.getElementById("contenedor-historias");
const btnOtro = document.getElementById("btn-otro");
const btnVolver = document.getElementById("btn-volver");
const textoSentimiento = document.getElementById("texto-sentimiento");
const btnBuscarTexto = document.getElementById("btn-buscar-texto");
const pantallaDespedida = document.getElementById("pantalla-despedida");
const btnCerrar1 = document.getElementById("btn-cerrar-1");
const btnCerrar2 = document.getElementById("btn-cerrar-2");

let categoriaActual = null;
const indicesUsadosPorCategoria = {};

CATEGORIAS.forEach((cat) => {
  const boton = document.createElement("button");
  boton.className = "boton-categoria";
  boton.textContent = `${cat.emoji} ${cat.label}`;
  boton.addEventListener("click", () => abrirCategoria(cat.id, cat.label));
  gridCategorias.appendChild(boton);
});

function abrirCategoria(id, label) {
  categoriaActual = id;
  tituloCategoria.textContent = label;
  pantallaCategorias.classList.add("oculto");
  pantallaVersiculo.classList.remove("oculto");
  mostrarVersiculoAleatorio(id);
  actualizarHistorias(id);
}

function mostrarVersiculoAleatorio(id) {
  const lista = VERSICULOS[id];
  if (!indicesUsadosPorCategoria[id]) {
    indicesUsadosPorCategoria[id] = [];
  }
  let usados = indicesUsadosPorCategoria[id];

  let disponibles = lista.map((_, i) => i).filter((i) => !usados.includes(i));
  if (disponibles.length === 0) {
    usados.length = 0;
    disponibles = lista.map((_, i) => i);
  }

  const indiceElegido = disponibles[Math.floor(Math.random() * disponibles.length)];
  usados.push(indiceElegido);

  const versiculo = lista[indiceElegido];
  textoVersiculo.textContent = `"${versiculo.texto}"`;
  referenciaVersiculo.textContent = versiculo.referencia;
  interpretacionVersiculo.textContent = versiculo.interpretacion;
  interpretacionVersiculo.classList.remove("oculto");
}

function actualizarHistorias(id) {
  const historias = HISTORIAS[id];
  if (!historias || historias.length === 0) {
    detalleHistorias.classList.add("oculto");
    contenedorHistorias.innerHTML = "";
    return;
  }
  detalleHistorias.classList.remove("oculto");
  detalleHistorias.open = false;

  const infoCategoria = CATEGORIAS.find((c) => c.id === id);
  const imagenHtml = infoCategoria && infoCategoria.imagen
    ? `<figure class="imagen-historia">
         <img src="${infoCategoria.imagen}" alt="Ilustración para la categoría ${infoCategoria.label}" loading="lazy">
         <figcaption>Ilustración: Gustave Doré</figcaption>
       </figure>`
    : "";

  const historiasHtml = historias
    .map((h) => `<div class="historia-item"><h3>${h.titulo}</h3><p>${h.texto}</p></div>`)
    .join("");

  contenedorHistorias.innerHTML = imagenHtml + historiasHtml;
}

function mostrarVersiculoGeneral() {
  const indice = Math.floor(Math.random() * VERSICULOS_GENERALES.length);
  const versiculo = VERSICULOS_GENERALES[indice];
  tituloCategoria.textContent = "Un mensaje para ti";
  textoVersiculo.textContent = `"${versiculo.texto}"`;
  referenciaVersiculo.textContent = versiculo.referencia;
  interpretacionVersiculo.textContent = "";
  interpretacionVersiculo.classList.add("oculto");
  detalleHistorias.classList.add("oculto");
  contenedorHistorias.innerHTML = "";
  pantallaCategorias.classList.add("oculto");
  pantallaVersiculo.classList.remove("oculto");
}

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function detectarCategoria(texto) {
  const textoNormalizado = normalizarTexto(texto);
  const palabras = textoNormalizado.split(/[^a-z0-9]+/).filter(Boolean);

  let mejorCategoria = null;
  let mejorPuntaje = 0;

  for (const catId in PALABRAS_CLAVE) {
    const claves = PALABRAS_CLAVE[catId];
    let puntaje = 0;
    palabras.forEach((palabra) => {
      if (claves.includes(palabra)) {
        puntaje++;
      }
    });
    if (puntaje > mejorPuntaje) {
      mejorPuntaje = puntaje;
      mejorCategoria = catId;
    }
  }

  return mejorCategoria;
}

btnOtro.addEventListener("click", () => {
  if (categoriaActual) {
    mostrarVersiculoAleatorio(categoriaActual);
  } else {
    mostrarVersiculoGeneral();
  }
});

btnVolver.addEventListener("click", () => {
  categoriaActual = null;
  pantallaVersiculo.classList.add("oculto");
  pantallaCategorias.classList.remove("oculto");
  textoSentimiento.value = "";
});

function mostrarDespedida() {
  pantallaCategorias.classList.add("oculto");
  pantallaVersiculo.classList.add("oculto");
  pantallaDespedida.classList.remove("oculto");
}

btnCerrar1.addEventListener("click", mostrarDespedida);
btnCerrar2.addEventListener("click", mostrarDespedida);

btnBuscarTexto.addEventListener("click", () => {
  const texto = textoSentimiento.value.trim();
  if (texto === "") {
    return;
  }

  const catDetectada = detectarCategoria(texto);

  if (catDetectada) {
    const infoCategoria = CATEGORIAS.find((c) => c.id === catDetectada);
    abrirCategoria(catDetectada, infoCategoria.label);
  } else {
    categoriaActual = null;
    mostrarVersiculoGeneral();
  }
});
