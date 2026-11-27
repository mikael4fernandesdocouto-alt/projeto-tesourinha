export type GuideSection={title:string;paragraphs:string[];bullets?:string[]};
export type GuideFAQ={q:string;a:string};
export type Guide={
 slug:string;
 title:string;
 description:string;
 keyword:string;
 relatedCourse:string;
 intro:string;
 sections:GuideSection[];
 faq:GuideFAQ[];
};

export const guides:Guide[]=[
 {
  slug:'como-aprender-a-cortar-cabelo',
  title:'Como aprender a cortar cabelo: primeiros passos',
  description:'Veja como aprender a cortar cabelo, quais técnicas estudar e por que um curso de cabeleireiro com prática ajuda na formação profissional.',
  keyword:'aprender a cortar cabelo',
  relatedCourse:'cabeleireiro',
  intro:'Aprender a cortar cabelo exige mais do que observar um corte pronto. É necessário conhecer ferramentas, divisão do cabelo, ângulos, acabamento, biossegurança e atendimento. Uma formação organizada ajuda a transformar curiosidade em técnica.',
  sections:[
   {title:'O que estudar primeiro',paragraphs:['O início costuma envolver identificação dos tipos de cabelo, higienização, uso correto de pente e tesoura e construção de linhas de corte. Antes de buscar velocidade, vale desenvolver controle e precisão.'],bullets:['Higienização e preparação','Divisões e mechas-guia','Ângulos e elevações','Acabamento e conferência','Cuidados com ferramentas']},
   {title:'Como a prática ajuda no aprendizado',paragraphs:['A repetição supervisionada permite perceber erros de postura, tensão da mecha e simetria. Em um curso presencial, o aluno pode acompanhar demonstrações, tirar dúvidas e praticar uma sequência técnica com orientação.','Também é importante registrar a evolução e aprender a conversar com o cliente antes do serviço. O diagnóstico correto evita expectativas diferentes sobre comprimento e resultado.']},
   {title:'Qual curso procurar',paragraphs:['Procure um curso de cabeleireiro que combine fundamentos, prática, biossegurança e atendimento. Compare carga horária, conteúdo, materiais e formato das aulas. No Projeto Tesourinha, as condições de turma e matrícula devem ser confirmadas diretamente com a equipe.']},
  ],
  faq:[{q:'É possível aprender corte de cabelo do zero?',a:'Sim. Uma formação introdutória pode começar por ferramentas, divisões, ângulos e técnicas básicas antes de avançar.'},{q:'Quanto tempo leva para aprender?',a:'O tempo varia conforme a frequência de prática e o conteúdo do curso. A equipe pode informar a carga horária e o calendário da turma atual.'}],
 },
 {
  slug:'como-se-tornar-cabeleireiro-profissional',
  title:'Como se tornar cabeleireiro profissional',
  description:'Entenda como começar na profissão de cabeleireiro, quais habilidades desenvolver e como escolher um curso profissionalizante em São Paulo.',
  keyword:'como se tornar cabeleireiro',
  relatedCourse:'cabeleireiro',
  intro:'Quem deseja se tornar cabeleireiro profissional precisa desenvolver técnica, atendimento e rotina de trabalho. O caminho pode começar com um curso profissionalizante e continuar com prática, atualização e construção de portfólio.',
  sections:[
   {title:'Habilidades de um cabeleireiro',paragraphs:['Corte, escovação, tratamentos e noções de colorimetria fazem parte da base técnica. Organização, pontualidade, escuta e cuidado com higiene também influenciam a experiência do cliente.'],bullets:['Atendimento e diagnóstico','Corte e finalização','Tratamentos capilares','Coloração e mechas','Biossegurança']},
   {title:'Formação e prática profissional',paragraphs:['Um curso presencial permite aprender uma sequência de trabalho e praticar com orientação. Depois da formação inicial, exercícios frequentes e cursos de aperfeiçoamento ajudam a ampliar o repertório.','Fotos dos trabalhos, com autorização, podem formar um portfólio. Ele ajuda a acompanhar a evolução e apresentar técnicas já praticadas.']},
   {title:'Primeiros passos na carreira',paragraphs:['Antes de atender, organize materiais, defina quais serviços consegue executar com segurança e calcule tempo e custos. As possibilidades incluem salão, atendimento autônomo e aperfeiçoamento em áreas específicas.']},
  ],
  faq:[{q:'Preciso ter experiência para fazer curso de cabeleireiro?',a:'Cursos introdutórios normalmente recebem iniciantes, mas os requisitos devem ser confirmados com a equipe.'},{q:'O curso garante emprego?',a:'Nenhum curso deve prometer contratação. A formação desenvolve habilidades; oportunidades dependem também de prática, mercado e iniciativa profissional.'}],
 },
 {
  slug:'curso-de-cabeleireiro-vale-a-pena',
  title:'Curso de cabeleireiro vale a pena?',
  description:'Descubra quando um curso de cabeleireiro vale a pena, o que avaliar na formação e quais perguntas fazer antes da matrícula.',
  keyword:'curso de cabeleireiro vale a pena',
  relatedCourse:'cabeleireiro',
  intro:'Um curso de cabeleireiro pode valer a pena para quem busca uma primeira profissão, quer organizar conhecimentos aprendidos na prática ou pretende atualizar técnicas. A decisão deve considerar objetivos, conteúdo e disponibilidade para praticar.',
  sections:[
   {title:'Para quem o curso pode fazer sentido',paragraphs:['A formação pode ajudar iniciantes que precisam de uma base e profissionais que desejam revisar processos. Também pode ser um primeiro contato antes de escolher uma especialização em corte, cor ou penteados.']},
   {title:'O que comparar antes de escolher',paragraphs:['Não escolha somente pelo nome do curso. Consulte a programação, carga horária, experiência prática, materiais e forma de orientação. Pergunte também sobre calendário, certificado e condições de matrícula.'],bullets:['Conteúdo das aulas','Tempo dedicado à prática','Materiais necessários','Horários e localização','Condições de inscrição']},
   {title:'Como aproveitar melhor a formação',paragraphs:['Reserve tempo para praticar, anotar dúvidas e revisar cada técnica. Evolução profissional exige continuidade depois das aulas, com estudo, observação e execução responsável.']},
  ],
  faq:[{q:'Curso de cabeleireiro serve para iniciantes?',a:'Pode servir, desde que a turma comece pelos fundamentos. Confirme o nível do curso antes da inscrição.'},{q:'Como saber se há bolsas?',a:'Bolsas dependem do processo seletivo e da disponibilidade. Consulte diretamente o Projeto Tesourinha.'}],
 },
 {
  slug:'como-aprender-barbearia-do-zero',
  title:'Como aprender barbearia do zero',
  description:'Guia para aprender barbearia do zero: ferramentas, cortes masculinos, barba, biossegurança e formação profissional.',
  keyword:'aprender barbearia do zero',
  relatedCourse:'barbearia',
  intro:'Aprender barbearia do zero envolve dominar máquinas, tesouras e pentes, entender formatos de corte e seguir cuidados de higiene. A evolução acontece por etapas, começando pelo controle das ferramentas.',
  sections:[
   {title:'Fundamentos para começar',paragraphs:['Antes de executar degradês complexos, aprenda posições da máquina, pentes de altura, linhas de transição e acabamento. Na barba, preparação da pele e uso seguro das ferramentas são essenciais.'],bullets:['Máquina e pentes de altura','Tesoura e pente','Degradê e acabamento','Modelagem de barba','Higiene e biossegurança']},
   {title:'Por que praticar com orientação',paragraphs:['A orientação ajuda a identificar marcas no degradê, diferenças de simetria e postura inadequada. Uma sequência clara de treino reduz improvisos e melhora o controle.']},
   {title:'Como escolher um curso de barbearia',paragraphs:['Verifique se o curso apresenta fundamentos, cortes, barba, cuidados com a pele e prática. Confirme horários, materiais e nível da turma antes de se inscrever.']},
  ],
  faq:[{q:'Dá para aprender barbearia sem experiência?',a:'Sim, começando pelos fundamentos e praticando progressivamente.'},{q:'Quais ferramentas são usadas?',a:'Máquina, pentes de altura, tesoura, pente, navalhete e itens de higiene estão entre as ferramentas comuns. A lista varia por curso.'}],
 },
 {
  slug:'como-se-tornar-barbeiro-profissional',
  title:'Como se tornar barbeiro profissional',
  description:'Saiba como iniciar a carreira de barbeiro, desenvolver técnica, montar portfólio e buscar um curso de barbearia em São Paulo.',
  keyword:'como se tornar barbeiro',
  relatedCourse:'barbearia',
  intro:'Tornar-se barbeiro profissional exige técnica consistente, higiene, atendimento e prática. Um curso pode organizar o aprendizado, mas a evolução continua com repetição, análise dos resultados e atualização.',
  sections:[
   {title:'Da formação ao primeiro atendimento',paragraphs:['Comece por cortes fundamentais e só ofereça serviços que consegue executar com segurança. Aprenda a identificar o pedido do cliente, explicar possibilidades e confirmar comprimento antes de cortar.']},
   {title:'Construindo técnica e portfólio',paragraphs:['Fotografe cortes autorizados em boa iluminação e registre diferentes ângulos. Mais importante que quantidade é mostrar trabalhos reais e evolução.'],bullets:['Pratique transições e acabamento','Revise higiene entre atendimentos','Controle o tempo do serviço','Peça retorno sobre o resultado']},
   {title:'Possibilidades de atuação',paragraphs:['O barbeiro pode trabalhar em barbearias, salões ou como autônomo. Cada formato envolve custos, agenda e responsabilidades diferentes. Planejamento e atendimento responsável ajudam a construir confiança.']},
  ],
  faq:[{q:'Preciso comprar ferramentas antes do curso?',a:'Consulte a lista de materiais da turma antes de comprar, pois alguns itens podem estar disponíveis para uso em aula.'},{q:'Barbearia tem certificado?',a:'As condições de emissão devem ser confirmadas diretamente com a instituição.'}],
 },
 {
  slug:'como-aprender-design-de-sobrancelhas',
  title:'Como aprender design de sobrancelhas',
  description:'Conheça os fundamentos do design de sobrancelhas: visagismo, marcação, pinça, henna, higiene e atendimento.',
  keyword:'aprender design de sobrancelhas',
  relatedCourse:'sobrancelhas',
  intro:'O design de sobrancelhas busca harmonizar o desenho sem ignorar características naturais. Para aprender, é importante estudar marcação, simetria, uso de pinça, aplicação de produtos e cuidados de higiene.',
  sections:[
   {title:'O que faz parte do aprendizado',paragraphs:['A formação começa com observação do rosto e dos fios. A marcação orienta o desenho, enquanto a retirada deve ser feita com cautela para preservar o formato e evitar excessos.'],bullets:['Noções de visagismo','Mapeamento e marcação','Uso correto da pinça','Aplicação de henna','Higiene dos materiais']},
   {title:'Prática e atendimento',paragraphs:['Antes do procedimento, converse sobre preferências, sensibilidades e resultados esperados. A prática supervisionada ajuda a desenvolver simetria e controle.']},
   {title:'Como começar na área',paragraphs:['Depois da formação, pratique dentro das técnicas aprendidas, mantenha materiais organizados e registre trabalhos autorizados. Informe com clareza quais procedimentos oferece.']},
  ],
  faq:[{q:'Design de sobrancelhas é indicado para iniciantes?',a:'Pode ser, desde que o curso ensine marcação, segurança e fundamentos antes da prática.'},{q:'O curso inclui henna?',a:'O conteúdo divulgado inclui aplicação de henna, mas confirme a programação da turma atual.'}],
 },
 {
  slug:'como-comecar-a-trabalhar-com-depilacao',
  title:'Como começar a trabalhar com depilação',
  description:'Veja como iniciar na depilação profissional, estudar técnicas com cera, biossegurança, avaliação e cuidados pré e pós-procedimento.',
  keyword:'trabalhar com depilação',
  relatedCourse:'depilacao',
  intro:'Para trabalhar com depilação, é necessário aprender técnicas, avaliação do cliente, higiene e cuidados com a pele. A formação deve priorizar segurança e limites de atuação.',
  sections:[
   {title:'Conhecimentos importantes',paragraphs:['Diferentes ceras e regiões do corpo pedem técnicas específicas. Também é necessário reconhecer situações em que o procedimento deve ser adiado e orientar cuidados antes e depois.'],bullets:['Ficha de avaliação','Cera fria, quente e roll-on','Cuidados pré e pós-depilação','Uso de descartáveis','Organização do ambiente']},
   {title:'Biossegurança no atendimento',paragraphs:['Luvas e itens descartáveis devem ser usados conforme o procedimento. Superfícies, equipamentos e materiais precisam seguir uma rotina de higiene entre atendimentos.']},
   {title:'Planejando os primeiros serviços',paragraphs:['Comece com técnicas treinadas e organize agenda, materiais e tempo. Valores e condições de atendimento devem considerar insumos, espaço e experiência, sem prometer resultados irreais.']},
  ],
  faq:[{q:'Preciso ter experiência para aprender depilação?',a:'Uma turma introdutória pode receber iniciantes. Confirme os pré-requisitos.'},{q:'Quais materiais são usados?',a:'A lista pode incluir luvas, máscara, algodão, gaze e palitos, além dos itens específicos para cera. Consulte a turma atual.'}],
 },
 {
  slug:'como-aprender-lash-design',
  title:'Como aprender Lash Design',
  description:'Entenda como aprender Lash Design, estudar aplicação de cílios, seleção de materiais, colagem, remoção e cuidados de manutenção.',
  keyword:'aprender Lash Design',
  relatedCourse:'lash-design',
  intro:'Lash Design exige precisão, conhecimento de materiais, higiene e respeito às características dos cílios naturais. A prática deve acontecer de forma gradual e orientada.',
  sections:[
   {title:'O que estudar no início',paragraphs:['O aluno precisa reconhecer tipos, tamanhos e curvaturas, além de aprender seleção, isolamento, colagem e remoção. A escolha não deve considerar apenas aparência, mas também os cílios naturais.'],bullets:['Tipos e tamanhos de cílios','Isolamento e aplicação','Fio a fio e volumes','Colagem e remoção','Manutenção e cuidados']},
   {title:'Segurança e organização',paragraphs:['Ambiente, mãos, pinças e materiais precisam seguir cuidados de higiene. A comunicação também é essencial para entender sensibilidades e explicar manutenção.']},
   {title:'Como escolher a formação',paragraphs:['Compare conteúdo, tempo de prática e materiais. Um curso intensivo pode apresentar técnicas específicas, mas o desenvolvimento de precisão exige continuidade depois das aulas.']},
  ],
  faq:[{q:'Lash Design pode ser aprendido do zero?',a:'Sim, quando a formação começa por materiais, segurança, isolamento e aplicação básica.'},{q:'O material está incluído?',a:'A fonte do curso informa material para uso em sala, mas confirme as condições da turma atual.'}],
 },
 {
  slug:'como-trabalhar-com-banho-e-tosa',
  title:'Como trabalhar com banho e tosa',
  description:'Saiba como começar em banho e tosa, estudar comportamento animal, higiene, ferramentas, escovação e técnicas de tosa.',
  keyword:'trabalhar com banho e tosa',
  relatedCourse:'banho-e-tosa',
  intro:'Trabalhar com banho e tosa exige cuidado técnico e responsabilidade com o bem-estar animal. Além de higiene e acabamento, a formação precisa abordar comportamento, ferramentas e segurança.',
  sections:[
   {title:'O que um iniciante precisa aprender',paragraphs:['O profissional deve reconhecer escovas, pentes e equipamentos, entender etapas do banho e aprender cuidados com olhos, ouvidos, dentes e unhas dentro de sua formação.'],bullets:['Comportamento e contenção segura','Identificação de materiais','Banho, secagem e escovação','Técnicas de tosa','Higiene e organização']},
   {title:'Bem-estar vem antes da estética',paragraphs:['Cada animal reage de maneira diferente. Forçar um procedimento pode aumentar o risco. O profissional precisa observar sinais de desconforto e respeitar limites.']},
   {title:'Formação e entrada no mercado',paragraphs:['Um curso presencial permite conhecer equipamentos e praticar procedimentos orientados. Depois, as possibilidades incluem pet shops e serviços especializados, sempre dentro da experiência adquirida.']},
  ],
  faq:[{q:'Preciso conhecer animais antes do curso?',a:'Experiência ajuda, mas cursos introdutórios podem ensinar fundamentos. Confirme os requisitos.'},{q:'O material é fornecido?',a:'A página do curso informa material para uso em sala incluso; confirme com a equipe antes da matrícula.'}],
 },
 {
  slug:'como-escolher-um-curso-de-beleza',
  title:'Como escolher um curso profissionalizante de beleza',
  description:'Compare cursos de beleza em São Paulo e saiba avaliar conteúdo, prática, carga horária, materiais, localização e objetivos profissionais.',
  keyword:'curso profissionalizante de beleza',
  relatedCourse:'cabeleireiro',
  intro:'Escolher um curso profissionalizante de beleza começa por entender qual rotina combina com você. Cabelo, barbearia, estética e cuidados pet exigem habilidades e ambientes de trabalho diferentes.',
  sections:[
   {title:'Defina seu objetivo',paragraphs:['Pense se busca a primeira profissão, aperfeiçoamento ou contato inicial com uma área. Essa resposta ajuda a escolher entre uma formação mais ampla e um curso específico.']},
   {title:'Compare informações reais',paragraphs:['Confira conteúdo, duração, horários, prática, materiais, localização e condições de inscrição. Se alguma informação não estiver clara, pergunte antes da matrícula.'],bullets:['Programa das aulas','Carga horária','Experiência prática','Materiais e equipamentos','Processo de inscrição']},
   {title:'Visite ou converse com a equipe',paragraphs:['Conhecer o espaço e tirar dúvidas ajuda a entender a rotina. No Projeto Tesourinha, fale com a equipe para confirmar vagas, calendário, valores e seleção para bolsas.']},
  ],
  faq:[{q:'Qual curso de beleza escolher primeiro?',a:'Escolha pela atividade que deseja praticar e pela rotina profissional que procura. Compare o conteúdo de cada formação.'},{q:'Há cursos presenciais em São Paulo?',a:'O Projeto Tesourinha divulga cursos presenciais em sua sede na Avenida Ibirapuera, em São Paulo.'}],
 },
 {
  slug:'curso-profissionalizante-para-primeiro-emprego',
  title:'Curso profissionalizante para começar uma profissão',
  description:'Veja como um curso profissionalizante pode ajudar a desenvolver habilidades práticas para começar uma profissão na área da beleza.',
  keyword:'curso profissionalizante primeiro emprego',
  relatedCourse:'cabeleireiro',
  intro:'Um curso profissionalizante pode ser o começo de uma trajetória, mas não substitui prática e busca por oportunidades. Na área da beleza, o aprendizado técnico se combina com atendimento, organização e responsabilidade.',
  sections:[
   {title:'O que a formação pode desenvolver',paragraphs:['Aulas teóricas e práticas ajudam a conhecer ferramentas, executar procedimentos e entender a rotina. Também podem desenvolver comunicação, pontualidade e cuidado com o ambiente.']},
   {title:'Como se preparar para oportunidades',paragraphs:['Monte um portfólio autorizado, descreva com honestidade as técnicas aprendidas e continue praticando. Prepare um currículo simples e pesquise salões, barbearias, clínicas e pet shops conforme a área.'],bullets:['Registre trabalhos reais','Organize certificados e contatos','Treine apresentação profissional','Pesquise oportunidades locais']},
   {title:'Escolha uma área para começar',paragraphs:['Cabeleireiro, barbearia, design de sobrancelhas, depilação, Lash Design e banho e tosa são caminhos diferentes. Explore os cursos e converse com a equipe antes de decidir.']},
  ],
  faq:[{q:'Curso profissionalizante garante emprego?',a:'Não. Ele desenvolve habilidades, mas contratação depende de vagas, prática, perfil e outros fatores.'},{q:'Menores podem participar?',a:'O FAQ informa cursos para jovens acima de 14 anos, com acompanhamento dos responsáveis na matrícula. Confirme as regras do curso escolhido.'}],
 },
 {
  slug:'cursos-de-beleza-em-sao-paulo',
  title:'Cursos de beleza em São Paulo: conheça as opções',
  description:'Conheça cursos presenciais de cabeleireiro, barbearia, estética, sobrancelhas, depilação e Lash Design em São Paulo.',
  keyword:'cursos de beleza em São Paulo',
  relatedCourse:'cabeleireiro',
  intro:'Quem procura cursos de beleza em São Paulo encontra opções para iniciar uma profissão ou aperfeiçoar técnicas. Antes de escolher, compare o tipo de atividade, o conteúdo e a disponibilidade para aulas presenciais.',
  sections:[
   {title:'Áreas de formação em beleza',paragraphs:['O Projeto Tesourinha apresenta formações em cabelos, barbearia e estética. Cada área tem técnicas, materiais e possibilidades de atuação próprias.'],bullets:['Curso de cabeleireiro','Curso de barbearia','Design de sobrancelhas','Curso de depilação','Lash Design']},
   {title:'Por que considerar aulas presenciais',paragraphs:['A prática acompanhada ajuda a corrigir postura, uso de ferramentas e sequência do procedimento. Também permite tirar dúvidas durante demonstrações.']},
   {title:'Localização e inscrição',paragraphs:['As aulas são divulgadas como presenciais na sede do Projeto Tesourinha, na Avenida Ibirapuera, 3501, em São Paulo. Confirme calendário, vagas e condições diretamente com a equipe.']},
  ],
  faq:[{q:'Onde ficam os cursos do Projeto Tesourinha?',a:'Na Avenida Ibirapuera, 3501, Indianópolis, São Paulo. Confirme o acesso antes da visita.'},{q:'Como consultar vagas?',a:'Use o WhatsApp do projeto para perguntar sobre curso, turma, horários e inscrição.'}],
 },
];

export const guideBySlug=(slug:string)=>guides.find(guide=>guide.slug===slug);
