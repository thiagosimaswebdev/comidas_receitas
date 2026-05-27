import { Recipe, BlogPost, UserPreferences } from '../types';

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Petit Gâteau de Doce de Leite com Sorvete',
    description: 'Um clássico irresistível com um toque latino de doce de leite cremoso. Casquinha levemente assada por fora e um recheio quente e fluído por dentro, servido com sorvete de creme caseiro.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=1200',
    category: 'Sobremesa',
    ingredients: ['doce de leite', 'manteiga', 'ovo', 'gema', 'farinha de trigo', 'açúcar', 'sorvete de creme'],
    detailedIngredients: [
      { name: 'Doce de leite cremoso', amount: '200g' },
      { name: 'Manteiga sem sal', amount: '100g' },
      { name: 'Ovos inteiros', amount: '2 unidades' },
      { name: 'Gemas de ovo', amount: '2 unidades' },
      { name: 'Farinha de trigo', amount: '4 colheres de sopa' },
      { name: 'Açúcar refinado', amount: '2 colheres de sopa' },
      { name: 'Sorvete de creme para acompanhar', amount: '4 bolas' }
    ],
    instructions: [
      'Derreta a manteiga junto com o doce de leite em banho-maria ou no micro-ondas até formar um creme homogêneo e liso.',
      'Em outra tigela, bata levemente os ovos inteiros, as gemas e o açúcar com um batedor (fouet) até começar a espumar.',
      'Incorpore a mistura de doce de leite com os ovos batidos delicadamente.',
      'Peneire a farinha de trigo sobre a massa e misture suavemente apenas até incorporar tudo, sem bater demais.',
      'Unte pequenas forminhas de petit gâteau com manteiga e farinha (ou cacau em pó).',
      'Despeje a massa nas forminhas, deixando cerca de 1 cm da borda livre.',
      'Asse em forno preaquecido a 200°C por cerca de 8 a 10 minutos. O topo deve estar seco, mas as forminhas ainda devem chacoalhar levemente no centro.',
      'Desenforme quente diretamente no prato de servir e sirva imediatamente com uma bola generosa de sorvete de creme.'
    ],
    prepTime: 15,
    cookTime: 10,
    difficulty: 'Médio',
    servings: 4,
    tags: ['Gourmet', 'Chocolate/Caramelo', 'Rápido'],
    reviews: [
      {
        id: 'rev-1',
        userName: 'Mariana Silva',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        comment: 'Ficou absolutamente sublime! O centro escorreu perfeitamente. Dica: assei exatamente por 8 minutos e meio no meu forno elétrico.',
        date: '2026-05-15'
      },
      {
        id: 'rev-2',
        userName: 'Rodrigo Costa',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
        rating: 4,
        comment: 'Uma delícia! Usei um doce de leite uruguaio bem escuro e encorpado. É muito importante pré-aquecer bem o forno.',
        date: '2026-05-20'
      }
    ],
    author: 'Chef Patissier Lucas',
    createdAt: '2026-05-10'
  },
  {
    id: '2',
    title: 'Risoto de Cogumelos Frescos com Azeite de Trufas',
    description: 'Um creme aveludado de arroz arbório cozido lentamente com um caldo caseiro aromático de ervas, finalizado com uma seleção de cogumelos salteados na manteiga, queijo parmesão ralado na hora e perfume de azeite trufado.',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=1200',
    category: 'Prato Principal',
    ingredients: ['arroz arbório', 'shimeji', 'shiitake', 'cogumelo paris', 'cebola', 'alho', 'vinho branco seco', 'manteiga', 'queijo parmesão', 'azeite trufado'],
    detailedIngredients: [
      { name: 'Arroz Arbório', amount: '320g' },
      { name: 'Cogumelos frescos mistos (shiitake, shimeji e paris)', amount: '300g' },
      { name: 'Vinho branco seco', amount: '150ml' },
      { name: 'Cebola roxa bem picada', amount: '1 unidade' },
      { name: 'Dentes de alho picados', amount: '2 unidades' },
      { name: 'Manteiga sem sal gelada', amount: '3 colheres de sopa' },
      { name: 'Queijo parmesão Grana Padano ralado', amount: '80g' },
      { name: 'Caldo de legumes caseiro fervente', amount: '1.2 litros' },
      { name: 'Azeite de trufas brancas', amount: '1 colher de sopa' },
      { name: 'Páprica e tomilho fresco', amount: 'a gosto' }
    ],
    instructions: [
      'Em uma frigideira bem quente, doure os cogumelos fatiados na metade da manteiga com uma pitada de sal e folhas de tomilho. Reserve.',
      'Em uma panela de fundo grosso, aqueça um fio de azeite e doure a cebola e o alho picados.',
      'Adicione o arroz arbório e refogue por 2 minutos, mexendo sempre para selar os grãos.',
      'Derrame o vinho branco seco e mexa até evaporar completamente nas laterais da panela.',
      'Comece a adicionar o caldo de legumes quente, concha por concha, mexendo constantemente. Adicione outra concha conforme o arroz absorve a anterior.',
      'Após 16-18 minutos (o grão deve estar "al dente"), adicione os cogumelos salteados (reserve um pouco para decorar).',
      'Desligue o fogo. Adicione a manteiga gelada restante e o queijo parmesão ralado fino.',
      'Mexa vigorosamente em movimentos circulares para emulsionar o caldo e criar a cremosidade clássica do risoto (mantecatura).',
      'Sirva imediatamente decorado com os cogumelos reservados e regue com algumas gotas aromáticas do azeite trufado.'
    ],
    prepTime: 20,
    cookTime: 25,
    difficulty: 'Fácil',
    servings: 4,
    tags: ['Vegetariano', 'Sem Glúten', 'Gourmet'],
    reviews: [
      {
        id: 'rev-3',
        userName: 'Ana Paula Reis',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        comment: 'Absolutamente delicioso e reconfortante! O processo de mexer sem parar vale cada segundo. Fica extremamente cremoso.',
        date: '2026-05-22'
      }
    ],
    author: 'Chef Roberta Ferraz',
    createdAt: '2026-05-12'
  },
  {
    id: '3',
    title: 'Pavlova Elegante de Frutas Vermelhas com Pistache',
    description: 'Um disco de merengue gracioso com exterior levemente crocante e interior macio que se assemelha a marshmallow, coberto por creme de baunilha leve, calda ácida de frutas vermelhas e pistache tostado.',
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=1200',
    category: 'Sobremesa',
    ingredients: ['clara de ovo', 'açúcar refinado', 'amido de milho', 'vinagre de maçã', 'creme de leite fresco', 'baunilha', 'morango', 'framboesa', 'mirtilo', 'pistache'],
    detailedIngredients: [
      { name: 'Claras de ovo frescas', amount: '4 unidades' },
      { name: 'Açúcar refinado fino', amount: '220g' },
      { name: 'Amido de milho (Maizena)', amount: '1 colher de chá' },
      { name: 'Vinagre de maçã ou suco de limão', amount: '1 colher de chá' },
      { name: 'Creme de leite fresco bem gelado', amount: '300ml' },
      { name: 'Extrato ou raspas de fava de baunilha', amount: '1 colher de chá' },
      { name: 'Frutas vermelhas mistas frescas (morgangos, framboesa, amora)', amount: '250g' },
      { name: 'Pistaches torrados e picados', amount: '30g' }
    ],
    instructions: [
      'Bata as claras em neve na batedeira até começarem a formar picos moles.',
      'Siga batendo e adicione o açúcar aos poucos (uma colher de sopa por vez) até obter um merengue brilhante, firme e sem grânulos de açúcar.',
      'Incorpore delicadamente com uma espátula o amido de milho e o vinagre (isso garante o centro macio e marshmallow).',
      'Em um papel-manteiga desenhe um círculo de 20cm, coloque-o na assadeira ao avesso e molde o merengue no contorno, levantando as bordas para criar um leve ninho no centro.',
      'Asse em forno pré-aquecido a 110°C por cerca de 1 hora e 15 minutos até a casca estar seca e firme ao toque de leve. Desligue e deixe esfriar completamente dentro do forno fechado.',
      'Bata o creme de leite com 1 colher de sopa de açúcar e o extrato de baunilha em ponto de chantilly suave.',
      'Numa panela, cozinhe parte das frutas com uma colher de açúcar para fazer um coulis rápido. Deixe esfriar.',
      'Coloque o merengue no prato, adicione o chantilly no centro, cubra com as frutas frescas, regue com o coulis de frutas frias e salpique com as raspas de pistache tostado.'
    ],
    prepTime: 30,
    cookTime: 75,
    difficulty: 'Difícil',
    servings: 6,
    tags: ['Sem Glúten', 'Elegante', 'Sobremesa Fina'],
    reviews: [
      {
        id: 'rev-4',
        userName: 'Clara Vasconcelos',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        comment: 'Minha sobremesa favorita de todos os tempos! Perfeita na textura. O vinagre dita o truque da textura interna.',
        date: '2026-05-24'
      }
    ],
    author: 'Chef Patissier Lucas',
    createdAt: '2026-05-15'
  },
  {
    id: '4',
    title: 'Nhoque Artesanal de Batata Doce ao Molho de Sálvia e Nozes',
    description: 'Nhoque caseiro super leve de batata-doce assada, servido com molho cremoso de manteiga noisette infusionada com sálvia fresca, nozes crocantes picadas e lascas finas de queijo pecorino.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1200',
    category: 'Prato Principal',
    ingredients: ['batata doce', 'farinha de trigo', 'gema de ovo', 'manteiga', 'folhas de sálvia', 'nozes', 'sal', 'noz moscada', 'queijo parmesão'],
    detailedIngredients: [
      { name: 'Batata-doce laranja ou branca', amount: '800g' },
      { name: 'Farinha de trigo de boa qualidade', amount: '150g' },
      { name: 'Gema de ovo', amount: '1 unidade' },
      { name: 'Manteiga sem sal extra', amount: '100g' },
      { name: 'Folhas frescas de sálvia', amount: '15g' },
      { name: 'Nozes levemente tostadas e picadas', amount: '40g' },
      { name: 'Noz-moscada ralada na hora', amount: 'a gosto' },
      { name: 'Queijo parmesão ou pecorino ralado', amount: '50g' }
    ],
    instructions: [
      'Asse as batatas inteiras com a casca embrulhadas em papel alumínio a 200°C até que fiquem completamente macias. Deixar assar em vez de cozinhar evita o excesso de água!',
      'Descasque-as ainda quentes e esprema no espremedor de batatas sobre uma bancada limpa de trabalho.',
      'Espere esfriar um pouco e adicione uma pitada de sal, noz-moscada ralada e a gema de ovo.',
      'Salpique a farinha de trigo gradualmente sobre o purê. Vá agregando sem amassar muito (para não desenvolver glúten e deixar pesado) até obter uma massa macia que não grude nas mãos.',
      'Corte em porções, modele cordões compridos na mesa enfarinhada e corte os cubinhos de nhoque (cerca de 2 cm).',
      'Cozinhe em água abundante fervente com sal. Os nhoques estão prontos assim que subirem à superfície. Retire com escumadeira direto para a frigideira do molho.',
      'Para o Molho: Derreta a manteiga em fogo médio até que comece a espumar e ganhar uma cor âmbar e cheiro amendoado (noisette). Desligue e junte as folhas de sálvia de imediato para fritar e perfumar.',
      'Doure ligeiramente as nozes picadas nesse molho, junte os nhoques cozidos, salteie delicadamente para envolver, adicione um fio da água de cozimento se necessário para criar consistência emulsionada.',
      'Sirva em prato fundo finalizado com queijo pecorino ou parmesão ralado na hora e pimenta-do-reino.'
    ],
    prepTime: 40,
    cookTime: 30,
    difficulty: 'Médio',
    servings: 4,
    tags: ['Vegetariano', 'Artesanal', 'Massa'],
    reviews: [
      {
        id: 'rev-5',
        userName: 'Tiago Simas',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        comment: 'Absurdamente saboroso!! O fato de assar a batata-doce ao invés de cozinhar na água faz toda a diferença para dar o ponto com pouca farinha. Parabéns pela receita.',
        date: '2026-05-25'
      }
    ],
    author: 'Chef Roberta Ferraz',
    createdAt: '2026-05-18'
  },
  {
    id: '5',
    title: 'Torta Rústica de Maçã e Canela com Amêndoas',
    description: 'Torta aberta folhada com abundantes fatias de maçã argentina marinadas em laranja, canela, baunilha e açúcar mascavo, envoltas por borda folhada dourada salpicada de lâminas de amêndoas.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=1200',
    category: 'Sobremesa',
    ingredients: ['massa folhada', 'maçã', 'açúcar mascavo', 'canela', 'suco de laranja', 'amêndoas', 'ovo', 'geléia de damasco'],
    detailedIngredients: [
      { name: 'Massa folhada pronta gelada', amount: '1 rolo (300g)' },
      { name: 'Maçãs Fuji grandes fatiadas fininhas', amount: '4 unidades' },
      { name: 'Açúcar mascavo úmido', amount: '3 colheres de sopa' },
      { name: 'Canela em pó de boa qualidade', amount: '1 colher de chá' },
      { name: 'Gema batida para pincelar', amount: '1 unidade' },
      { name: 'Suco de laranja fresco', amount: '2 colheres de sopa' },
      { name: 'Lâminas de amêndoas cruas', amount: '30g' },
      { name: 'Geleia de damasco ou pêssego para brilho', amount: '2 colheres de sopa' }
    ],
    instructions: [
      'Em uma tigela grande, envolva as finas fatias de maçã com o suco de laranja, o açúcar mascavo e a canela em pó. Deixe marinar por 15 minutos.',
      'Abra a massa folhada sobre uma assadeira forrada com papel-manteiga para que fique plana.',
      'Arrume as maçãs fatiadas sobre a massa em camadas sobrepostas modernas, mantendo uma borda limpa de aproximadamente 3-4 cm em toda a volta.',
      'Dobre com delicadeza as bordas da massa folhada por cima da fruta, criando pregas rústicas artesanais.',
      'Pincele as bordas de massa com a gema batida e jogue as lâminas de amêndoas por cima de toda a borda pincelada (elas grudam douradinhas).',
      'Asse em forno preaquecido a 190°C por 30 a 35 minutos até que a massa esteja brilhando e crocante por baixo, e as maçãs caramelizadas nas pontas.',
      'Aqueça a geleia de damasco com uma colher de água no micro-ondas por 10 segundos e pincele levemente sobre as fatias de maçã quentes apenas para dar um brilho profissional.',
      'Sirva morna com chás requintados ou complemente com sorvete de baunilha.'
    ],
    prepTime: 20,
    cookTime: 35,
    difficulty: 'Fácil',
    servings: 6,
    tags: ['Lanchar', 'Frutas', 'Crocante'],
    reviews: [
      {
        id: 'rev-6',
        userName: 'Fernanda Lima',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
        rating: 4,
        comment: 'Excelente alternativa rápida quando chegam visitas surpresas! Super linda na mesa e um perfume formidável no ambiente todo enquanto assa.',
        date: '2026-05-26'
      }
    ],
    author: 'Chef Patissier Lucas',
    createdAt: '2026-05-20'
  }
];

export const INITIAL_BLOG: BlogPost[] = [
  {
    id: 'post-1',
    title: 'A Arte do Merengue: Diferenças Críticas entre Francês, Suíço e Italiano',
    excerpt: 'Descubra a ciência por trás de cada merengue e nunca mais desabe suas pavlovas, macarons ou coberturas de tortas tradicionais.',
    content: `Os merengues são as fundações de centenas de doces de vitrine em todo o mundo. Feitos puramente com claras de ovos e açúcar, a diferença entre o fracasso completo e o pico sedoso está na proporção, na técnica e principalmente na temperatura de introdução do açúcar às proteínas da clara.

Vamos mergulhar profundamente nos três tipos de merengues:

### 1. Merengue Francês (O Clássico e Volátil)
É o método mais básico de todos: basta bater as claras em neve e, conforme ganham volume, adicionar açúcar refinado ou de confeiteiro aos poucos até atingir picos brilhantes e duros.
* **Características:** Textura muito leve e aerada, mas altamente instável se não for cozido/assado rapidamente.
* **Melhores Usos:** Suspiros delicados assados em temperatura baixa, pavlovas delicadas e massas de macaron.

### 2. Merengue Suíço (Estabilidade Incrível)
O processo envolve misturar as claras e o açúcar juntos em uma tigela resistente ao calor, posicionada sobre uma panela sob banho-maria morno (sem encostar a água no fundo da tigela). Mexe-se sempre até o açúcar dissolver por completo e a mistura atingir cerca de 55°C-60°C.
Depois, transfere-se para a batedeira e bate-se em potência alta até esfriar totalmente e formar picos majestosos, espessos e brilhantes.
* **Características:** Extremamente estável, seguro (pois a clara atinge pasteurização rápida) e muito denso.
* **Melhores Usos:** Buttercream (creme de manteiga suíço), marshmallows caseiros e coberturas de tortas que vão ao maçarico sem escorrer água nas bases.

### 3. Merengue Italiano (Textura Aveludada e Profissional)
O mais técnico de todos: você faz uma calda com água e açúcar refinado e deixa ferver até atingir exatos 118°C (ponto de bala mole). Simultaneamente, começa a bater as claras em neve na batedeira. Conforme atinge a temperatura, você derrama essa calda quente em um fio contínuo e fino rente à parede da batedeira enquanto ela gira no máximo. Continue batendo até a tigela esfriar a toque de mão.
* **Características:** Textura acetinada impressionante, picos firmes duradouros e pasteurização garantida da clara.
* **Melhores Usos:** Recheios suaves, mousses aeradas, macarons parisienses de altíssima precisão e cobertura do icônico Baked Alaska.

**💡 Dica Profissional Essencial:** Sempre use tigelas de vidro ou aço inoxidável incrivelmente esterilizadas. Resíduos microscópicos de gordura das gemas ou de lavagem inadequada quebram a quebra de ligação das proteínas do ovo, impedindo que cresça o merengue. Passe meio limão ou um papel toalha embebido em gotinhas de vinagre para garantir que suas louças estejam estritamente limpas antes de iniciar o processo!`,
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=600',
    category: 'Técnicas',
    readTime: 6,
    date: '2026-05-14',
    author: 'Chef Patissier Lucas',
    likes: 24
  },
  {
    id: 'post-2',
    title: 'Por que Selar Cogumelos em Alta Temperatura Altera Todo o Sabor',
    excerpt: 'Diga adeus às murchas de cogumelos moles e cinzentos! Compreenda a reação de chemistry fundamental e crie pratos sabor umami concentrado.',
    content: `Os cogumelos trazem uma riqueza terrosa e sabor umami incrível para qualquer preparação, seja um risoto, uma massa rústica ou um recheio vegetariano. No entanto, é muito comum encontrar pratos em casa em que os cogumelos ficam com textura borrachuda, cinzentos e sem nenhum resquício de caramelização.

O problema principal reside numa lei da física culinária simples: **Cozimento por Vapor vs. Caramelização de Maillard.**

Cogumelos frescos contêm cerca de 85% a 92% de seu peso puro em água límpida acumulada internamente. Se você colocá-los em uma frigideira morna e amontoá-los com pouco espaço, o calor será insuficiente para evaporar rapidamente a umidade liberada. O resultado? Eles acabam cozinhando a vapor em seu próprio líquido, adquirindo aquela textura esponjosa cinza frustrante.

### Como alcançar o Cogumelo Perfeito em 5 Regras de Ouro:

1. **Nunca Encha a Frigideira:** Seus cogumelos precisam de espaço vital de contato com o metal. Se ficarem muito encostados e empilhados, o vapor de um cobrirá o outro. Salteie poucas porções por vez, se o volume de sua receita for exuberante.
2. **Frigideira Praticamente Fumegante:** Use ferro fundido ou inox de fundo triplo bem espesso de alta retenção térmica. Aqueça a panela com azeite ou óleo neutro de alto ponto de fumaça até o limite, e só então jogue os cogumelos sem mexer de imediato.
3. **Não Pressione o Sal no Início:** O sal puxa a osmose e suga a água das células para o exterior rapidamente. Jogue o sal apenas nos minutos finais do salteado, após as faces externas estarem seladas, douradas e ligeiramente crocantes.
4. **Manteiga e Ervas no Final (O Segredo Basted):** A manteiga queima facilmente se exposta ao calor inicial necessário para caramelizar os cogumelos. Deixe adicioná-la com alho picado ou raminhos de tomilho no minuto derradeiro para banhar as lâminas de cogumelos já douradas com aquela espuma de manteiga noisette.
5. **Limpeza sem Encharcar:** Não mergulhe cogumelos em tigelas d’água! Sendo esponjas, eles absorvem a umidade feito esponjas de pia. Use uma escova macia específica ou papel-toalha levemente umedecido apenas para retirar sujidades pequenas de terra das bases de cultivo.

Experimente fazer seu próximo risoto usando este método e veja seus cogumelos ganharem uma profundidade de sabor amanteigada, quase defumada, que elevará qualquer ingrediente trivial a um nível digno de bistrô de prestígio internacional.`,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600',
    category: 'Ciência na Cozinha',
    readTime: 4,
    date: '2026-05-18',
    author: 'Chef Roberta Ferraz',
    likes: 42
  },
  {
    id: 'post-3',
    title: '5 Temperos Indispensáveis para Elevar sua Comida Caseira no Dia a Dia',
    excerpt: 'Do nível ordinário ao extraordinário: pequenas ervas aromáticas que dão profundidade gastronômica instantânea a pratos do cotidiano.',
    content: `Muitas vezes cozinhamos a mesma comida no dia a dia por falta de repertório ou por medo de errar a mão nos temperos. No entanto, cozinhar bem em casa não exige ingredientes caros, mas sim saber orquestrar o equilíbrio de sabores. 

Aqui estão 5 ervas e condimentos versáteis que adicionam uma camada mágica a arroz, feijão, carnes e legumes:

### 1. Páprica Defumada de Boa Origem
Páprica nada mais é do que pimentões secos e moídos. A versão defumada passa por um processo rico de secagem sobre brasas de madeira nobre. 
* **Onde Usar:** Polvilhe generosamente em batatas assadas, ensopados de carne, grão de bico crocante de forno ou em marinadas de frango. Dá um toque de defumado rústico e cor avermelhada convidativa imediata.

### 2. Sálvia Fresca
Uma erva potente de folhas aveludadas cinzentas que exalam perfume herbal e amadeirado. É a melhor parceira para a manteiga.
* **Onde Usar:** Faça o clássico molho de manteiga e sálvia frita rápida para massas, nhoques de batata ou abóbora, ou acrescente aos assados de carne de porco. A sálvia crocante na manteiga possui gosto sensacional.

### 3. Sementes de Coentro Tostadas
Esqueça as folhas por um segundo caso você faça parte do grupo que não tolera a erva in natura. A semente de coentro tem um aroma cítrico, doce e sutil que lembra casca de limão-siciliano e pinho, sem nenhuma relação ao gosto das folhas.
* **Onde Usar:** Torre as sementes inteiras numa frigideira seca por 1 minuto e depois amasse-as grosseiramente com pilão. Fica maravilhoso em tempero de peixes assados, saladas de batatas e ensopados de cenoura.

### 4. Alecrim do Jardim
Com folhas em agulha resistentes, o alecrim suporta perfeitamente longos tempos de cozimento, liberando óleos essenciais resinosos fantásticos.
* **Onde Usar:** Ramos inteiros ao assar gomos de batatas, abóboras rústicas e dentes de alho. O aroma que perfuma a casa ao forno é indescritível de bom.

### 5. Pimenta-da-Jamaica Inteira
Também conhecida internacionalmente como Allspice por conter aromas que fundem cravo, canela e noz-moscada harmonicamente num grão só.
* **Onde Usar:** Use-a moída fresca na carne moída trivial do dia-a-dia, em caldos de legumes lentos ou em cozidos de feijão para um sabor rústico inexplicavelmente apetitoso.`,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600',
    category: 'Ingredientes',
    readTime: 5,
    date: '2026-05-22',
    author: 'Chef Roberta Ferraz',
    likes: 31
  }
];

export const INITIAL_USER: UserPreferences = {
  name: 'Thiago Simas',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
  experienceLevel: 'Intermediário',
  dietaryRestrictions: ['Vegetariano'],
  bio: 'Amante da boa culinária caseira, buscando sempre me aprimorar em massas artesanais e sobremesas quentes brasileiras. Adoro cozinhar para os amigos no final de semana!'
};
