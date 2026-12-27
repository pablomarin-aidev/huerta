// Biblioteca de estudio. Una fuente por línea; el id no se cambia, porque de él cuelga el progreso guardado.
// [id, área, tipo, título, enlace, minutos del primer rato, idioma, sin pantalla, por qué]
window.AREAS = {ia:"IA por dentro", mate:"Matemáticas", info:"Informática de base", segu:"Seguridad", bio:"Biología", tierra:"Tierra y comida", cuerpo:"Cuerpo", fe:"Textos sagrados", idiomas:"Idiomas"};
window.TIPOS = {leer:"Leer", hacer:"Hacer", ver:"Ver", oir:"Oír", salir:"Salir"};
window.FUENTES = [
["ia-3b1b","ia","ver","Transformers, la tecnología detrás de los modelos","https://www.youtube.com/watch?v=wjZofJX0v4M",27,"en",0,"3Blue1Brown muestra con dibujos cómo una palabra se vuelve vector y cómo se predice la siguiente. Empieza aquí."],
["ia-dibujo","ia","hacer","Dibuja de memoria el camino de una frase por el modelo",null,15,"es",1,"Papel y lápiz: texto, tokens, vectores, atención, siguiente palabra. Lo que no puedas dibujar es lo que falta entender."],
["ia-alammar","ia","leer","The Illustrated Transformer","https://jalammar.github.io/illustrated-transformer/",30,"en",0,"El artículo ilustrado más usado para entender la atención paso a paso."],
["ia-agentes","ia","leer","Building effective agents","https://www.anthropic.com/engineering/building-effective-agents",25,"en",0,"Cuándo sirve un agente y cuándo basta algo más simple. Es de Anthropic, la empresa que hace a Claude: léelo sabiendo eso."],
["ia-ciclo","ia","hacer","Construye un agente mínimo con Ollama","https://docs.ollama.com/capabilities/tool-calling",50,"en",0,"Con tu qwen3:14b: un modelo, una herramienta y un ciclo. Sin librerías de agentes, para ver que no hay magia."],
["ia-react","ia","leer","ReAct: razonar y actuar","https://arxiv.org/abs/2210.03629",40,"en",0,"El estudio que juntó pensar y usar herramientas. Primera lectura: resumen, figuras y conclusión."],
["ia-hf","ia","hacer","Curso de agentes de Hugging Face","https://huggingface.co/learn/agents-course/es/unit0/introduction",45,"es",0,"Gratis y en español, con ejercicios. Para comparar con el agente que hiciste a mano."],
["ia-rag","ia","leer","RAG: darle conocimiento a un modelo","https://arxiv.org/abs/2005.11401",40,"en",0,"El origen de la «inyección de conocimiento»: buscar primero y contestar después."],
["ia-welch","ia","ver","El momento en que dejamos de entender la IA","https://www.youtube.com/watch?v=UZDiGooFs54",18,"en",0,"Welch Labs abre AlexNet por dentro. Estaba en tus guardados."],
["ia-karpathy","ia","hacer","Construye un GPT desde cero","https://www.youtube.com/watch?v=kCc8FmEb1nY",60,"en",0,"Karpathy lo escribe línea por línea. Son dos horas: hazlo en ratos, escribiendo tú el código."],
["ia-circuitos","ia","leer","Zoom In: mirar los circuitos de una red","https://distill.pub/2020/circuits/zoom-in/",40,"en",0,"Cómo se empieza a leer una red neuronal por dentro."],
["ia-rechazo","ia","leer","La negativa vive en una sola dirección","https://arxiv.org/abs/2406.11717",45,"en",0,"La meta de esta ruta: entender este estudio completo, con su álgebra y sus límites."],

["ma-vectores","mate","ver","Qué es un vector","https://www.youtube.com/watch?v=fNk_zzaMoSs",10,"en",0,"El primer capítulo de la serie de álgebra lineal de 3Blue1Brown."],
["ma-papel","mate","hacer","Proyecta un vector sobre otro, a mano",null,20,"es",1,"Dibuja (3,4) y proyéctalo sobre (1,0) y sobre (1,1). Después revisa con la fórmula. Es la misma operación del estudio de la negativa."],
["ma-lamento","mate","leer","El lamento de un matemático","https://worrydream.com/refs/Lockhart_2002_-_A_Mathematician%27s_Lament.pdf",30,"en",0,"Paul Lockhart explica por qué nos enseñaron mal algo que es un arte. Vale la pena imprimirlo."],
["ma-inmersivo","mate","hacer","Libro de álgebra lineal con figuras que se mueven","https://immersivemath.com/ila/index.html",30,"en",0,"Un libro de texto donde arrastras los vectores."],
["ma-prueba","mate","leer","Book of Proof","https://richardhammack.github.io/BookOfProof/",40,"en",0,"Libro gratis para aprender a demostrar. Es entrenamiento de lógica pura."],
["ma-euclides","mate","hacer","Euclides, libro I, proposición 1","https://mathcs.clarku.edu/~djoyce/elements/elements.html",25,"en",0,"Un triángulo equilátero con regla y compás, siguiendo un texto de hace 2.300 años."],
["ma-derivando","mate","ver","Derivando","https://www.youtube.com/@Derivando",10,"es",0,"Eduardo Sáenz de Cabezón, matemático, en videos cortos en español."],
["ma-mit","mate","ver","Álgebra lineal del MIT","https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/",50,"en",0,"El curso completo de Gilbert Strang, con ejercicios y soluciones."],

["in-binario","info","hacer","Cuenta en binario hasta 31 con una mano",null,10,"es",1,"Cada dedo es una potencia de dos: 1, 2, 4, 8, 16. Después suma 13 + 9 en binario, en papel."],
["in-nand","info","hacer","NandGame: arma un computador desde cero","https://nandgame.com/",30,"en",0,"Un juego. Empiezas con una compuerta y terminas con un procesador."],
["in-cpu","info","leer","Putting the «You» in CPU","https://cpu.land/",35,"en",0,"Qué pasa de verdad cuando abres un programa. Claro y con dibujos."],
["in-tetris","info","hacer","De la compuerta al Tetris","https://www.nand2tetris.org/",60,"en",0,"El curso serio: construyes el computador, el compilador y el sistema."],
["in-turing","info","leer","Turing, 1936","https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf",30,"en",0,"El artículo que definió qué es computar, antes de que existieran los computadores. Lee solo la sección 1."],
["in-mesh","info","leer","Meshtastic Colombia: radio sin internet","https://meshcolombia.co/configuracion/configuracion-nodos/",15,"es",0,"La comunidad que ya lo usa aquí, con la configuración para el país. Compra la placa de 902 a 928 MHz y usa la región ANZ."],
["in-alcance","info","salir","Mide hasta dónde llega tu radio",null,60,"es",1,"Con dos placas LoRa: una en una ventana alta y la otra contigo. Un mensaje por cuadra, y marcas el alcance en un mapa de papel."],
["in-ciecha","info","leer","Los artículos de Bartosz Ciechanowski","https://ciechanow.ski/",30,"en",0,"Relojes, motores, GPS y sonido explicados con piezas que mueves. De lo mejor que hay en internet."],

["se-bandit","segu","hacer","Bandit: tu primer reto","https://overthewire.org/wargames/bandit/",30,"en",0,"Un servidor hecho para practicar. Aprendes la terminal resolviendo niveles. Tienes permiso por diseño."],
["se-ley","segu","leer","Ley 1273 de 2009","https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=34492",15,"es",0,"Son pocas páginas y marcan la línea en Colombia. Léela antes de practicar."],
["se-port","segu","hacer","Web Security Academy","https://portswigger.net/web-security",45,"en",0,"Laboratorios gratis de fallas web, de los que hicieron Burp Suite."],
["se-darknet","segu","oir","Darknet Diaries","https://darknetdiaries.com/",60,"en",1,"Historias reales contadas por atacantes, defensores y víctimas. Para caminar oyendo."],
["se-attack","segu","leer","MITRE ATT&CK","https://attack.mitre.org/",20,"en",0,"El mapa de lo que hacen los atacantes en la vida real. Escoge una técnica y mira cómo se detecta."],
["se-confianza","segu","leer","Reflections on Trusting Trust","https://www.cs.cmu.edu/~rdriley/487/papers/Thompson_1984_ReflectionsonTrustingTrust.pdf",20,"en",0,"Ken Thompson muestra que no puedes confiar en un programa que no hiciste tú. Tres páginas famosas."],

["bi-celula","bio","ver","Dentro de una célula","https://learn.genetics.utah.edu/content/cells/insideacell/",15,"en",0,"Recorrido interactivo de la Universidad de Utah."],
["bi-adn","bio","hacer","Saca ADN en la cocina","https://learn.genetics.utah.edu/content/labs/extraction/howto/",40,"en",1,"Con una fruta, sal, jabón de loza y alcohol frío. Se ve a simple vista."],
["bi-inat","bio","salir","Identifica cinco seres vivos de tu cuadra","https://www.inaturalist.org/",30,"es",0,"Tomas la foto, la comunidad ayuda a identificar y tu registro queda disponible para la ciencia."],
["bi-suelo","bio","hacer","Mira qué hay en un puñado de tierra",null,20,"es",1,"Un frasco con tierra y agua, agitado y quieto un día: abajo arena, después limo, arriba arcilla. Así sabes qué suelo tienes."],
["bi-libro","bio","leer","Biology 2e","https://openstax.org/details/books/biology-2e",40,"en",0,"Libro universitario completo y gratis de OpenStax."],
["bi-darwin","bio","leer","El origen de las especies","https://www.gutenberg.org/ebooks/1228",30,"en",0,"Darwin de primera mano. Empieza por el capítulo 4, sobre la selección natural."],

["ti-cebolla","tierra","hacer","Una cebolla larga en un vaso con agua",null,5,"es",1,"La base con raíz, dos dedos de agua, junto a la ventana. Cambia el agua cada dos días."],
["ti-gingerbug","tierra","hacer","Arranca el gingerbug",null,15,"es",1,"2 cucharadas de jengibre con cáscara, 2 de azúcar y 500 ml de agua. Tapa con un trapo. Cada día, una más de cada uno."],
["ti-huerta","tierra","leer","Una huerta para todos, de la FAO","https://openknowledge.fao.org/handle/20.500.14283/i3846s",30,"es",0,"Manual ilustrado para aprender solo, hecho para familias de América Latina. Imprime el capítulo que vayas a usar."],
["ti-sena","tierra","hacer","Curso de agricultura ecológica del SENA","https://betowa.sena.edu.co/",40,"es",0,"Virtual, gratis y con certificado. Los cursos cortos duran 40 horas. Mira en el portal si hay cupo."],
["ti-utp","tierra","salir","Jardín Botánico de la UTP",null,120,"es",1,"Está en Pereira. Antes de ir, pregunta horarios y si siguen los viernes de huerta agroecológica: jardinbotanico@utp.edu.co."],
["ti-agrosavia","tierra","leer","Biblioteca de Agrosavia","https://repository.agrosavia.co/",25,"es",0,"Investigación hecha en Colombia. Busca un cultivo de clima medio, como plátano, aguacate o mora."],
["ti-finca","tierra","salir","Un día trabajando en una finca que ya funcione",null,360,"es",1,"Pide que te dejen trabajar, no que te den un paseo. Anota cuánta agua, cuánta plata y cuántas horas pide al día."],

["cu-rutina","cuerpo","hacer","La rutina de diez minutos",null,10,"es",1,"Saltitos 1 min, 20 giros, sentadilla profunda 30 s, 20 respiraciones, 20 rodillas arriba, 1 min sentado en los talones."],
["cu-judo","cuerpo","salir","Clase de prueba de judo en la Villa Olímpica","https://www.pereira.gov.co/recreacionydeporte/publicaciones/5505/coliseo-de-combate/",90,"es",1,"La Liga Risaraldense entrena en el Coliseo de Combates. La página muestra lunes y miércoles de 7 a 9 p. m., pero es vieja: confirma antes."],
["cu-caminar","cuerpo","salir","Camina una hora sin celular",null,60,"es",1,"Con una sola pregunta en la cabeza. Al volver, escribe media página a mano."],
["cu-oms","cuerpo","leer","Cuánto hay que moverse","https://www.who.int/es/news-room/fact-sheets/detail/physical-activity",10,"es",0,"La recomendación de la OMS y con qué se sustenta."],
["cu-suntzu","cuerpo","leer","El arte de la guerra","https://www.gutenberg.org/ebooks/132",20,"en",0,"Trece capítulos cortos. Uno por semana."],

["fe-tao","fe","leer","Tao Te King","https://es.wikisource.org/wiki/Tao_Te_King",15,"es",0,"81 poemas breves. Buen primer texto: uno al día, copiado a mano."],
["fe-popol","fe","leer","Popol Vuh","https://es.wikisource.org/wiki/Popol_Vuh",20,"es",0,"El libro maya quiché de los orígenes. Un texto sagrado de este continente."],
["fe-biblia","fe","leer","Génesis y Marcos","https://www.vatican.va/archive/ESL0506/_INDEX.HTM",25,"es",0,"El comienzo y el evangelio más corto, en la traducción que publica el Vaticano."],
["fe-yale","fe","ver","Introducción al Antiguo Testamento, Yale","https://oyc.yale.edu/religious-studies/rlst-145",45,"en",0,"La mirada histórica, para leer al lado de la de los creyentes."],
["fe-coran","fe","leer","El Corán","https://quran.com/es",20,"es",0,"Con traducción al español y recitación. Empieza por la sura 1 y la 12, la historia de José."],
["fe-dhamma","fe","leer","Dhammapada","https://suttacentral.net/dhp",15,"en",0,"Los versos budistas más conocidos, con varias traducciones para comparar."],
["fe-hablar","fe","salir","Pregúntale a un creyente qué le da su texto",null,60,"es",1,"Oye sin discutir. Lo que dice el libro y lo que significa para quien lo vive no siempre es lo mismo."],

["id-transfer","idiomas","oir","Language Transfer","https://www.languagetransfer.org/",15,"en",1,"Cursos gratis en audio que enseñan a pensar el idioma. El de inglés para hispanohablantes es en español."],
["id-lectura","idiomas","leer","Lectura extensiva","https://erfoundation.org/wordpress/",15,"en",0,"La idea de leer mucho y fácil. Explica cómo escoger libros de tu nivel."],
["id-anki","idiomas","hacer","Anki: repaso espaciado","https://apps.ankiweb.net/",15,"en",0,"Tarjetas que vuelven justo antes de que las olvides. Sirve para cualquier área."],
["id-memoria","idiomas","leer","Augmenting Long-term Memory","https://augmentingcognition.com/ltm.html",40,"en",0,"Michael Nielsen cuenta cómo usó tarjetas para entender artículos difíciles, no solo para memorizar."],
["id-hablar","idiomas","hacer","Habla cinco minutos solo, en voz alta",null,5,"es",1,"Cuenta tu día en el idioma que escojas. Anota las tres palabras que te faltaron."]
];
