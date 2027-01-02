// DEMONSTRAÇÃO: pessoas, lojas e turmas inventadas. Nenhuma chamada sai para o banco de verdade.
(() => {
  // no link (/exemplo/): cenário cheio, faixa avisando que é simulação e nada gravado junto do app de verdade
  window.DEMONSTRACAO = true;
  // ?hoje=2026-12-28 abre o app naquele dia: serve para ver o desafio de cada dia da semana
  const outroDia = new URLSearchParams(location.search).get('hoje');
  if (/^\d{4}-\d\d-\d\d$/.test(outroDia ?? '')) {
    const De = Date;
    const anda = new De(`${outroDia}T10:00:00`) - De.now();
    window.Date = class extends De { constructor(...x) { x.length ? super(...x) : super(De.now() + anda); } static now() { return De.now() + anda; } };
  }
  const exemplo = !!window.EXEMPLO;
  const busca = location.search + (exemplo ? (location.search ? '&' : '?') + 'cena=medalhas&empresas=1&dez' : '');
  // ?ver=nova: empresa que acabou de fechar, do zero. ?ver=empresa: empresa já funcionando. ?ver=cliente: quem treina vê o que a empresa criou
  const ver = exemplo ? new URLSearchParams(location.search).get('ver') : null;
  if (exemplo) {
    Object.defineProperty(window, 'localStorage', { value: window.sessionStorage });
    const abrir = window.open.bind(window);
    window.open = (u, ...r) => (/wa\.me\/55669?0+/.test(String(u)) ? (alert('Simulação: aqui abre o WhatsApp da empresa.'), null) : abrir(u, ...r));
    const estilo = document.createElement('style');
    estilo.textContent = 'body{display:flex;flex-direction:column}#root{height:auto!important;min-height:0}#faixa div{display:flex;gap:6px;margin-top:6px}#faixa button{flex:1;min-height:44px;border:0;border-radius:12px;background:#2a303b;color:#fff;font:800 13px/16px Inter,sans-serif;padding:0 4px}#faixa button[aria-pressed=true]{background:#fff;color:#0b0f17}#faixa p{margin:6px 0 0;font-weight:600}#faixa{flex:none;background:#0b0f17;color:#fff;font:800 12px/16px Inter,sans-serif;text-align:center;padding:calc(6px + env(safe-area-inset-top)) 12px 6px}';
    document.head.append(estilo);
    addEventListener('DOMContentLoaded', () => { const f = document.createElement('div'); f.id = 'faixa'; f.textContent = 'Simulação: gente e empresas de exemplo. ';
      const real = document.createElement('a'); real.href = '/'; real.textContent = 'Abrir o app de verdade'; real.style.cssText = 'color:#fff;display:block;padding:10px 0;margin-bottom:-6px'; f.append(real);
      const linha = document.createElement('div');
      const botao = (texto, para, marcado, antes) => { const b = document.createElement('button'); b.textContent = texto; b.setAttribute('aria-pressed', marcado); b.onclick = () => { antes?.(); location.href = location.pathname + '?ver=' + para; }; linha.append(b); };
      botao('Quem treina', 'cliente', !ver || ver === 'cliente');
      botao('Empresa', 'empresa', ver === 'empresa');
      botao(ver === 'nova' ? 'Recomeçar' : 'Empresa nova', 'nova', ver === 'nova', () => ver === 'nova' && (sessionStorage.removeItem('sim:nova'), localStorage.removeItem('juarafit:loja')));
      f.append(linha);
      // ?som=1: escreve na tela o que o celular respondeu ao pedido de som
      if (new URLSearchParams(location.search).has('som')) { const q = document.createElement('pre'); q.id = 'diario-som'; q.style.cssText = 'margin:8px 0 0;text-align:left;font:13px/1.35 monospace;white-space:pre-wrap;max-height:170px;overflow:auto'; f.append(q); setInterval(() => { const d = window.DIARIO_SOM || []; q.textContent = 'Teste do som' + (navigator.standalone ? ' (instalado)' : ' (navegador)') + '\n' + (d.slice(-8).join('\n') || 'esperando...'); }, 300); }
      if (ver === 'empresa' || ver === 'nova') { const p = document.createElement('p'); p.textContent = 'Para testar: prêmio K7M2Q9, desconto R7T4K'; f.append(p); }
      document.body.prepend(f); });
  }
  const dia = (atras) => { const d = new Date(); d.setDate(d.getDate() - atras); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const treinos = [0, 1, 3, 7, 8, 10, 14, 16, 17, 21, 22].map((n, i) => ({ dia: dia(n), lugar: ['geraldao', 'praca', 'casa'][i % 3], parte: 'Pernas', seg: 900 }));
  treinos.push({ dia: dia(2), lugar: 'corrida', parte: 'Corrida', seg: 1500, metros: 3400 }, { dia: dia(9), lugar: 'corrida', parte: 'Corrida', seg: 2100, metros: 4800 });
  const marcas = [['flexao', 18], ['agachamento', 42], ['barra', 4]].map(([movimento, reps]) => ({ dia: dia(1), movimento, reps, nota: 8, seg: movimento === 'barra' ? 25 : null }));
  let lugar = { cidade: null, uf: null, foto: false, pode_foto: true, muda_em: null };
  const jogo = {}; // pontos do joguinho nesta visita
  let perfil = { primeiro_nome: 'Alex', sexo: 'masculino', nivel: 'Iniciante', aparece_ranking: true, conquistas: ['1 treino', '3 treinos', '10 treinos'] };

  // o mês passado, para a comparação "você com você"
  for (const n of [25, 27, 29, 32, 34, 36, 39, 41, 43, 46, 48]) treinos.unshift({ dia: dia(n), lugar: 'geraldao', parte: 'Braços', seg: 800 });
  marcas.unshift({ dia: dia(40), movimento: 'flexao', reps: 12, nota: 7, seg: null }, { dia: dia(40), movimento: 'agachamento', reps: 28, nota: 7, seg: null });

  // a jornada: ?cena=falta (padrão, hoje por fazer) ou ?cena=feito (hoje já concluído)
  const cena = new URLSearchParams(busca).get('cena') || 'falta';
  treinos.splice(treinos.findIndex((t) => t.dia === dia(0)), 1);
  for (const n of [8, 4, 1]) marcas.push({ dia: dia(n), movimento: 'agachamento', reps: 40, nota: 8, seg: null });
  marcas.push({ dia: dia(5), movimento: 'prancha', reps: 0, nota: 0, seg: 37 });
  marcas.push({ dia: dia(3), movimento: 'agachamento', reps: 98, nota: 8, seg: null });
  // ?cena=meio: já fez uma parte hoje (balão "Hoje: faltam X")
  if (cena === 'meio') marcas.push({ dia: dia(0), movimento: 'agachamento', reps: 15, nota: 8, seg: null });
  // ?dias=N: jornada com N dias feitos até ontem (mais hoje, com ?cena=feito)
  const nDias = new URLSearchParams(busca).get('dias');
  if (nDias !== null) {
    for (let i = marcas.length - 1; i >= 0; i--) if (marcas[i].movimento === 'agachamento' && marcas[i].dia !== dia(0)) marcas.splice(i, 1);
    for (let n = 1; n <= +nDias; n++) marcas.push({ dia: dia(n), movimento: 'agachamento', reps: 40, nota: 8, seg: null });
  }
  // ?sumiu=N: N dias inteiros sem treinar (com 3 ou mais, o Capivarinho sentiu a sua falta)
  const sumiu = new URLSearchParams(busca).get('sumiu');
  if (sumiu) for (let i = marcas.length - 1; i >= 0; i--) if (marcas[i].dia > dia(+sumiu + 1)) marcas.splice(i, 1);
  // ?cena=parada: falhou ontem (capivara sonolenta)
  if (cena === 'parada') for (let i = marcas.length - 1; i >= 0; i--) if (marcas[i].dia === dia(1)) marcas.splice(i, 1);
  // ?cena=medalhas: estante bem cheia, a 20 agachamentos da medalha de 1.000
  if (cena === 'medalhas') {
    for (let falta = 980 - marcas.filter((m) => m.movimento === 'agachamento').reduce((t, m) => t + m.reps, 0), n = 10; falta > 0; falta -= 70, n++) marcas.push({ dia: dia(n), movimento: 'agachamento', reps: Math.min(70, falta), nota: 9, seg: null });
    marcas.push({ dia: dia(6), movimento: 'flexao', reps: 90, nota: 9, seg: null }, { dia: dia(6), movimento: 'prancha', reps: 0, nota: 0, seg: 125 });
    treinos.push({ dia: dia(6), lugar: 'corrida', parte: 'Corrida', seg: 4000, metros: 10200 }, { dia: dia(5), lugar: 'corrida', parte: 'Pedal', seg: 4200, metros: 22300 });
    for (let n = 1; n <= 33; n++) treinos.push({ dia: dia(n), lugar: 'casa', parte: 'Pernas', seg: 900 });
  }
  // ?cena=completo: um desafio com todos os degraus ganhos
  if (cena === 'completo') marcas.push({ dia: dia(2), movimento: 'agachamento', reps: 100, nota: 8, seg: null });
  if (cena === 'feito') {
    marcas.push({ dia: dia(0), movimento: 'agachamento', reps: 40, nota: 9, seg: null });
    treinos.push({ dia: dia(0), lugar: 'jornada', parte: 'Pernas' });
  }

  // ?cena=um, tres, quase (falta só a barra) ou todos: quantos dos cinco movimentos já foram feitos hoje. 
  const quantos = { um: 1, tres: 3, quase: 5, todos: 5 }[cena];
  if (quantos) {
    [['agachamento', 42, null], ['flexao', 16, null], ['prancha', 0, 34], ['barra', 3, 12]].slice(0, quantos).filter(([id]) => cena !== 'quase' || id !== 'barra').forEach(([movimento, reps, seg]) => marcas.push({ dia: dia(0), movimento, reps, nota: reps ? 88 : 0, seg }));
    if (quantos === 5) treinos.push({ dia: dia(0), lugar: 'corrida', parte: 'Corrida', seg: 420, metros: 1200 });
    treinos.push({ dia: dia(0), lugar: 'jornada', parte: 'Pernas' });
    // um dia passado também completo, para a estrela aparecer na pista
    marcas.push({ dia: dia(1), movimento: 'prancha', reps: 0, nota: 0, seg: 40 });
    treinos.push({ dia: dia(1), lugar: 'corrida', parte: 'Corrida', seg: 400, metros: 1100 });
  }

  // ?sexo=feminino mostra os degraus de quem está começando: posição de flexão e ficar pendurada
  const fem = new URLSearchParams(busca).get('sexo') === 'feminino';
  if (fem) {
    perfil.sexo = 'feminino';
    for (let i = marcas.length - 1; i >= 0; i--) if (['flexao', 'barra'].includes(marcas[i].movimento)) marcas.splice(i, 1);
    marcas.push({ dia: dia(1), movimento: 'apoio', reps: 0, nota: 0, seg: 18 }, { dia: dia(1), movimento: 'barra', reps: 0, nota: 0, seg: 6 });
  }

  localStorage.setItem('juarafit:conta', JSON.stringify({ id: 'eu', email: 'demo@exemplo.test', token: 'demo', renovar: 'demo', vence: Date.now() + 1e10 }));
  const antes = JSON.parse(localStorage.getItem('juarafit:v1') || '{}');
  // o desafio: cena=meio parou no meio, cena=todos venceu o de hoje; uma sexta passada fica com a marca a bater
  const desafios = {};
  for (let i = 1; i < 14; i++) if (new Date(dia(i) + 'T12:00').getDay() === 5) desafios[dia(i)] = { feitos: [38], venceu: true };
  if (marcas.some((m) => m.dia === dia(1) && m.movimento === 'agachamento' && m.reps >= 40)) desafios[dia(1)] ??= { feitos: [], venceu: true };
  if (cena === 'desafio') desafios[dia(0)] = { feitos: [12, 10] };
  if (cena === 'quase' || cena === 'todos') desafios[dia(0)] = { feitos: [12, 10, 8, 6, 4, 0, 0, 0], venceu: true };
  // ?cheia: 12 lojas, com as fileiras e o guia no lugar da simulação
  // ?poucas: a cidade com 3 lojas; ?poucas=1: só a primeira (com ?ver=nova, a da própria pessoa)
  localStorage.setItem('juarafit:v1', JSON.stringify({ treinos, marcas, desafios, ...(busca.includes('poucas') && { cidade: { nome: 'Juara', uf: 'MT' } }), cor: antes.cor, escuro: antes.escuro ?? null, treina: antes.treina, azul: antes.azul, semOracao: antes.semOracao, nivel: 'Iniciante', sexo: fem ? 'feminino' : 'masculino' }));

  const nomes = ['Ana Paula', 'Bruno', 'Carla', 'Diego', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Isabela', 'João Vitor', 'Karina', 'Lucas', 'Mariana', 'Natan', 'Olívia', 'Pedro Henrique'];
  const gente = (quantos, comeco) => Array.from({ length: quantos }, (_, i) => {
    const eu = i === 2;
    return { id: eu ? 'eu' : 'p' + i, nome: eu ? 'Alex' : nomes[(i + comeco) % nomes.length], eu, competir: i % 4 !== 3, topou: i % 3 !== 1, vai: i % 2 === 0, hoje: i % 3 === 0 || eu, semana: eu ? 3 : (i * 7 + 1) % 5, semanas: eu ? 4 : (i * 5) % 7, no_combinado: eu ? 6 : (i * 3) % 9, forcas: (i * 2) % 4, mandei: i === 0 };
  });
  const turmas = {
    t1: { nome: 'Galera do Agacha', tipo: 'treino', dias_semana: 3, codigo: 'GERA24', treinao: 'Sábado, 7h, no parque da cidade', combinado: 'paga o açaí para a turma', combinado_quem: 'ultimo', combinado_de: dia(10), combinado_ate: dia(-20), criador: true, eu: { competir: true, topou: true, vai: true }, pessoas: gente(12, 0), pedidos: [{ id: 'n1', nome: 'Rafaela' }, { id: 'n2', nome: 'Samuel' }] },
    t2: { nome: 'Passos do Bairro', tipo: 'caminhada', dias_semana: 2, codigo: 'CORRE7', treinao: 'Domingo, 6h, saindo da praça', combinado: null, combinado_quem: null, combinado_de: null, combinado_ate: null, criador: false, eu: { competir: true, topou: false, vai: false }, pessoas: gente(7, 5), pedidos: [] },
    t3: { nome: 'Vôlei das quintas do bairro São João', tipo: 'vôlei', dias_semana: 1, codigo: 'VOLEI5', treinao: null, combinado: null, combinado_quem: null, combinado_de: null, combinado_ate: null, criador: false, eu: { competir: false, topou: false, vai: false }, pessoas: gente(9, 9).map((p) => ({ ...p, semana: 1 })), pedidos: [] },
  };
  const resumo = (id) => ({ id, nome: turmas[id].nome, tipo: turmas[id].tipo, pessoas: turmas[id].pessoas.length, ativo: true });

  const bonus = (id, loja, movimento, quantidade, desconto, produto, mais = {}) => ({ id, loja, movimento, quantidade, desconto, extra: 5, produto, validade: dia(-30), restam: 12, codigo: null, usado: false, cumpriu: false, ...mais });
  const lojas = [
    bonus('b1', 'Açaí Exemplo', 'agachamento', 30, 10, 'açaí de 500 ml', { codigo: 'ACAI-7K2P', cumpriu: true }),
    bonus('b2', 'Suplementos Exemplo', 'flexao', 15, 15, 'creatina', { cumpriu: true }),
    bonus('b3', 'Moda Exemplo', 'barra', 5, 20, 'roupa de treino'),
    bonus('b4', 'Farmácia Exemplo', 'agachamento', 50, 8, 'protetor solar', { restam: 3 }),
    bonus('b6', 'Moda Exemplo', 'agachamento', 20, 10, 'camiseta', { codigo: 'MODA-2H8T', usado: true, cumpriu: true }),
    bonus('b5', 'Açaí Exemplo', 'flexao', 25, 12, 'vitamina'),
  ];
  const empresa = { nome: 'Açaí Exemplo', bonus: [
    { id: 'b1', movimento: 'agachamento', quantidade: 30, desconto: 10, extra: 5, produto: 'açaí de 500 ml', validade: dia(-30), cupons: 40, aprovado: true, resgatados: 23, usados: 14 },
    { id: 'b6', movimento: 'flexao', quantidade: 20, desconto: 10, extra: 0, produto: 'suco natural', validade: dia(-45), cupons: 20, aprovado: false, resgatados: 0, usados: 0 },
  ] };

  const ranking = ({ p_desafio }) => {
    const base = { flexao: [34, 29, 26, 23, 21, 18, 17, 14, 12, 9], agachamento: [88, 71, 64, 55, 47, 42, 40, 31, 28, 20], barra: [11, 9, 8, 6, 5, 4, 3, 2, 2, 1], corrida: [21400, 18050, 14700, 11900, 9600, 8200, 7100, 5300, 3900, 2000] }[p_desafio];
    return base.map((valor, i) => ({ posicao: i + 1, nome: i === 5 ? 'Alex' : nomes[(i * 3 + 1) % nomes.length], valor, eu: i === 5, sexo: 'masculino', faixa: '30 a 44' }));
  };

  // empresas inventadas, só para a demonstração. ?empresa=nova mostra a tela de criar turma
  let entregue = false;
  const desafio = (id, tipo, meta, premio, restam, aprovado = true) => ({ id, tipo, meta, premio, quantos: 50, restam, comeca: null, aprovado, validade: '2027-01-31' });
  // desconto com vagas: do lado da loja e do lado do cliente
  const daLoja = (id, tipo, meta, desconto, produto, vagas, numeros, aprovado = true) => ({ ...desafio(id, tipo, meta, `${desconto}% em ${produto}`, 0, aprovado), quantos: vagas, desconto, produto, minimo: 20, numeros });
  const comVaga = (titulo, meta, feito, desconto, produto, vagas, inscritos, inscrito, unidade = 'dias') => ({ ...dz(titulo, `${desconto}% em ${produto}`, meta, feito, unidade), quantos: null, restam: null, desconto, produto, minimo: 20, vagas, inscritos, inscrito, avisar: false });
  const erro = (m) => new Response(JSON.stringify({ message: m }), { status: 400 });
  let minhaTurma = busca.includes('empresa=nova') || ver === 'nova' ? null : {
    id: 'minha', nome: 'Açaí Exemplo', ramo: 'Açaí e sorvetes', cor: '#c0392b', pessoas: 212, cumpriram: 37, entregues: 29,
    desafios: [{ ...daLoja('a', 'seguidos', 10, 10, '1 açaí de 500 ml', 20, { inscritos: 20, cumpriram: 8, usaram: 5, parados: 3 }), preco: 18, foto: 'premios/ex-acai.svg' }, daLoja('b', 'km', 30, 15, '1 vitamina', 40, { inscritos: 17, cumpriram: 4, usaram: 2, parados: 2 }), daLoja('c', 'seguidos', 30, 20, '1 kit da loja', 10, { inscritos: 0, cumpriram: 0, usaram: 0, parados: 0 }, false)],
    hoje: [{ nome: 'Bruno', premio: 'açaí de 300 ml', hora: '14h10' }, { nome: 'Carla', premio: '30% de desconto', hora: '9h35' }],
  };
  // ?planoempresa=gratis: a loja montada, com 1 desafio pronto e fora do ar, porque falta o plano. ?planoempresa=pago: com um evento no ar
  const planoEmpresa = new URLSearchParams(busca).get('planoempresa') ?? new URLSearchParams(busca).get('plano') ?? (exemplo ? 'pago' : null);
  if (planoEmpresa === 'gratis' && minhaTurma) Object.assign(minhaTurma, { pessoas: 0, cumpriram: 0, entregues: 0, desafios: minhaTurma.desafios.slice(0, 1).map((d) => ({ ...d, aprovado: false, numeros: { inscritos: 0, cumpriram: 0, usaram: 0 } })), hoje: [] });
  const dz = (titulo, premio, meta, feito, unidade = 'dias', quantos = 20, restam = 7) => ({ id: titulo, titulo, premio, unidade, meta, feito, quantos, restam, validade: dia(-30), comeca: null });
  // notas de exemplo: uma loja com muitas, uma com poucas (Loja nova)
  const notasDe = (id) => ({ notas: { e1: { media: 4.9, quantas: 173, usaram: 41 }, e2: { media: 4.6, quantas: 88, usaram: 20 }, e3: { media: 4.3, quantas: 27, usaram: 5 }, e4: { media: null, quantas: 3, usaram: 0 }, e5: { media: 3.5, quantas: 12, usaram: 2 } }[id], minha_nota: null });
  const relatosDemo = [
    { id: 'r1', nota: 2, motivos: ['atendimento', 'demora'], quando: 'semana', comprou: 'Açaí de 500 ml', texto: 'Esperei 40 minutos e o açaí veio derretido. Falei no balcão e ninguém me respondeu.', resolver: 'Avisar quando for demorar', dia: dia(2), analise: null, nome: 'Regina', whatsapp: '66900000000' },
    { id: 'r2', nota: 1, motivos: ['desconto'], quando: 'mes', comprou: 'Lanche natural', texto: 'Mostrei o código no caixa e disseram que não sabiam do desconto. Paguei o preço cheio e fui embora.', resolver: 'Explicar o desconto para quem fica no caixa', dia: dia(9), analise: null, nome: null, whatsapp: null },
    { id: 'r3', nota: 3, motivos: ['preco'], quando: null, comprou: null, texto: null, resolver: null, dia: dia(12), analise: 'fica', nome: null, whatsapp: null },
  ];
  const avaliarDemo = (id, nota) => {
    const e = empresas.find((x) => x.id === (id === 'minha' ? 'e1' : id));
    if (!e.minha_nota) e.notas.quantas++;
    e.minha_nota = nota;
  };
  const empresas = [
    ['e1', 'Açaí Exemplo', '#c0392b', 212, true, [{ ...comVaga('40 agachamentos por dia, 10 dias seguidos', 10, 6, 10, '1 açaí de 500 ml', 20, 20, true), preco: 18, foto: 'premios/ex-acai.svg' },
      ...[[5, 15, 'lanche natural', 20, 4, 'lanche', 20], [3, 10, 'suco de laranja', 20, 12, 'suco', 12], [15, 30, 'salada de frutas', 10, 5, 'salada', 15], [3, 10, 'vitamina', 15, 15, 'vitamina', 14]].map(([dias, pct, nome, vagas, inscritos, foto, preco]) => ({ ...comVaga(`40 agachamentos por dia, ${dias} dias seguidos`, dias, 0, pct, nome, vagas, inscritos, false), id: nome, preco, foto: `premios/ex-${foto}.svg` }))]],
    ['e2', 'Farmácia Exemplo', '#1e8449', 96, true, [comVaga('Corra 20 km no mês', 20, 14, 10, '1 protetor solar', 20, 11, true, 'km'), { ...comVaga('40 agachamentos por dia, 5 dias seguidos', 5, 6, 10, '1 hidratante', 20, 14, true), codigo: 'P3X8LM' }]],
    ['e3', 'Bike Exemplo', '#d35400', 128, false, [comVaga('Pedale 50 km no mês', 50, 0, 20, '1 revisão', 10, 4, false, 'km')]],
    ['e4', 'Moda Exemplo', '#6c3483', 64, false, [comVaga('40 agachamentos por dia, 10 dias seguidos', 10, 0, 10, '1 camiseta', 20, 20, false)]],
    ['e5', 'Suplementos Exemplo', '#0e7c86', 51, false, [comVaga('40 agachamentos por dia, 10 dias seguidos', 10, 0, 10, '1 coqueteleira', 20, 12, false)]],
  ].map(([id, nome, cor, pessoas, minha, desafios]) => ({ id, nome, cor, pessoas, minha, desafios: desafios.map((d) => ({ ...d, id: id + d.id })), endereco: 'Avenida Exemplo, 120, Centro', cidade: 'Juara', ...notasDe(id), ...(id === 'e1' && { ramo: 'Açaí e sorvetes', whatsapp: '66900000000' }) }));
  // ?cheia: cidade com 12 lojas e bastante produto, para ver as fileiras
  const maisLojas = [['Padaria', 'Padaria e confeitaria', [['Lanche natural', 3, 15, 16, 'premios/ex-lanche.svg', 7], ['Vitamina', 7, 10, 14, 'premios/ex-vitamina.svg', 9]]], ['Pizzaria', 'Pizzaria', [['Pizza grande', 10, 20, 65, 'premios/pizza.svg', 18]]], ['Restaurante', 'Restaurante', [['Almoço', 7, 10, 30, 'premios/almoco.svg', 12], ['Marmita', 10, 10, 22, 'premios/almoco.svg', 3]]], ['Mercado', 'Mercado', [['Salada de frutas', 5, 10, 15, 'premios/ex-salada.svg', 2], ['Cesta da semana', 20, 10, 120, null, 19]]], ['Roupas', 'Roupas', [['Camiseta', 10, 20, 60, 'premios/camisa.svg', 17], ['Camiseta de treino', 15, 25, 80, 'premios/camisa.svg', 11]]], ['Presentes', 'Presentes', [['Caixa de presente', 15, 10, 50, 'premios/presente.svg', 6], ['Kit surpresa', 20, 15, 90, 'premios/caixa.svg', 1]]], ['Academia', 'Academia', [['Aula de dança', 15, 30, null, null, 4]]]]
    .map(([nome, ramo, produtos], i) => ({ id: 'm' + i, nome: nome + ' Exemplo', ramo, cor: '#1763c6', pessoas: 30 + i * 9, minha: false, endereco: 'Avenida Exemplo, 120, Centro', cidade: 'Juara', notas: { media: null, quantas: 0, usaram: 0 }, minha_nota: null,
      desafios: produtos.map(([produto, dias, pct, preco, foto, inscritos], n) => ({ ...comVaga(`40 agachamentos por dia, ${dias} dias seguidos`, dias, 0, pct, produto, 20, inscritos, false), id: 'm' + i + n, preco, foto })) }));
  // ?vaga=abriu: a loja abriu mais vagas e a pessoa tinha pedido para saber
  if (busca.includes('vaga=abriu')) Object.assign(empresas[3].desafios[0], { vagas: 30, avisar: true });
  // ?fim=desconto, ?fim=ganhou, ?fim=acabou ou ?fim=porpouco: acabou de fechar os 10 dias do açaí. No porpouco, alguém pega o último antes
  const fimDoDesafio = exemplo ? new URLSearchParams(busca).get('fim') : null;
  if (fimDoDesafio) {
    if (fimDoDesafio !== 'desconto') Object.assign(empresas[0].desafios[0], { premio: '1 açaí de 300 ml', desconto: null });
    Object.assign(empresas[0].desafios[0], { feito: 10, quantos: fimDoDesafio === 'desconto' ? null : 3, restam: fimDoDesafio === 'desconto' ? null : fimDoDesafio === 'acabou' ? 0 : 1 });
    localStorage.setItem('juarafit:serie', JSON.stringify({ dia: dia(0), movimento: 'agachamento', reps: 40, nota: 86, conta: 'eu' }));
  }
  // ?plano=gratis: Amigos Fit fechado até chamar alguém (depois, os 5 amigos do grátis) e 1 turma, para ver os limites. ?plano=pago: sem os limites
  const plano = new URLSearchParams(busca).get('plano');
  if (plano) empresas[1].minha = false;
  // no grátis, a turma que a pessoa criou já está completa: ela e mais 2
  if (plano === 'gratis') { const g = turmas.t1.pessoas; turmas.t1.pessoas = [g[2], g[0], g[1]]; turmas.t1.pedidos = []; }
  // Juara em números: totais inventados. ?cena=meta chega em 1.000 treinos
  const soma = (hoje, total) => ({ hoje, total });
  const numeros = { treinos: 870, pessoasHoje: 38, agora: 5, agachamento: soma(1520, 48300), flexao: soma(640, 15900), barra: soma(85, 2140), prancha: soma(1920, 39600), corrida: soma(46200, 1280000) };
  if (exemplo) Object.assign(numeros, { treinos: 18740, pessoasHoje: 312, agora: 27, agachamento: soma(12480, 691000), flexao: soma(5240, 228000), barra: soma(690, 30600), prancha: soma(15700, 566000), corrida: soma(378000, 18300000) });
  if (busca.includes('cena=meta')) {
    numeros.treinos = 1003;
    localStorage.setItem('juarafit:v1', JSON.stringify({ ...JSON.parse(localStorage.getItem('juarafit:v1')), metaJuara: 500 }));
  }
  if (busca.includes('cena=vazio')) Object.assign(numeros, { treinos: 0, pessoasHoje: 0, agora: 0, agachamento: soma(0, 0), flexao: soma(0, 0), barra: soma(0, 0), prancha: soma(0, 0), corrida: soma(0, 0) });
  // eventos inventados, sempre algumas semanas para a frente. ?semeventos mostra a lista vazia
  const daqui = (n, semana) => { const d = new Date(); d.setDate(d.getDate() + n); while (d.getDay() !== semana) d.setDate(d.getDate() + 1); return dia(Math.round((new Date() - d) / 864e5)); };
  const amigo = (i) => ({ id: 'p' + (i + 1), nome: nomes[i] });
  const domingo = daqui(12, 0);
  // ?patrocinio: como fica com o evento em destaque ligado
  if (/[?&]patrocinio/.test(busca)) window.SIM_DESTAQUE = true;
  const eventos = busca.includes('semeventos') ? [] : [
    { id: 'v1', titulo: 'Corrida da Lua', empresa: 'Loja Exemplo', cor: '#0c1f5e', lua: true, dia: daqui(18, 6), hora: '19h30', local: 'Parque da cidade', distancia: '5 km', preco: 30, sobre: 'Corrida leve pela cidade, com água no caminho e medalha na chegada.', brinde: 'A medalha da Lua, na sua estante', modalidade: 'corrida', idade: 12, levar: ['Água', 'Tênis', 'Lanterna'], inscricao: 'https://example.com/corrida-da-lua', whatsapp: '66900000000', destaque: true, pessoas: 142, amigos: [amigo(0), amigo(1), amigo(2)], vou: false },
    { id: 'v2', titulo: 'Pedal da Família', empresa: 'Bike Exemplo', cor: '#1f7a45', dia: domingo, hora: '7h', local: 'Praça central', distancia: '12 km', preco: 0, sobre: 'Passeio devagar, para criança e adulto.', modalidade: 'pedal', levar: ['Capacete', 'Água'], whatsapp: '66900000000', destaque: false, pessoas: 58, amigos: [amigo(4)], vou: false },
    { id: 'v3', titulo: 'Aulão na praça', empresa: 'Academia Exemplo', cor: '#4a2060', imagem: 'fotos/casa.jpg', dia: daqui(25, 6), hora: '17h', local: 'Praça central', preco: 0, sobre: 'Uma hora de treino com professor, para quem está começando.', modalidade: 'aulao', levar: ['Água', 'Tênis', 'Protetor solar'], whatsapp: '66900000000', destaque: false, pessoas: 34, amigos: [], vou: false },
    { id: 'v4', titulo: 'Torneio de flexão', empresa: 'Suplementos Exemplo', cor: '#b83a0b', dia: daqui(38, 6), hora: '16h', local: 'Ginásio', preco: 15, sobre: 'Quem faz mais flexões em dois minutos. Tem feminino e masculino.', modalidade: 'outro', idade: 16, levar: ['Água'], whatsapp: '66900000000', destaque: false, pessoas: 21, amigos: [amigo(5), amigo(6)], vou: false },
  ];
  // o que as pessoas criaram e o dono confere. ?dono abre o Painel do dono; ?menor é a conta de um adolescente
  const envio = (x) => ({ tipo: 'evento', cor: '#d81d71', preco: 0, propaganda: false, pago: false, situacao: 'enviado', pessoas: 0, dia: '', hora: '', local: '', whatsapp: '66900000000', ...x });
  const loja = (endereco, dias, abre, fecha) => ({ endereco, dias, abre, fecha });
  const todoDia = [0, 1, 2, 3, 4, 5, 6];
  const envios = [
    envio({ id: 'e1', titulo: 'Desafio da Escada', empresa: 'Academia Exemplo', cor: '#b83a0b', dia: daqui(14, 6), hora: '8h', local: 'Estádio', sobre: 'Quem sobe mais vezes em dez minutos. Leve tênis e água.', propaganda: true }),
    envio({ id: 'e2', tipo: 'anuncio', titulo: 'Tênis com 20% off', empresa: 'Loja Exemplo', cor: '#4a2060', sobre: 'Tênis de corrida, do 34 ao 44.', brinde: '20% nos tênis de corrida', loja: loja('Avenida Exemplo, 850, Centro', [1, 2, 3, 4, 5, 6], '8h', '18h'), codigos: 0, propaganda: true }),
  ];
  // ?cinco: como fica com cinco empresas pagando
  if (/[?&](cinco|dez)/.test(busca)) {
    if (busca.includes('dez')) [
      ['Marmita do treino', 'Cozinha Exemplo', '#1f7a45', 'Comida leve, pronta para levar.', 'um suco na primeira'],
      ['Semana da academia', 'Academia Modelo', '#d81d71', 'Venha conhecer os aparelhos com um professor.', 'três dias grátis'],
      ['Bike revisada', 'Oficina Exemplo', '#b83a0b', 'Freio, marcha e pneu conferidos na hora.', 'calibragem grátis'],
      ['Açaí depois do treino', 'Açaí Exemplo', '#4a2060', 'Mostre o treino de hoje no balcão.', '10% de desconto'],
      ['Farmácia amiga', 'Farmácia Exemplo', '#0e6a75', 'Passe para medir a pressão antes de começar.', 'medição grátis'],
    ].forEach(([titulo, empresa, cor, sobre, brinde], i) => envios.push(envio({ id: 'd' + i, tipo: 'anuncio', titulo, empresa, cor, sobre, brinde, loja: loja(`Rua Exemplo, ${120 + i * 35}, Centro`, i % 2 ? todoDia : [1, 2, 3, 4, 5, 6], i === 3 ? '14h' : '7h30', i === 3 ? '22h' : '18h'), codigos: 50, propaganda: true })));
    envios.push(envio({ id: 'e3', tipo: 'anuncio', titulo: 'Comece o ano treinando', empresa: 'Studio Exemplo', cor: '#0e6a75', sobre: 'Na primeira semana de janeiro, para quem mostrar o agachamais.com.br.', brinde: 'avaliação física grátis', loja: loja('Rua Modelo, 45, Jardim', todoDia, '5h30', '23h'), codigos: 20, propaganda: true }));
    envios.forEach((x) => Object.assign(x, { situacao: 'no_ar', pago: true, pessoas: 27 }));
    if (eventos.length) eventos[1].destaque = true;
    envios.push(envio({ id: 'e4', titulo: 'Caminhada das seis', empresa: 'Grupo Exemplo', cor: '#1f7a45', dia: daqui(20, 3), hora: '6h', local: 'Praça central', sobre: 'Quarenta minutos em ritmo leve, para começar bem o dia.', situacao: 'no_ar', pessoas: 12 }));
  }
  const menor = /[?&]menor/.test(busca);
  if (menor) perfil.menor = true;
  if (busca.includes('mudou')) Object.assign(eventos.find((x) => x.id === 'v3'), { vou: true, mudou: true });
  const noAr = (x) => ({ ...x, meu: meusIds.includes(x.id) || undefined, destaque: x.propaganda, amigos: [], vou: !!x.vou, mudou: !!x.vou && !!x.marcado && x.marcado !== x.dia + x.hora + x.local, cancelado: x.situacao === 'cancelado',
    ...(x.tipo === 'anuncio' ? { loja: x.loja && { cidade: 'Juara, MT', ...x.loja }, logo: x.empresa === minhaTurma?.nome ? 'minha' : { 'Açaí Exemplo': 'e1', 'Farmácia Exemplo': 'e2', 'Oficina Exemplo': 'e3' }[x.empresa], ate: dia(x.criado ? -6 : -2), restam: x.codigos ? x.codigos - (x.criado ? 0 : 18) - (codigos.pegos.includes(x.id) ? 1 : 0) : undefined, meuCodigo: codigos.pegos.includes(x.id) ? 'R7T4K' : undefined, codigoUsado: codigos.usado === x.id } : {}) });
  // código do desconto: vale entre "Quem treina" e "Empresa" até fechar a aba
  const codigos = { pegos: [], usado: null, ...JSON.parse(sessionStorage.getItem('sim:codigos') || '{}') };
  const guardarCodigos = () => sessionStorage.setItem('sim:codigos', JSON.stringify(codigos));
  const doDesconto = () => envios.find((x) => x.criado && x.codigos !== undefined && x.situacao === 'no_ar') ?? envios.find((x) => x.titulo === 'Açaí depois do treino') ?? { id: 'd3', titulo: 'Açaí depois do treino', brinde: '10% de desconto' };
  const meusIds = [];
  const pedidosAmigo = [{ id: 'n1', nome: 'Regina' }, { id: 'n2', nome: 'Samuel' }];
  if (planoEmpresa === 'pago') { envios.push(envio({ id: 'e9', titulo: 'Caminhada do Açaí', empresa: 'Açaí Exemplo', cor: '#b83a0b', dia: daqui(21, 6), hora: '17h', local: 'Praça central', sobre: 'Volta leve pela praça e açaí no final.', situacao: 'no_ar', pessoas: 34 })); meusIds.push('e9'); }
  const novosAmigos = [];
  const haDias = (n) => new Date(Date.now() - n * 864e5).toISOString();
  const chamados = [{ codigo: 'K7M2', nome: 'Camila', id: 'p1', situacao: 'aceitou', quando: haDias(0) }, { codigo: 'K7M3', nome: 'Rafael', id: null, situacao: 'abriu', quando: haDias(1) }, { codigo: 'K7M4', nome: 'Bruna', id: null, situacao: 'enviado', quando: haDias(3) }, { codigo: 'K7M5', nome: 'Diego', id: null, situacao: 'venceu', quando: haDias(65) }];

  // Simulação: o que a empresa cria fica guardado até fechar a aba, e a aprovação sai sozinha em 8 segundos.
  const lado = ver === 'empresa' || ver === 'nova' ? ver : ver === 'cliente' ? sessionStorage.getItem('sim:lado') : null;
  if (ver === 'empresa' || ver === 'nova') sessionStorage.setItem('sim:lado', ver);
  const sim = { turma: null, eventos: [], fotos: {}, entregue: false, ...(lado ? JSON.parse(sessionStorage.getItem('sim:' + lado) || '{}') : {}) };
  if (lado === 'nova') { minhaTurma = sim.turma; envios.splice(envios.findIndex((x) => x.id === 'e9') >>> 0, 1); meusIds.length = 0; }
  else if (sim.turma) minhaTurma = sim.turma;
  entregue = sim.entregue;
  for (const x of sim.eventos) { const i = envios.findIndex((e) => e.id === x.id); if (i < 0) envios.unshift(x); else envios[i] = x; if (!meusIds.includes(x.id)) meusIds.push(x.id); }
  const guardar = () => {
    if (!lado) return;
    // o link da loja criada aqui abre com o nome dela, mesmo em outra aba
    const novo = minhaTurma?.desafios.find((d) => d.criado);
    if (novo) localStorage.setItem('sim:link', JSON.stringify({ loja: minhaTurma.nome, cor: minhaTurma.cor, endereco: minhaTurma.dados?.endereco || null, tipo: novo.tipo, meta: novo.meta, premio: novo.premio, validade: novo.validade, comeca: novo.comeca, quantos: novo.desconto ? null : novo.quantos, restam: novo.restam, desconto: novo.desconto, produto: novo.produto, minimo: novo.minimo, vagas: novo.quantos, inscritos: 0 }));
    const tudo = { turma: minhaTurma, eventos: envios.filter((x) => meusIds.includes(x.id)), fotos: sim.fotos, entregue };
    try { sessionStorage.setItem('sim:' + lado, JSON.stringify(tudo)); } catch { sessionStorage.setItem('sim:' + lado, JSON.stringify({ ...tudo, fotos: {} })); }
  };
  let exigeSim = false;
  const aprovarSozinho = () => {
    if (!lado || window.SIM_PAGO === false) return; // sem o plano, a loja não vai para o ar
    const velho = (x) => x.criado && Date.now() - x.criado > 8000;
    // com o plano, o produto entra no ar na hora (banco 57); só a propaganda espera
    for (const d of minhaTurma?.desafios ?? []) if (!d.aprovado && (d.desconto ? d.criado : velho(d))) { d.aprovado = true; d.numeros = { inscritos: Math.min(12, d.quantos), cumpriram: 1, usaram: 0, parados: 0 }; if (!minhaTurma.pessoas) Object.assign(minhaTurma, { pessoas: 38, cumpriram: 1 }); }
    for (const x of envios) if (x.situacao === 'enviado' && !x.suspeita && !exigeSim && velho(x)) Object.assign(x, { situacao: 'no_ar', pago: true, pessoas: 12 });
    guardar();
  };
  /** Como quem treina vê a turma da empresa: o primeiro desafio criado já aparece cumprido, para testar o prêmio até o fim. */
  const vistaDoCliente = () => {
    aprovarSozinho();
    if (!lado || !minhaTurma) return empresas;
    const criados = minhaTurma.desafios.filter((d) => d.criado && d.aprovado).map((d, i) => ({
      id: d.id, titulo: d.tipo === 'km' ? `Corra ${d.meta} km no mês` : d.tipo === 'pedal' ? `Pedale ${d.meta} km no mês` : d.comeca ? '40 agachamentos no dia' : `40 agachamentos por dia, ${d.meta} dias ${d.tipo === 'mes' ? 'no mês' : 'seguidos'}`,
      validade: d.validade, comeca: d.comeca, quantos: d.desconto ? null : d.quantos, restam: d.restam, desconto: d.desconto, produto: d.produto, minimo: d.minimo, preco: d.preco, foto: temFoto(d), link: 'K7M2Q9P', vagas: d.quantos, inscritos: d.numeros?.inscritos ?? 0, inscrito: true,
      premio: d.premio, unidade: ['km', 'pedal'].includes(d.tipo) ? 'km' : 'dias', meta: d.meta, feito: i ? Math.floor(d.meta / 2) : d.meta, ...(i ? {} : { codigo: 'K7M2Q9', entregue }),
    }));
    const h = minhaTurma.dados ?? {};
    if (lado === 'nova') return criados.length ? [{ id: 'minha', dias: h.dias, abre: h.abre, fecha: h.fecha, almoco_sai: h.almoco_sai, almoco_volta: h.almoco_volta, dona: busca.includes('poucas'), nome: minhaTurma.nome, cor: minhaTurma.cor, endereco: minhaTurma.dados?.endereco || null, cidade: 'Juara', ramo: minhaTurma.ramo, whatsapp: minhaTurma.dados?.whatsapp, pessoas: minhaTurma.pessoas, minha: true, desafios: criados }, ...empresas] : empresas;
    return empresas.map((e) => (e.id === 'e1' ? { ...e, nome: minhaTurma.nome, cor: minhaTurma.cor, desafios: [...criados, ...e.desafios] } : e));
  };
  // a foto que a loja mandou fica na nuvem de mentira; a do exemplo já vem pronta
  const temFoto = (d) => (minhaTurma && fotos[`empresa/${minhaTurma.id}-${d.id}.jpg`] ? true : typeof d.foto === 'string' ? d.foto : false);
  // para o dono aprovar e responder
  const pendentesDemo = [{ id: 'pd1', empresa: 'pe1', loja: 'Lanchonete Exemplo', ramo: 'Lanchonete', titulo: '40 agachamentos por dia, 5 dias seguidos', premio: '15% em Lanche natural', produto: 'Lanche natural', desconto: 15, preco: 20, minimo: 20, quantos: 20, validade: dia(-90), comeca: null, foto: true }, { id: 'pd2', empresa: 'pe1', loja: 'Lanchonete Exemplo', ramo: 'Lanchonete', titulo: '40 agachamentos por dia, 3 dias seguidos', premio: '10% em Suco', produto: 'Suco', desconto: 10, preco: 12.5, minimo: 12, quantos: 1, validade: dia(-90), comeca: null, foto: false }];
  const noArDemo = [{ ...pendentesDemo[0], id: 'na1', loja: 'Moda Exemplo', ramo: 'Roupas', premio: '10% em Camiseta', produto: 'Camiseta', desconto: 10, preco: 60, foto: false }];
  const pedidosDemo = [{ id: 'q1', loja: 'Mercado Exemplo', ramo: 'Mercado', texto: 'Eu quero mais de 5 produtos. Tenho ofertas toda semana.', quantos: '10', whatsapp: '66900000000', quando: new Date(Date.now() - 7200000).toISOString(), max: 5 }];
  const premioDoTeste = () => {
    const d = lado && minhaTurma?.desafios.find((x) => x.criado && x.aprovado);
    if (d) return { cliente: 'Alex', premio: d.premio, desconto: d.desconto, produto: d.produto, minimo: d.minimo, preco: d.preco, validade: d.validade, vencido: false, desafio: `${d.meta} ${d.tipo === 'km' ? 'km de corrida no mês' : d.tipo === 'pedal' ? 'km de pedal no mês' : d.tipo === 'mes' ? 'dias no mês' : 'dias seguidos'}` };
    return lado === 'nova' ? null : { cliente: 'Ana', premio: '10% em 1 açaí de 500 ml', desafio: '10 dias seguidos', desconto: 10, produto: '1 açaí de 500 ml', minimo: 20, preco: 18, validade: dia(-30), vencido: false };
  };
  const rpc = {
    eventos: () => (aprovarSozinho(), busca.includes('semeventos') ? [] : [...eventos, ...envios.filter((x) => x.situacao === 'no_ar' || (x.situacao === 'cancelado' && x.vou)).map(noAr)].filter((x) => !menor || (!x.destaque && !x.maiores && !(x.idade > 14)))),
    meus_eventos: () => (aprovarSozinho(), envios.filter((x) => meusIds.includes(x.id))),
    enviar_evento: ({ p }) => {
      const { tem_imagem, imagem_nova, id, ...x } = p;
      // como o banco 64: grátis entra na hora; o que parecer fora das regras espera (aqui, só algumas palavras)
      const suspeita = /cerveja|cachaça|chopp|vodka/i.test(x.titulo + x.sobre) ? 'bebida alcoólica' : /sorteio|rifa/i.test(x.titulo + x.sobre) ? 'rifa ou sorteio' : undefined;
      const entra = { suspeita, situacao: x.propaganda || suspeita || exigeSim ? 'enviado' : 'no_ar' };
      const velho = envios.find((e) => e.id === id);
      const nid = velho ? id : 'm' + Date.now();
      x.imagem = !tem_imagem ? undefined : imagem_nova || !velho ? `evento/${nid}.jpg` : velho.imagem;
      if (!velho) { envios.unshift(envio({ ...x, id: nid, criado: Date.now(), ...entra })); meusIds.push(nid); guardar(); return nid; }
      const mudou = imagem_nova || velho.situacao !== 'no_ar' || ['titulo', 'dia', 'hora', 'local', 'preco', 'brinde', 'cartaz', 'propaganda', 'idade', 'inscricao'].some((k) => velho[k] !== x[k]) || JSON.stringify(velho.loja) !== JSON.stringify(x.loja);
      Object.assign(velho, x, mudou ? { ...entra, motivo: undefined, criado: Date.now() } : {});
      guardar();
      return nid;
    },
    eventos_no_ar: () => envios.filter((x) => x.situacao === 'no_ar' && x.tipo === 'evento' && !x.propaganda).map((x) => ({ denuncias: 0, ...x })),
    aprovacao_dos_eventos: ({ p_exigir }) => (p_exigir == null ? exigeSim : (exigeSim = p_exigir)),
    denunciar_evento: () => null,
    cancelar_evento: ({ p_evento }) => { envios.find((x) => x.id === p_evento).situacao = 'cancelado'; guardar(); return null; },
    eventos_pendentes: () => envios.filter((x) => x.situacao === 'enviado' || x.situacao === 'pagar'),
    decidir_evento: ({ p_evento, p_decisao, p_motivo }) => {
      const x = envios.find((e) => e.id === p_evento);
      if (p_decisao === 'pago') x.pago = true;
      x.situacao = p_decisao === 'aprovar' || p_decisao === 'pago' ? (x.propaganda && !x.pago ? 'pagar' : 'no_ar') : p_decisao === 'ajuste' ? 'ajuste' : 'recusado';
      x.motivo = p_motivo;
      x.suspeita = undefined;
      return null;
    },
    ir_ao_evento: ({ p_evento, p_vou }) => { const e = [...eventos, ...envios].find((x) => x.id === p_evento); if (!!e.vou !== p_vou) e.pessoas += p_vou ? 1 : -1; e.vou = p_vou; e.mudou = false; e.marcado = e.dia + e.hora + e.local; return null; },
    juara_em_numeros: () => numeros,
    ranking,
    ranking_geral: ({ p_desafio, p_semana, p_sexo, p_faixa }) => {
      const base = { geral: [95, 80, 75, 70, 65, 55, 45, 40, 30, 20], agachamento: [88, 71, 64, 55, 47, 42, 40, 31, 28, 20], flexao: [34, 29, 26, 23, 21, 18, 17, 14, 12, 9], barra: [11, 9, 8, 6, 5, 4, 3, 2, 2, 1], prancha: [95, 72, 60, 48, 37, 33, 29, 24, 20, 12], corrida: [21400, 18050, 14700, 11900, 9600, 8200, 7100, 5300, 3900, 2000] }[p_desafio];
      // a pessoa está em lugar diferente em cada um; o melhor dela é o agachamento
      const meu = { geral: 7, agachamento: 2, flexao: 5, barra: 4, prancha: 4, corrida: 8 }[p_desafio];
      const desloca = (p_sexo ? 2 : 0) + (p_faixa ? 3 : 0) + (p_semana ? 0 : 1);
      return base.map((v, i) => ({ posicao: i + 1, nome: i === meu ? 'Alex' : nomes[(i * 3 + 1 + desloca) % nomes.length], valor: p_semana ? v : v * 2, eu: i === meu, sexo: p_sexo || 'masculino', faixa: p_faixa || '30 a 44' }));
    },
    // ranking por cidade, estado e Brasil: gente e cidades de exemplo
    ranking_lugar: ({ p_tipo, p_escopo, p_cidade, p_uf, p_sexo, p_faixa }) => {
      const dentro = p_escopo === 'cidade', minha = p_cidade === 'Juara' && p_uf === 'MT';
      const hojeDia = new Date().getDate();
      const semente = [...p_cidade + p_escopo + p_tipo + (p_sexo || '') + (p_faixa || '')].reduce((s, c) => s + c.charCodeAt(0), 0);
      const base = [840, 720, 655, 610, 585, 540, 512, 498, 470, 430, 395, 360, 324, 310, 275, 240, 198, 150, 90, 40];
      const conta = { agachamento: (v) => v, constancia: (v) => Math.max(1, Math.round(hojeDia * Math.min(1, v / 720))), corrida: (v) => v * 46, pedal: (v) => v * 118 }[p_tipo];
      const vezes = p_escopo === 'brasil' ? 1390 / 840 : p_escopo === 'estado' ? 1.27 : minha ? 1 : 0.6 + (semente % 5) / 10;
      const soMeus = (!p_sexo || p_sexo === perfil.sexo) && (!p_faixa || p_faixa === '30 a 44');
      const casa = dentro && minha && soMeus;
      const meu = conta(310);
      const faixas = ['60 ou mais', '30 a 44', '18 a 29', '30 a 44', '45 a 59'];
      const lugares = p_escopo === 'brasil' ? [['Recife', 'PE'], ['Sinop', 'MT'], ['Londrina', 'PR'], ['Feira de Santana', 'BA'], ['Juara', 'MT']] : p_escopo === 'estado' ? [['Sinop', p_uf], ['Juara', p_uf], ['Cuiabá', p_uf], ['Sorriso', p_uf]] : [[p_cidade, p_uf]];
      const linhas = base.map((v, i) => {
        const eu = casa && i === 13, k = (i * 3 + semente) % nomes.length, [cidade, uf] = lugares[i % lugares.length];
        // só parte das pessoas deixou o rosto aparecer
        return { posicao: i + 1, nome: eu ? 'Alex' : i === 12 && casa ? 'João Vitor' : nomes[k], valor: eu ? meu : conta(Math.round(v * vezes)), eu, faixa: p_faixa || faixas[i % 5], cidade, uf, foto: eu ? 'eu' : k % 5 !== 4 ? 'p' + k : null };
      });
      if (!soMeus) return { linhas, eu: null, frente: null };
      const posicao = { cidade: 14, estado: 187, brasil: 2318 }[p_escopo];
      const acima = casa ? linhas[12] : { nome: null, valor: p_tipo === 'constancia' ? meu : meu + { agachamento: 4, corrida: 300, pedal: 700 }[p_tipo] };
      return { linhas, eu: { posicao, valor: meu }, frente: { nome: acima.nome, valor: acima.valor } };
    },
    // ranking do joguinho: gente inventada, com os pontos de verdade de quem está jogando aqui
    jogo_pontuar: ({ p }) => { for (const x of p) { const a = (jogo[x.movimento] ??= { pontos: 0, nivel: 1 }); a.pontos = Math.max(a.pontos, x.pontos); a.nivel = Math.max(a.nivel, x.nivel); } return null; },
    jogo_ranking: ({ p_movimento, p_escopo }) => {
      const meus = p_movimento ? [jogo[p_movimento]].filter(Boolean) : Object.values(jogo), valor = meus.reduce((a, x) => a + x.pontos, 0), nivel = Math.max(1, ...meus.map((x) => x.nivel));
      const amigos = rpc.minha_corrente().amigos.filter((a) => !a.eu), s = (p_movimento || 'tudo').length + p_escopo.length, vezes = (p_movimento ? 1 : 3) * ({ brasil: 4, estado: 2 }[p_escopo] || 1);
      const lugares = p_escopo === 'brasil' ? [['Recife', 'PE'], ['Sinop', 'MT'], ['Londrina', 'PR'], [lugar.cidade, lugar.uf]] : p_escopo === 'estado' ? [['Sinop', 'MT'], ['Cuiabá', 'MT'], [lugar.cidade, lugar.uf]] : [[lugar.cidade, lugar.uf]];
      const outros = (p_escopo === 'amigos' ? amigos.slice(0, 8).map((a) => a.nome) : Array.from({ length: 18 }, (_, i) => nomes[(i * 3 + s) % nomes.length]))
        .map((nome, i) => { const v = Math.round((62000 / (1 + i * 0.45)) * vezes) + ((i * 37 + s) % 90); return { nome, valor: v, nivel: Math.max(1, 9 - Math.floor(i / 1.6)), eu: false, cidade: lugares[i % lugares.length][0], uf: lugares[i % lugares.length][1] }; });
      const linhas = [...outros, ...(valor ? [{ nome: perfil.primeiro_nome, valor, nivel, eu: true, cidade: lugar.cidade, uf: lugar.uf }] : [])].sort((a, b) => b.valor - a.valor).map((l, i) => ({ posicao: i + 1, ...l }));
      const eu = linhas.find((l) => l.eu) || null, frente = eu && eu.posicao > 1 ? linhas[eu.posicao - 2] : null;
      return { cidade: lugar.cidade, uf: lugar.uf, aparece: perfil.aparece_ranking, menor: false, amigos: amigos.length, linhas, eu, frente };
    },
    meu_lugar: () => lugar,
    escolher_lugar: ({ p_cidade, p_uf }) => (lugar = { ...lugar, cidade: p_cidade, uf: p_uf }),
    foto_no_ranking: ({ p_liga }) => (lugar = { ...lugar, foto: p_liga }),
    cidades_ranking: ({ p_busca }) => {
      const solto = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      return [['Cuiabá', 'MT', 1840], ['Recife', 'PE', 1512], ['Londrina', 'PR', 1203], ['Feira de Santana', 'BA', 874], ['Sinop', 'MT', 412], ['Sorriso', 'MT', 268], ['Alta Floresta', 'MT', 190], ['Juara', 'MT', 156], ['Juína', 'MT', 131], ['Porto dos Gaúchos', 'MT', 38], ['Novo Horizonte do Norte', 'MT', 21], ['Sinimbu', 'RS', 9]]
        .filter(([nome]) => solto(nome).startsWith(solto(p_busca || ''))).slice(0, 8).map(([nome, uf, pessoas]) => ({ nome, uf, pessoas }));
    },
    minha_corrente: () => ({
      codigo: 'ALEX24',
      amigos: ['Alex', ...nomes.slice(0, plano === 'gratis' ? (localStorage.getItem('juarafit:convidou') ? 5 : 0) : plano ? 5 : 15)].map((nome, i) => ({ id: i ? 'p' + i : 'eu', nome, eu: !i, treinou: i < (plano ? 5 : 13), completo: i === 1 || i === 3, seguidos: i ? [0, 12, 5, 3, 1, 7][i % 6] : 0 })).concat(novosAmigos),
      pedidos: [...pedidosAmigo],
    }),
    pedir_amizade: () => true,
    // ?convite=A1B2C3D4E5F6 mostra como o amigo chega pelo link
    meu_convite: () => 'A1B2C3D4E5F6',
    quem_mandou: () => ({ nome: 'Bianca' }),
    ver_convite: () => ({ nome: 'Bianca' }),
    convidar_pessoa: ({ p_nome }) => { const velho = chamados.find((c) => c.nome === p_nome.trim() && c.situacao === 'enviado'); if (velho) return velho.codigo; chamados.unshift({ codigo: 'K' + (700 + chamados.length), nome: p_nome.trim(), id: null, situacao: 'enviado', quando: new Date().toISOString() }); return chamados[0].codigo; },
    meus_convites: () => chamados,
    abriu_link: () => null,
    presente_esperando: () => null,
    entrar_pelo_convite: () => { novosAmigos.push({ id: 'px', nome: 'Bianca', eu: false, treinou: true }); return { deu: 'amigos', nome: 'Bianca', id: 'px' }; },
    aceitar_convite: () => { novosAmigos.push({ id: 'px', nome: 'Bianca', eu: false, treinou: true }); return 'amigos'; },
    responder_amizade: ({ p_de, p_aceita }) => { const i = pedidosAmigo.findIndex((p) => p.id === p_de); const [p] = pedidosAmigo.splice(i, 1); if (p_aceita) novosAmigos.push({ ...p, eu: false, treinou: true }); return null; },
    desfazer_amizade: () => null,
    // quem ainda não chamou ninguém no grátis não tem turma: assim aparece o cadeado do Amigos Fit
    minhas_turmas: () => (plano === 'gratis' && !localStorage.getItem('juarafit:convidou') ? [] : Object.keys(turmas).map(resumo)),
    criar_turma: ({ p_nome, p_tipo, p_dias, p_competir }) => {
      const id = 't' + (Object.keys(turmas).length + 1);
      turmas[id] = { nome: p_nome.trim(), tipo: p_tipo, dias_semana: p_dias, codigo: 'NOVA24', treinao: null, combinado: null, combinado_quem: null, combinado_de: null, combinado_ate: null, criador: true, eu: { competir: p_competir, topou: false, vai: false }, pessoas: gente(3, 0).slice(2).map((p) => ({ ...p, competir: p_competir, hoje: false, semana: 0, semanas: 0, no_combinado: 0, forcas: 0, nova: true })), pedidos: [] };
      return id;
    },
    buscar_turmas: () => [{ id: 'x1', nome: 'Dança de domingo', tipo: 'dança', pessoas: 14 }, { id: 'x2', nome: 'Beach da praça', tipo: 'beach tennis', pessoas: 8 }, { id: 'x3', nome: 'Caminhada da manhã', tipo: 'caminhada', pessoas: 19 }, { id: 'x4', nome: 'Futebol de quarta', tipo: 'futebol', pessoas: 20 }],
    // no grátis, uma amiga tentou entrar na turma completa
    avisar_turma_cheia: () => null,
    quem_quer_entrar: ({ p_turma }) => (new URLSearchParams(busca).get('plano') === 'gratis' && p_turma === 't1' ? ['Marina'] : []),
    ver_turma: ({ p_turma }) => turmas[p_turma] || turmas.t1,
    conquistas_da_turma: ({ p_turma }) => (turmas[p_turma] || turmas.t1).pessoas.map((p, i) => ({ id: p.id, conquistas: ['1 treino', '3 treinos', '2 semanas'].slice(0, (i % 3) + 1) })),
    ranking_fogo: () => [['r1', 'Passos do Bairro', 'caminhada', 5, 41], ['r2', 'Caminhada da manhã', 'caminhada', 4, 33], ['r3', 'Dança de domingo', 'dança', 6, 18], ['t1', 'Galera do Agacha', 'treino', 3, 9], ['r4', 'Beach da praça', 'beach tennis', 4, 6, true], ['r5', 'As três mosqueteiras', 'treino', 3, 4, true]]
      .map(([id, nome, tipo, pessoas, passos, nova], i) => ({ posicao: i + 1, id, nome, tipo, pessoas, passos, nova: !!nova, minha: id === 't1' })),
    semanas_meta: () => 3,
    fogo_turma: ({ p_turma }) => ({ t1: { passos: 9, parada: 0 }, t2: { passos: 34, parada: 0 }, t3: { passos: 4, parada: 2 } }[p_turma] || { passos: 3, parada: 1 }),
    agachamentos_turma: ({ p_turma }) => (turmas[p_turma] || turmas.t1).pessoas.map((p, i) => ({ id: p.id, reps: [120, 210, 95, 160, 80, 140, 60, 175, 40][i % 9] })),
    // "Na cidade": as pessoas inventadas correm perto de onde o teste está; a p2 e a p3 caem no mesmo quadrado
    correndo_enviar: ({ p_lat, p_lon }) => (menor ? false : ((window.__correndo = [p_lat, p_lon]), true)),
    correndo_sair: () => { window.__correndo = null; return null; },
    correndo_ver: () => {
      const eu = window.__correndo;
      const gente = [['p1', -0.003, -0.006, 2140, 't1'], ['p2', 0.006, 0.003, 3810, null], ['p3', 0.006, 0.003, 1260, 't1'], ['p4', 0, 0, 940, null]];
      return { total: gente.length + 1 + (eu ? 1 : 0), pessoas: !eu ? [] : gente.map(([id, a, b, metros, turma]) => ({ id, nome: nomes[id.slice(1) - 1], lat: eu[0] + a, lon: eu[1] + b, metros, amigo: !turma, turma, turma_nome: turma && resumo(turma).nome })) };
    },
    mandar_forca: () => null,
    // a loja de quem está na área da empresa tem o mesmo número dos dois lados, como no banco
    turmas_empresas: () => (busca.includes('poucas') ? vistaDoCliente().slice(0, busca.includes('poucas=1') ? 1 : 3) : busca.includes('cheia') ? [...vistaDoCliente(), ...maisLojas] : vistaDoCliente()).map((e) => (e.id === 'e1' && minhaTurma && e.nome === minhaTurma.nome ? { ...e, id: 'minha' } : e))
      // ?primeira: a pessoa ainda não escolheu nada
      .map((e) => (busca.includes('primeira') ? { ...e, minha: false, desafios: e.desafios.map((d) => ({ ...d, feito: 0, codigo: null, inscrito: false, entregue: false })) } : e)),
    avaliar_loja: ({ p_empresa, p_nota }) => (avaliarDemo(p_empresa, p_nota), null),
    ver_loja_do_link: ({ p_codigo }) => p_codigo === 'ZZZZZZZ' ? null : { id: 'e5', nome: empresas[4].nome, ramo: 'Suplementos', cidade: 'Juara', dona: busca.includes('linkdona'), minha_nota: empresas[4].minha_nota },
    relatos_da_loja: () => (minhaTurma && lado !== 'nova' ? relatosDemo : []),
    pedir_analise: ({ p_relato }) => { relatosDemo.find((x) => x.id === p_relato).analise = 'pedida'; return null; },
    avaliar_pelo_link: ({ p_nota }) => (avaliarDemo('e5', p_nota), 'e5'),
    entrar_empresa: ({ p_turma }) => { (empresas.find((e) => e.id === (p_turma === 'minha' ? 'e1' : p_turma)) ?? {}).minha = true; return null; },
    sair_empresa: ({ p_turma }) => { (empresas.find((e) => e.id === (p_turma === 'minha' ? 'e1' : p_turma)) ?? {}).minha = false; return null; },
    pegar_premio: ({ p_desafio }) => {
      const d = empresas.flatMap((e) => e.desafios).find((x) => x.id === p_desafio);
      if (!d) return null;
      if (fimDoDesafio === 'porpouco') d.restam = 0;
      if (d.desconto) return (d.codigo = 'K7M2Q9');
      if (!d.restam) return erro('premios_acabaram');
      d.restam--;
      return (d.codigo = 'K7M2Q9');
    },
    desafios_pendentes: () => pendentesDemo,
    produtos_no_ar: () => noArDemo,
    tirar_do_ar: ({ p_desafio }) => { noArDemo.splice(noArDemo.findIndex((x) => x.id === p_desafio), 1); return null; },
    decidir_desafio: ({ p_desafio }) => { pendentesDemo.splice(pendentesDemo.findIndex((x) => x.id === p_desafio), 1); return null; },
    minha_turma_empresa: () => (aprovarSozinho(), { turma: minhaTurma && { max_produtos: 5, ...minhaTurma, desafios: minhaTurma.desafios.map((d) => ({ ...d, foto: temFoto(d) })) } }),
    minhas_fotos: () => minhasFotos(),
    apagar_conta: () => (minhasFotos().length ? new Response('{"message":"fotos_restam"}', { status: 400 }) : null),
    // números inventados. ?anuncio=hoje: primeiro dia. ?anuncio=fim: já terminou. ?anuncio=nao: nenhuma
    contar_anuncio: (p) => { (window.CONTADOS ??= []).push(p.p_passo + ' ' + p.p_evento); return null; },
    resultado_anuncios: () => {
      const jeito = new URLSearchParams(busca).get('anuncio');
      if (lado === 'nova' || jeito === 'nao' || planoEmpresa === 'gratis') return [];
      const um = (id, comecou, viram, tocaram, chamaram, porDia, antes, depois, pegaram, usaram) => ({ id, titulo: 'Açaí depois do treino', brinde: '10% de desconto', cor: '#4a2060', de: dia(comecou), ate: dia(comecou - 6), viram, tocaram, chamaram, dias: porDia.map((v, i) => ({ dia: dia(comecou - i), viram: v })), turma_antes: antes, turma_depois: depois, pegaram, usaram });
      const velho = um('r1', 20, 148, 31, 12, [38, 45, 41, 52, 44, 36, 29], 184, 198, 22, 9);
      return jeito === 'fim' ? [velho] : jeito === 'hoje' ? [um('r2', 0, 9, 1, 0, [9], 212, 212, 1, 0), velho] : [um('r2', 4, 121, 24, 9, [40, 37, 48, 43, 31], 205, 212, 18, codigos.usado ? 8 : 7), velho];
    },
    apagar_minha_loja: ({ p_so_ver }) => { if (!p_so_ver) { minhaTurma = null; guardar(); } return null; },
    salvar_turma_empresa: ({ p_nome, p_ramo, p_cor }) => { minhaTurma = { id: 'minha', pessoas: 0, cumpriram: 0, entregues: 0, desafios: [], hoje: [], ...minhaTurma, nome: p_nome, ramo: p_ramo, cor: p_cor }; guardar(); return null; },
    // o link do desafio: ?desafio=K7M2Q9P mostra como o cliente chega; ?desafio=ZZZZZZZ está fora do ar
    salvar_dados_loja: ({ p }) => { minhaTurma.dados = p; guardar(); return null; },
    minha_loja: () => minhaTurma ? { endereco: null, dias: null, abre: null, fecha: null, whatsapp: null, instagram: null, ...minhaTurma.dados, avaliar: 'K7M2Q9P', notas: lado === 'nova' || busca.includes('planoempresa=gratis') ? { media: null, quantas: 0, usaram: 0 } : { media: 4.9, quantas: 173, usaram: 41 }, links: Object.fromEntries(minhaTurma.desafios.map((d) => [d.id, 'K7M2Q9P'])) } : null,
    ver_desafio_do_link: ({ p_codigo }) => p_codigo === 'ZZZZZZZ' ? null : { turma: 'e5', loja: 'Suplementos Exemplo', cor: '#0e7c86', endereco: 'Avenida Exemplo, 120, Centro', cidade: 'Juara', tipo: 'seguidos', meta: 10, id: empresas[4].desafios[0].id, premio: '10% em 1 coqueteleira', desconto: 10, produto: '1 coqueteleira', minimo: 20, vagas: 20, inscritos: busca.includes('lotado') ? 20 : 12, validade: dia(-30), comeca: null, quantos: null, restam: null, ...JSON.parse(localStorage.getItem('sim:link') ?? '{}') },
    entrar_pelo_link: () => { if (localStorage.getItem('sim:link')) return null; const e = empresas.find((x) => x.id === 'e5'); e.minha = true; Object.assign(e.desafios[0], { inscrito: true, inscritos: 13 }); return 'e5'; },
    garantir_vaga: ({ p_desafio }) => { const e = empresas.find((x) => x.desafios.some((d) => d.id === p_desafio)), d = e.desafios.find((x) => x.id === p_desafio); if (d.inscritos >= d.vagas) return erro('vagas_cheias'); e.minha = true; Object.assign(d, { inscrito: true, inscritos: d.inscritos + 1, avisar: false }); return null; },
    avisar_vaga: ({ p_desafio, p_quero }) => { const d = empresas.flatMap((e) => e.desafios).find((x) => x.id === p_desafio); if (d) d.avisar = p_quero; return null; },
    aumentar_vagas: ({ p_desafio, p_vagas }) => { const d = minhaTurma.desafios.find((x) => x.id === p_desafio); if (p_vagas <= d.quantos) return erro('vagas_so_aumentam'); d.quantos = p_vagas; guardar(); return null; },
    criar_desconto_empresa: ({ p_tipo, p_meta, p_desconto, p_produto, p_minimo, p_vagas, p_validade, p_preco = null }) => { if (minhaTurma.desafios.filter((d) => d.desconto).length >= (minhaTurma.max_produtos ?? 5)) return erro('limite_produtos'); const id = 'n' + Date.now() + minhaTurma.desafios.length; minhaTurma.desafios.push({ id, preco: p_preco, tipo: p_tipo, meta: p_meta, premio: `${p_desconto}% em ${p_produto}`, desconto: p_desconto, produto: p_produto, minimo: p_minimo, quantos: p_vagas, restam: null, validade: p_validade, comeca: null, aprovado: false, numeros: { inscritos: 0, cumpriram: 0, usaram: 0, parados: 0 }, criado: Date.now() }); guardar(); return id; },
    mudar_produto: ({ p_desafio, p_produto, p_preco, p_desconto }) => { const d = minhaTurma.desafios.find((x) => x.id === p_desafio); if (d.numeros?.inscritos) return erro('produto_com_clientes'); Object.assign(d, { produto: p_produto, preco: p_preco, desconto: p_desconto, premio: `${p_desconto}% em ${p_produto}`, aprovado: false, criado: Date.now() }); guardar(); return null; },
    tirar_produto: ({ p_desafio, p_so_ver }) => { const i = minhaTurma.desafios.findIndex((x) => x.id === p_desafio); if (minhaTurma.desafios[i]?.numeros?.inscritos) return erro('produto_com_clientes'); if (!p_so_ver && temFoto({ id: p_desafio }) === true) return erro('fotos_restam'); if (!p_so_ver) { minhaTurma.desafios.splice(i, 1); guardar(); } return null; },
    pedir_mais_produtos: ({ p_texto, p_quantos }) => { if (!minhaTurma) return erro('sem_empresa'); minhaTurma.pedido = { texto: p_texto, quantos: p_quantos, quando: new Date().toISOString() }; guardar(); return null; },
    resolver_pedido_produtos: ({ p_empresa }) => { pedidosDemo.splice(pedidosDemo.findIndex((x) => x.id === p_empresa), 1); return null; },
    criar_desafio_empresa: ({ p_tipo, p_meta, p_premio, p_quantos, p_validade, p_comeca = null }) => { minhaTurma.desafios.push({ id: 'n' + minhaTurma.desafios.length, tipo: p_tipo, meta: p_meta, premio: p_premio, quantos: p_quantos, restam: p_quantos, validade: p_validade, comeca: p_comeca, aprovado: false, criado: Date.now() }); guardar(); return null; },
    conferir_premio: ({ p_codigo }) => { aprovarSozinho(); const p = premioDoTeste(); return p_codigo === 'K7M2Q9' && p ? [{ ...p, entregue }] : []; },
    entregar_premio: () => { const p = premioDoTeste(); entregue = true; minhaTurma.entregues++; minhaTurma.hoje.unshift({ nome: p.cliente, premio: p.premio, hora: 'agora' }); guardar(); return null; },
    pegar_codigo: ({ p_evento }) => { if (!codigos.pegos.includes(p_evento)) codigos.pegos.push(p_evento); guardarCodigos(); return 'R7T4K'; },
    conferir_desconto: ({ p_codigo }) => { aprovarSozinho(); const x = doDesconto(); return p_codigo === 'R7T4K' ? [{ cliente: codigos.pegos.length ? 'Alex' : 'Ana', brinde: x.brinde, titulo: x.titulo, usado: !!codigos.usado }] : []; },
    usar_desconto: () => { codigos.usado = doDesconto().id; guardarCodigos(); return null; },
    bonus_abertos: () => busca.includes('primeira') ? [] : lojas,
    minha_empresa: () => empresa,
    // ?dono abre o painel. ?dono=codigo pede os 6 números (123456 é o errado). ?dono=novo cadastra o celular. Reserva: AB12-CD34-EF56
    porta_do_dono: () => (/[?&]dono/.test(busca) ? portaDemo : null),
    criar_reserva: () => { portaDemo.reserva = 8; return ['AB12-CD34-EF56', '7F3A-91C0-D2E8', '4B6D-0A7E-C915', 'E83F-5D21-6BA4', '19C7-F0B2-8E3D', 'A5D4-3E96-70FC', '62EB-B817-4D0A', 'C0F9-2A5B-E176']; },
    usar_reserva: (c) => { if (c.p_codigo.toUpperCase().replace(/[^0-9A-Z]/g, '') !== 'AB12CD34EF56') return 'errado'; portaDemo.codigo = portaDemo.aberta = false; portaDemo.reserva--; return 'certo'; },
    denuncias_abertas: () => [],
    bonus_pendentes: () => [],
    conferir_cupom: () => [{ cliente: 'Mariana', produto: 'açaí de 500 ml', desconto: 10, extra: 5, validade: dia(-30), usado: false }],
    usar_cupom: () => 15,
    resgatar_cupom: ({ p_bonus }) => { const b = lojas.find((x) => x.id === p_bonus); if (b) b.codigo = 'DEMO-4M9X'; return b?.codigo ?? null; },
  };

  // Painel do dono (?dono) e recado do criador (?recado=pergunta|enquete|aviso|resposta). Números inventados. ?painel=vazio: app recém-ligado
  const ha = (min) => new Date(Date.now() - min * 60000).toISOString();
  const d10 = (n) => ha(n * 1440).slice(0, 10);
  const pessoasPainel = nomes.map((nome, i) => ({ id: 'g' + i, nome, menor: i === 4, parado: [3, 4, null, 0, 5, 0, 7, 3][i % 8], seguidos: [0, 0, 0, 8, 0, 3, 0, 0][i % 8] }));
  const papo = { g0: [{ id: 1, do_dono: false, texto: 'Oi! A contagem da flexão não pegou quando eu estava de joelho.', quando: ha(25), pergunta: 'Você encontrou algum erro no app?' }], g1: [{ id: 2, do_dono: false, texto: 'Nenhum erro. Estou gostando muito!', quando: ha(180), pergunta: 'Você encontrou algum erro no app?' }, { id: 3, do_dono: true, texto: 'Que bom! Conte comigo.', quando: ha(120), pergunta: null }] };
  const naoLidas = new Set(['g0']);
  const meuPapo = [];
  const enviados = [
    { id: 'r1', tipo: 'enquete', texto: 'O que mais atrapalha o seu treino?', quando: ha(1500), enviado: 88, visto: 61, respondido: 44, opcoes: [{ nome: 'Falta de tempo', votos: 23 }, { nome: 'Preguiça', votos: 13 }, { nome: 'Dor', votos: 8 }] },
    { id: 'r2', tipo: 'pergunta', texto: 'Você encontrou algum erro no app?', quando: ha(300), enviado: 17, visto: 12, respondido: 7, opcoes: [] },
  ];
  const gastosPainel = [{ id: 'a1', dia: d10(3), nome: 'Servidor', valor: 35 }, { id: 'a2', dia: d10(9), nome: 'Impulsionar no Instagram', valor: 120 }];
  let analisesDemo = [{ id: 'z1', loja: 'Lanche Exemplo', nota: 1, motivos: ['produto', 'atendimento'], quando: 'hoje', comprou: 'X-salada', texto: 'O lanche veio frio e errado, pedi para trocar e a moça do caixa disse que não podia fazer nada.', resolver: 'Trocar o lanche', dias_de_conta: 0, baixas: 4, usou: false }];
  let notasDemo = [{ id: 'e5', loja: 'Suplementos Exemplo', dia: dia(0), quantas: 14, cinco: 13, um: 0, baixas: 0, contas_novas: 11, ate: new Date().toISOString() }];
  const conferirPainel = [{ id: 'c1', nome: 'Academia Força', ramo: 'Academia', quem: 'Bruno', quando: ha(200) }, { id: 'c2', nome: 'Açaí da Praça', ramo: 'Lanches', quem: 'Lia', quando: ha(3000) }];
  let copiaPainel = null;
  const mesPainel = (n) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`; };
  const quantosRecado = { todos: 88, parou: 17, nunca: 9, firme: 12 };
  let recadoDemo = { pergunta: { id: 'r2', tipo: 'pergunta', texto: 'Oi, tudo bem? Sou o criador do aplicativo. Você encontrou algum erro nele?' }, enquete: { id: 'r1', tipo: 'enquete', texto: 'O que mais atrapalha o seu treino?', opcoes: ['Falta de tempo', 'Preguiça', 'Dor'] }, aviso: { id: 'r3', tipo: 'aviso', texto: 'Domingo tem corrida na praça, às 6 horas. Te espero lá!' }, resposta: { tipo: 'resposta', texto: 'Obrigado por avisar! Já consertei a contagem.' } }[new URLSearchParams(busca).get('recado')] ?? null;
  Object.assign(rpc, {
    medir: ({ p }) => { (window.__uso ??= []).push(p); return null; },
    painel_hoje: () => ({ desde: d10(20), abertos: 42, treinando: { agachamento: 7, flexao: 4, prancha: 2, corrida: 5 }, cadastros: 14, ultimo: { nome: 'Regina', quando: ha(2) }, visitas: [126, 98], treinaram: [37, 41], contas: 88, contas_semana: 31, agir: { nunca: 9, parou: 17, respostas: naoLidas.size, empresas: conferirPainel.length, desafios: 0, pagar: 2, eventos: envios.filter((x) => x.situacao === 'enviado').length, denuncias: 0 } }),
    painel_pessoas: () => ({ grupos: { 'parado:3': 6, 'parado:4': 4, 'parado:5': 3, 'parado:6': 1, 'parado:7': 3, 'firme:1': 14, 'firme:2': 11, 'firme:3': 15, 'firme:7': 8, 'firme:14': 4 }, desde: d10(20), funil: [640, 512, 88, 74, 66], volta: [{ dias: 1, de: 88, voltaram: 52 }, { dias: 7, de: 60, voltaram: 21 }, { dias: 30, de: 0, voltaram: 0 }] }),
    contar_entrada: ({ p }) => { (window.__respostas ??= []).push(p); return null; },
    painel_querem: () => ({ total: 120, marcas: { 'o:envelhecer': 48, 'o:fortes': 36, 'o:definidas': 22, 'o:musculosas': 14, 'a:tempo': 62, 'a:vontade': 51, 'a:joelho': 40, 'a:jeito': 28, 'a:sozinho': 19, 'v:pouco': 66, 'v:medio': 38, 'v:muito': 16 }, cruza: {
      'o:envelhecer': { 'a:joelho': 27, 'a:tempo': 18, 'a:vontade': 14, 'a:jeito': 12, 'a:sozinho': 9, 'v:pouco': 29, 'v:medio': 14, 'v:muito': 5 },
      'o:fortes': { 'a:tempo': 21, 'a:vontade': 17, 'a:joelho': 8, 'a:jeito': 7, 'a:sozinho': 4, 'v:pouco': 20, 'v:medio': 12, 'v:muito': 4 },
      'o:definidas': { 'a:tempo': 15, 'a:vontade': 13, 'a:joelho': 3, 'a:jeito': 5, 'a:sozinho': 4, 'v:pouco': 12, 'v:medio': 7, 'v:muito': 3 },
      'o:musculosas': { 'a:tempo': 8, 'a:vontade': 7, 'a:joelho': 2, 'a:jeito': 4, 'a:sozinho': 2, 'v:pouco': 5, 'v:medio': 5, 'v:muito': 4 },
      'a:tempo': { 'o:envelhecer': 18, 'o:fortes': 21, 'o:definidas': 15, 'o:musculosas': 8, 'v:pouco': 36, 'v:medio': 19, 'v:muito': 7 },
      'a:vontade': { 'o:envelhecer': 14, 'o:fortes': 17, 'o:definidas': 13, 'o:musculosas': 7, 'v:pouco': 34, 'v:medio': 13, 'v:muito': 4 },
      'a:joelho': { 'o:envelhecer': 27, 'o:fortes': 8, 'o:definidas': 3, 'o:musculosas': 2, 'v:pouco': 26, 'v:medio': 11, 'v:muito': 3 },
      'a:jeito': { 'o:envelhecer': 12, 'o:fortes': 7, 'o:definidas': 5, 'o:musculosas': 4, 'v:pouco': 18, 'v:medio': 8, 'v:muito': 2 },
      'a:sozinho': { 'o:envelhecer': 9, 'o:fortes': 4, 'o:definidas': 4, 'o:musculosas': 2, 'v:pouco': 11, 'v:medio': 6, 'v:muito': 2 } } }),
    painel_nomes: ({ p_grupo }) => (p_grupo === 'todos' ? pessoasPainel : pessoasPainel.slice(0, 6).map((x) => ({ ...x, parado: p_grupo.startsWith('parado') ? +p_grupo.split(':')[1] : 0, seguidos: p_grupo.startsWith('firme') ? +p_grupo.split(':')[1] : 0 }))),
    painel_app: () => ({ desde: d10(20), telas: [{ tela: 'camera', seg: 372 }, { tela: 'corrida', seg: 288 }, { tela: 'jornada', seg: 126 }, { tela: 'ranking', seg: 84 }, { tela: 'amigos', seg: 54 }, { tela: 'perfil', seg: 30 }, { tela: 'parceiros', seg: 18 }], camera: [{ movimento: 'agachamento', abriu: 210, negou: 4, terminou: 185 }, { movimento: 'flexao', abriu: 120, negou: 3, terminou: 73 }, { movimento: 'prancha', abriu: 90, negou: 2, terminou: 70 }], horas: [64, 18, 97, 3], erros: [{ tela: 'camera', texto: 'A câmera está ocupada por outro app', vezes: 3 }] }),
    notas_para_olhar: () => notasDemo,
    analises_pedidas: () => analisesDemo,
    decidir_analise: ({ p_relato }) => { analisesDemo = analisesDemo.filter((x) => x.id !== p_relato); return null; },
    decidir_notas: ({ p_empresa }) => { notasDemo = notasDemo.filter((x) => x.id !== p_empresa); return null; },
    painel_empresas: () => ({ total: 12, semana: 3, no_ar: 5, entregues: 27, funil: [12, 12 - conferirPainel.length, 7, 5, 4], conferir: conferirPainel, pedidos: pedidosDemo, sem_desafio: ['Mercado Bom Dia', 'Farmácia Central', 'Pet Amigo'], turmas: [{ nome: 'Academia Corpo', pessoas: 34 }, { nome: 'Açaí do Porto', pessoas: 21 }, { nome: 'Loja Passo Certo', pessoas: 9 }], atrasados: [{ empresa: 'Açaí do Porto', premio: '1 açaí de 300 ml', quantos: 2, dias: 8 }] }),
    conferir_empresa: ({ p_empresa }) => { conferirPainel.splice(conferirPainel.findIndex((x) => x.id === p_empresa), 1); return null; },
    painel_dinheiro: () => ({ preco: 150, meses: [5, 4, 3, 2, 1, 0].map((n) => ({ mes: mesPainel(n), entrou: [600, 450, 300, 150, 0, 0][n], saiu: n ? 35 : gastosPainel.reduce((t, g) => t + g.valor, 0) })), receber: [{ id: 'z1', empresa: 'Loja Passo Certo', titulo: 'Corrida da Primavera', quando: ha(2000) }, { id: 'z2', empresa: 'Academia Corpo', titulo: 'Aulão na praça', quando: ha(900) }], pagaram: [{ empresa: 'Açaí do Porto', titulo: 'Pedal do Açaí', ate: d10(-6) }], gastos: gastosPainel }),
    lancar_gasto: ({ p_nome, p_valor }) => { gastosPainel.unshift({ id: 'g' + Date.now(), dia: d10(0), nome: p_nome, valor: p_valor }); return null; },
    apagar_gasto: ({ p_gasto }) => { gastosPainel.splice(gastosPainel.findIndex((g) => g.id === p_gasto), 1); return null; },
    painel_cuidados: () => ({ denuncias: 0, suspeitos: [{ nome: 'Caio', parte: 'Corrida', metros: 12400, kmh: 38, dia: d10(1) }], menores: 6, saidas: { 'sem tempo': 2, 'erro no app': 1 }, origens: { convite: 14, instagram: 9, loja: 5, direto: 3 }, cidades: [{ nome: 'Juara, MT', n: 61 }, { nome: 'Sinop, MT', n: 12 }, { nome: 'não sei', n: 15 }], idades: { 'até 17': 6, '18 a 29': 31, '30 a 44': 34, '45 a 59': 13, '60 ou mais': 4 }, banco: 31e6, copia: copiaPainel }),
    fiz_copia: () => { copiaPainel = d10(0); return null; },
    contar_recado: () => quantosRecado,
    enviar_recado: (r) => { const n = r.p_grupo === 'uma' ? 1 : quantosRecado[r.p_grupo]; enviados.unshift({ id: 'n' + Date.now(), tipo: r.p_tipo, texto: r.p_texto, quando: ha(0), enviado: n, visto: 0, respondido: 0, opcoes: r.p_opcoes.map((nome) => ({ nome, votos: 0 })) }); return n; },
    painel_respostas: () => ({ conversas: Object.entries(papo).map(([id, l]) => { const u = l[l.length - 1]; return { id, nome: pessoasPainel.find((p) => p.id === id).nome, texto: u.texto, meu: u.do_dono, quando: u.quando, nova: naoLidas.has(id) }; }), enviados }),
    painel_conversa: ({ p_usuario }) => { naoLidas.delete(p_usuario); return { ...pessoasPainel.find((p) => p.id === p_usuario), linhas: papo[p_usuario] ?? [] }; },
    dono_responde: ({ p_usuario, p_texto }) => { (papo[p_usuario] ??= []).push({ id: Date.now(), do_dono: true, texto: p_texto, quando: ha(0), pergunta: null }); return null; },
    meu_recado: () => recadoDemo,
    recado_visto: () => null,
    responder_recado: (r) => { window.__respondeu = r; if (r.p_texto) meuPapo.push({ id: Date.now(), do_dono: false, texto: r.p_texto, quando: ha(0), pergunta: null }); recadoDemo = null; return null; },
    minha_conversa: () => meuPapo,
  });
  // Plano com 1 presente. ?plano=pago: já deu. ?plano=pago&trio=novo: ainda não deu. ?plano=gratis&presente=1: chegou um da Ana Paula.
  const daqui0 = (n) => new Date(Date.now() + n * 86400000).toLocaleDateString('sv-SE');
  const pedidoTrio = new URLSearchParams(busca);
  const pt = (vaga, id, nome, x = {}) => ({ vaga, id, nome, eu: false, dono: false, aberto: true, treinou: false, ...x });
  const euNoTrio = pt('v0', 'eu', 'Alex', { eu: true, dono: true, treinou: true });
  let trio = { acaba: daqui0(+(pedidoTrio.get('acaba') || 365)), renovacao: pedidoTrio.has('renovou'), pessoas: [euNoTrio, ...(pedidoTrio.get('plano') === 'gratis' || pedidoTrio.get('trio') === 'novo' || pedidoTrio.has('renovou') ? [] : [pt('v2', 'p2', 'Bruno')])] };
  let chegou = pedidoTrio.get('presente') ? { id: 'pr1', de: { id: 'p1', nome: 'Ana Paula' }, acaba: daqui0(200) } : null;
  const cabe = (n) => { if (trio.pessoas.length - 1 + n > 1) throw new Error('Você já deu o seu presente.'); };
  Object.assign(rpc, {
    meu_trio: () => ({ ...trio, pessoas: trio.pessoas.map((p) => ({ ...p })) }),
    amigos_para_presente: () => rpc.minha_corrente().amigos.filter((a) => !a.eu && !trio.pessoas.some((p) => p.id === a.id)).map((a) => ({ id: a.id, nome: a.nome, tem: a.id === 'p4' })),
    dar_presentes: ({ p_amigos }) => { cabe(p_amigos.length); trio.pessoas.push(...p_amigos.map((id) => pt('v' + id, id, rpc.minha_corrente().amigos.find((a) => a.id === id).nome, { aberto: false }))); return null; },
    presente_por_link: () => { cabe(1); const v = 'z' + Date.now().toString(36); trio.pessoas.push(pt(v, null, 'Pelo WhatsApp', { aberto: false })); return v; },
    desfazer_presente: ({ p_vaga }) => { trio.pessoas = trio.pessoas.filter((p) => p.vaga !== p_vaga); return null; },
    presente_para_mim: () => chegou,
    abrir_presente: () => { trio = { acaba: chegou.acaba, pessoas: [pt('v0', 'p1', 'Ana Paula', { dono: true, treinou: true }), { ...euNoTrio, vaga: 'v1', dono: false, treinou: false }] }; chegou = null; return null; },
  });

  // O pagamento, de mentira: nada sai daqui. ?pix=vence: o código vence em 8 segundos. ?venda=fechada: como está hoje no app de verdade.
  let cobrancaDemo = null;
  let pagouDemo = pedidoTrio.get('plano') === 'gratis' ? null : { centavos: 9700, forma: 'pix', pago_em: daqui0(0), recibo: null, teste: true, desiste_ate: daqui0(7), pediu: false, devolvido: false, acaba: daqui0(+(pedidoTrio.get('acaba') || 365)), renova_em: null, falhou: false };
  // ?cartao=1: pagou com cartão e renova sozinho. &falhou=1: o cartão não passou. &renovou=1: já é o segundo ano. ?acaba=9: Pix que acaba em 9 dias.
  if (pagouDemo && pedidoTrio.has('acaba')) Object.assign(pagouDemo, { pago_em: daqui0(+pedidoTrio.get('acaba') - 365), desiste_ate: daqui0(-300) });
  if (pagouDemo && pedidoTrio.has('cartao')) Object.assign(pagouDemo, { forma: 'credito', renova_em: daqui0(+(pedidoTrio.get('acaba') || 365)), falhou: pedidoTrio.has('falhou') });
  const verCobranca = () => cobrancaDemo && { ...cobrancaDemo, situacao: cobrancaDemo.situacao === 'esperando' && new Date(cobrancaDemo.vence) < new Date() ? 'venceu' : cobrancaDemo.situacao };
  Object.assign(rpc, {
    posso_pagar: () => (pedidoTrio.get('venda') === 'fechada' ? 'venda_fechada' : 'pode'),
    minha_cobranca: () => { const { codigo, figura, ...resto } = verCobranca() ?? {}; return cobrancaDemo && resto; },
    meu_pagamento: () => pagouDemo,
    pedir_devolucao: () => { pagouDemo = { ...pagouDemo, pediu: true }; return null; },
    painel_devolucoes: () => [{ numero: 'asaas_exemplo', nome: 'Lia', centavos: 9700, forma: 'pix', pediu: daqui0(0), teste: false }],
  });
  const servidorPagar = ({ acao, forma }) => {
    if (acao === 'criar') {
      if (verCobranca()?.situacao !== 'esperando' || cobrancaDemo.forma !== forma) cobrancaDemo = { id: 'c' + Date.now(), forma, centavos: 9700, situacao: 'esperando', vence: new Date(Date.now() + (pedidoTrio.get('pix') === 'vence' ? 8e3 : 36e5)).toISOString(), recibo: null, teste: true, acaba: null, codigo: 'DEMONSTRACAO-NAO-PAGUE-ESTE-CODIGO-NAO-EXISTE', figura: 'data:image/svg+xml,' + encodeURIComponent(qrDemo()), endereco: null };
      return cobrancaDemo;
    }
    if (acao === 'simular') {
      cobrancaDemo = { ...cobrancaDemo, situacao: 'paga', acaba: daqui0(364) };
      pagouDemo = { centavos: 9700, forma: cobrancaDemo.forma, pago_em: daqui0(0), recibo: null, teste: true, desiste_ate: daqui0(7), pediu: false, devolvido: false, acaba: daqui0(364), renova_em: cobrancaDemo.forma === 'credito' ? daqui0(365) : null, falhou: false };
    }
    if (acao === 'cancelar') { pagouDemo = { ...pagouDemo, renova_em: null, falhou: false }; return 'parou'; }
    return verCobranca()?.situacao;
  };

  // Desafios das Capivaras. ?disputas=zero: nunca entrou. =convite: só foi chamado. =muitos: sete ao mesmo tempo. O que a pessoa treinar depois de abrir entra na conta.
  const qualDisputa = new URLSearchParams(busca).get('disputas');
  const fezHoje = (mov) => {
    const s = JSON.parse(localStorage.getItem('juarafit:v1') || '{}');
    const doDia = (l) => (l || []).filter((x) => x.dia === daqui0(0));
    return mov === 'agachamento' ? doDia(s.marcas).filter((m) => (m.movimento ?? 'agachamento') === mov).reduce((t, m) => t + m.reps, 0) : doDia(s.treinos).filter((x) => x.parte === (mov === 'pedal' ? 'Pedal' : 'Corrida')).reduce((t, x) => t + (x.metros || 0), 0);
  };
  let jaTinha = null;
  setTimeout(() => rpc.minhas_disputas()); // o que já estava feito ao abrir não entra duas vezes
  // cada um: id, nome, movimento, começou, acaba, prêmio, foto, dono, [meu total, os outros]
  const dp = (id, nome, mov, de, ate, premio, foto, dono, meu, outros) => ({ id, nome, mov, comeca: daqui0(de), acaba: daqui0(ate), premio, foto: foto && `premios/${foto}.svg`, dono, pessoas: [{ id: 'eu', nome: 'Alex', eu: true, topou: meu === null ? null : true, total: meu ?? 0 }, ...Object.entries(outros).map(([i, total]) => ({ id: 'p' + i, nome: nomes[i - 1], eu: false, topou: total !== null, total: total ?? 0 }))] });
  const chamadoDemo = dp('d-pizza', 'Valendo pizza', 'pedal', 1, 7, 'Pizza', 'pizza', 'p2', null, { 2: 0, 3: 0 });
  let disputas = qualDisputa === 'zero' || ['vazio', 'visitante'].includes(cena) ? [] : qualDisputa === 'convite' || (!qualDisputa && new URLSearchParams(busca).get('plano') === 'gratis') ? [chamadoDemo] : [
    dp('d-camisa', 'Valendo camisa', 'agachamento', -6, 0, 'Camisa', 'camisa', 'p1', 248, { 1: 190, 3: 240 }),
    dp('d-acai', 'Valendo açaí', 'agachamento', -3, 3, 'Açaí', 'acai', 'p3', 198, { 1: 212, 3: 120 }),
    dp('d-km', 'Km de domingo', 'corrida', -4, 10, null, null, 'eu', 8200, { 2: 10100, 4: 9300 }),
    ...(qualDisputa === 'muitos' ? [dp('d-almoco', 'Almoço da firma', 'agachamento', -8, 6, 'Almoço', 'almoco', 'eu', 310, { 4: 288, 5: 95 }), dp('d-p2', 'Pedal da serra', 'pedal', -8, 21, null, null, 'p2', 31000, { 2: 54300 }), dp('d-pre', 'Valendo um boné', 'corrida', -2, 12, 'Um boné', 'presente', 'p4', 0, { 4: 0 }), dp('d-am', 'Pela honra', 'agachamento', 1, 15, null, null, 'eu', 0, { 1: 0, 2: null })] : []),
    dp('d-fim', 'Valendo almoço', 'agachamento', -12, -5, 'Almoço', 'almoco', 'p3', 290, { 1: 271, 3: 150 }),
    chamadoDemo,
  ];
  if (qualDisputa === 'acabou') disputas.find((d) => d.id === 'd-fim').acaba = daqui0(-1);
  Object.assign(rpc, {
    minhas_disputas: () => {
      jaTinha ??= { agachamento: fezHoje('agachamento'), corrida: fezHoje('corrida'), pedal: fezHoje('pedal') };
      const mais = (d) => (daqui0(0) < d.comeca || daqui0(0) > d.acaba ? 0 : Math.max(0, Math.min(fezHoje(d.mov), d.mov === 'agachamento' ? 100 : Infinity) - jaTinha[d.mov]));
      return disputas.map((d) => ({ ...d, pessoas: d.pessoas.map((p) => (p.eu ? { ...p, total: p.total + mais(d) } : p)) }));
    },
    responder_disputa: ({ p_id, p_topa }) => { if (p_topa) disputas.find((d) => d.id === p_id).pessoas.find((p) => p.eu).topou = true; else disputas = disputas.filter((d) => d.id !== p_id); return null; },
    sair_disputa: ({ p_id }) => { disputas = disputas.filter((d) => d.id !== p_id); return null; },
    criar_disputa: ({ p }) => {
      const id = 'd' + Date.now();
      const todos = rpc.minha_corrente().amigos;
      disputas.push({ id, nome: p.nome, mov: p.mov, comeca: p.comeca, acaba: p.acaba, premio: p.premio, foto: p.foto === 'enviada' ? `premio/${id}.jpg` : p.foto, dono: 'eu', pessoas: [{ id: 'eu', nome: 'Alex', eu: true, topou: true, total: 0 }, ...p.amigos.map((a, i) => ({ id: a, nome: todos.find((x) => x.id === a).nome, eu: false, topou: i ? null : true, total: 0 }))] });
      return id;
    },
  });
  if (busca.includes('painel=vazio')) Object.assign(rpc, {
    painel_hoje: () => ({ desde: null, abertos: 0, treinando: {}, cadastros: 0, ultimo: null, visitas: [0, 0], treinaram: [0, 0], contas: 1, contas_semana: 1, agir: { nunca: 0, parou: 0, respostas: 0, empresas: 0, desafios: 0, pagar: 0, eventos: 0, denuncias: 0 } }),
    painel_pessoas: () => ({ grupos: {}, desde: null, funil: [0, 0, 0, 0, 0], volta: null }),
    painel_querem: () => ({ total: 0, marcas: {}, cruza: {} }),
    painel_app: () => ({ desde: null, telas: [], camera: [], horas: [0, 0, 0, 0], erros: [] }),
    notas_para_olhar: () => [],
    analises_pedidas: () => [],
    painel_empresas: () => ({ total: 0, semana: 0, no_ar: 0, entregues: 0, funil: [0, 0, 0, 0, 0], conferir: [], sem_desafio: [], turmas: [], atrasados: [] }),
    painel_dinheiro: () => ({ preco: 150, meses: [5, 4, 3, 2, 1, 0].map((n) => ({ mes: mesPainel(n), entrou: 0, saiu: 0 })), receber: [], pagaram: [], gastos: [] }),
    painel_cuidados: () => ({ denuncias: 0, suspeitos: [], menores: 0, saidas: {}, origens: {}, cidades: [], idades: {}, banco: 12e6, copia: null }),
    painel_respostas: () => ({ conversas: [], enviados: [] }),
  });

  // ?cena=vazio: conta nova, sem nenhum dado. ?cena=visitante: sem conta
  if (cena === 'vazio' || cena === 'visitante') {
    treinos.length = marcas.length = lojas.length = 0;
    perfil.conquistas = [];
    const parte = busca.includes('empresas') ? empresas : [];
    empresas.forEach((e) => (e.minha = false));
    Object.assign(rpc, { ranking: () => [], ranking_geral: () => [], minhas_turmas: () => [], ranking_turmas: () => [], turmas_empresas: () => parte, minha_corrente: () => ({ codigo: 'ALEX24', amigos: [{ id: 'eu', nome: 'Alex', eu: true, treinou: false }], pedidos: [] }) });
    localStorage.setItem('juarafit:v1', JSON.stringify({ treinos, marcas, cor: antes.cor, escuro: antes.escuro ?? null, treina: antes.treina, azul: antes.azul, semOracao: antes.semOracao, nivel: 'Iniciante', sexo: 'masculino' }));
    if (cena === 'visitante') localStorage.removeItem('juarafit:conta');
  }

  // rostos desenhados no lugar das fotos; o que a pessoa enviar fica só na memória
  const rosto = (i) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${['#f5c9dc', '#dfe3e9', '#cfe8d8', '#f3dccb'][i % 4]}"/><path d="M14 100c4-24 20-30 36-30s32 6 36 30z" fill="${['#d81d71', '#0b0f17', '#5f6772'][i % 3]}"/><circle cx="50" cy="44" r="23" fill="${['#c98e66', '#e2ab86', '#8d5a3b'][i % 3]}"/><path d="M26 42c-2-20 12-28 25-28s27 9 23 30c-4-10-8-13-12-18-9 8-24 11-36 16z" fill="${['#2b1d16', '#3b2416', '#140d09', '#6b3f1d'][i % 4]}"/><circle cx="41" cy="46" r="2.6" fill="#1b110c"/><circle cx="59" cy="46" r="2.6" fill="#1b110c"/><path d="M42 56q8 6 16 0" stroke="#5a2e20" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`);
  const fotos = busca.includes('semfoto') ? {} : { 'perfil/eu.jpg': rosto(0), ...Object.fromEntries([['e1', 'logo'], ['minha', 'logo'], ['e1-loja', 'capa'], ['minha-loja', 'capa']].filter(([n]) => ver !== 'nova' || !n.startsWith('minha')).map(([n, x]) => [`empresa/${n}.jpg`, new URL(`premios/ex-${x}.svg`, document.baseURI).href])) };
  for (let i = 0; i < 20; i++) if (i % 5 !== 4) fotos[`perfil/p${i}.jpg`] = rosto(i + 1); // alguns sem foto, para ver a inicial

  // logos inventados; a Moda fica sem, para ver as letras
  const logoLoja = (d) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 76 76"><rect x="-6" y="-6" width="76" height="76" fill="#fff"/>${d}</svg>`);
  Object.assign(fotos, {
    'empresa/e1.jpg': logoLoja('<path d="M12 30h40c0 14-9 22-20 22s-20-8-20-22z" fill="#6b2a86"/><circle cx="24" cy="24" r="7" fill="#8e44ad"/><circle cx="34" cy="20" r="7" fill="#6b2a86"/><circle cx="43" cy="25" r="6" fill="#8e44ad"/><path d="M34 13c2-6 8-7 11-6-1 5-6 8-11 6z" fill="#2f9e57"/>'),
    'empresa/e2.jpg': logoLoja('<path d="M32 54C14 46 12 26 18 12c18 0 32 10 30 28-1 8-8 13-16 14z" fill="#1f8a4c"/><path d="M22 18c8 9 12 20 11 34" stroke="#fff" stroke-width="3" fill="none"/>'),
    'empresa/e3.jpg': logoLoja('<circle cx="32" cy="32" r="21" fill="none" stroke="#d35400" stroke-width="6"/><circle cx="32" cy="32" r="5" fill="#0b0f17"/><path d="M32 11v42M11 32h42M17 17l30 30M47 17 17 47" stroke="#0b0f17" stroke-width="2"/>'),
    'empresa/e5.jpg': logoLoja('<path d="M20 22h24l-4 32H24z" fill="#0e7c86"/><path d="M17 13h30v9H17z" fill="#0b0f17"/><path d="M34 27l-8 12h6l-2 9 8-12h-6z" fill="#fff"/>'),
  });
  // foto desenhada, no lugar da foto de verdade da loja
  fotos['empresa/e1-loja.jpg'] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="f" x2="0" y2="1"><stop stop-color="#7a5236"/><stop offset="1" stop-color="#c79a6b"/></linearGradient></defs><rect width="400" height="200" fill="url(#f)"/><g fill="#5b3a24"><rect y="26" width="400" height="6"/><rect y="78" width="400" height="6"/></g><g fill="#e9d9c4"><rect x="20" y="4" width="16" height="22" rx="3"/><rect x="44" y="8" width="16" height="18" rx="3"/><rect x="330" y="2" width="18" height="24" rx="3"/><rect x="30" y="54" width="20" height="24" rx="3"/><rect x="352" y="56" width="20" height="22" rx="3"/></g><circle cx="105" cy="46" r="15" fill="#ffe3a1"/><circle cx="292" cy="46" r="15" fill="#ffe3a1"/><rect y="150" width="400" height="50" fill="#eadcc8"/><ellipse cx="200" cy="184" rx="92" ry="9" fill="#0003"/><path d="M108 104h184c0 48-36 80-92 80s-92-32-92-80z" fill="#fff"/><ellipse cx="200" cy="104" rx="92" ry="21" fill="#f1eef6"/><ellipse cx="200" cy="102" rx="82" ry="17" fill="#43195a"/><path d="M126 100c20-34 128-34 148 0z" fill="#5a2478"/><g fill="#ffe08a" stroke="#e8b84a" stroke-width="2"><circle cx="160" cy="90" r="11"/><circle cx="180" cy="80" r="11"/><circle cx="202" cy="77" r="11"/></g><g fill="#d6293e"><path d="M222 78c12-8 22 0 18 12l-12 10c-10-4-12-14-6-22z"/><path d="M244 84c12-6 20 4 15 13l-13 7c-8-5-8-14-2-20z"/></g><g fill="#c98a3c"><circle cx="150" cy="104" r="4"/><circle cx="163" cy="107" r="4"/><circle cx="178" cy="100" r="4"/><circle cx="194" cy="105" r="4"/><circle cx="211" cy="102" r="4"/><circle cx="228" cy="107" r="4"/></g></svg>`);
  if (minhaTurma?.nome === 'Açaí Exemplo') { fotos['empresa/minha.jpg'] = fotos['empresa/e1.jpg']; fotos['empresa/minha-loja.jpg'] = fotos['empresa/e1-loja.jpg']; }
  Object.assign(fotos, sim.fotos);
  if (sim.fotos['empresa/minha.jpg'] && lado === 'empresa') fotos['empresa/e1.jpg'] = sim.fotos['empresa/minha.jpg'];
  const minhasFotos = () => Object.keys(fotos).filter((c) => c === 'perfil/eu.jpg' || (minhaTurma && c.startsWith(`empresa/${minhaTurma.id}`)));
  const real = window.fetch.bind(window);
  const jeitoDono = new URLSearchParams(busca).get('dono');
  const portaDemo = jeitoDono === 'novo' ? { codigo: false, aberta: false, reserva: 0 } : { codigo: true, aberta: jeitoDono !== 'codigo', reserva: 8 };
  // só um desenho: nenhum aplicativo lê esta figura
  const qrDemo = () => { let q = ''; for (let i = 0; i < 625; i++) { const x = i % 25, y = (i / 25) | 0; const canto = (a, b) => x >= a && x < a + 7 && y >= b && y < b + 7; if (!canto(0, 0) && !canto(18, 0) && !canto(0, 18) && (i * 7919 + y * 31) % 5 < 2) q += `<rect x="${x}" y="${y}" width="1" height="1"/>`; } for (const [a, b] of [[0, 0], [18, 0], [0, 18]]) q += `<path d="M${a} ${b}h7v7h-7zM${a + 1} ${b + 1}v5h5v-5z" fill-rule="evenodd"/><rect x="${a + 2}" y="${b + 2}" width="3" height="3"/>`; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25">${q}</svg>`; };
  // ---- a foto pós-treino (?postreino=1): gente desenhada, tudo na memória. &foto=menor, &foto=desligada, &foto=vazia e &foto=muitas mudam o cenário
  const pos = (() => {
    const jeito = new URLSearchParams(location.search).get('foto');
    const G = [['Leo', '#e2b48e', '#5b3a22', '#0b0f17', '#d8e3ef', 0], ['Ana', '#8a5a3c', '#1b1210', '#d81d71', '#dcd6ee', 1], ['Caio', '#6f4630', '#15100e', '#d99800', '#d9e6d6', 0], ['Duda', '#eec3a2', '#8a4b2a', '#5a3fae', '#f0dfcf', 1], ['Rui', '#b97f57', '#2b2422', '#1f8a5b', '#d5dfee', 0], ['Bia', '#c98d62', '#2a1c17', '#e0527f', '#cfe0dc', 1]];
    const gente = ([, p, c, r, f, l], x) => new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 480" width="1080" height="1920"><rect width="270" height="480" fill="${f}"/><g opacity=".3" fill="#475569"><rect y="112" width="270" height="8"/><circle cx="18" cy="116" r="30"/><circle cx="252" cy="116" r="30"/></g>${l ? `<path d="M77 190q-14-92 58-92t58 92q4 80-10 124H87q-14-44-10-124z" fill="${c}"/>` : ''}<path d="M111 254h48v56h-48z" fill="${p}"/><path d="M30 480q-2-150 81-184q24 18 48 0q83 34 81 184z" fill="${r}"/><ellipse cx="135" cy="198" rx="50" ry="62" fill="${p}"/><path d="M83 190q-2-66 52-66t52 66q-10-38-38-42q-36 14-66 42z" fill="${c}"/><circle cx="116" cy="198" r="5"/><circle cx="154" cy="198" r="5"/><path d="M115 224q20 22 40 0q-20 7-40 0z" fill="#fff"/><defs><linearGradient id="s" x2="0" y2="1"><stop offset=".55" stop-opacity="0"/><stop offset="1" stop-opacity=".85"/></linearGradient></defs><rect width="270" height="480" fill="url(#s)"/><g font-family="Inter,Arial" font-weight="900" font-style="italic" fill="#fff">${x ? `<text x="18" y="376" font-size="29">Dia ${x.n} valendo!</text><text x="18" y="398" font-size="18" fill="#ffc83d">${x.feitos} agachamentos</text><text x="18" y="416" font-size="12">${x.total} no total</text><text x="18" y="444" font-size="16">agachamais.com.br</text>` : ""}</g></svg>`], { type: 'image/svg+xml' });
    const H = 3600000, agora = Date.now(), arquivos = {}, erroDe = (m) => new Response(JSON.stringify({ message: m }), { status: 400 });
    const nova = (id, nome, atras, n, feitos, total, eu = false, desafios = 0) => ({ id, nome, eu, desafios, criada: new Date(agora - atras * H).toISOString(), vence: new Date(agora - atras * H + 24 * H).toISOString(), n, feitos, total });
    const feed = jeito === 'vazia' ? [] : Array.from({ length: jeito === 'muitas' ? 40 : 5 }, (_, i) => nova(`p${i}`, G[i % 5][0], [0.35, 1, 3, 7, 9][i] ?? 9 + i * 0.3, 3 + i * 7, 40 + (i % 3) * 10, 160 + i * 310, false, i * 2));
    if (jeito === 'minha') feed.push({ ...nova('p-minha', 'Alex', 0.2, 42, 40, 1260, true, 9), arrasou: 2, viram: 12 });
    if (jeito === 'vencendo') feed.push(nova('pv', 'Rui', 23.995, 9, 40, 360));
    feed.forEach((x, i) => { arquivos[`${x.id}.jpg`] = arquivos[`${x.id}-p.jpg`] = gente(G[i % 5]); });
    const guardadas = [14, 21, 28].map((n, i) => { const x = { id: `g${i}`, dia: dia(n) }; arquivos[`${x.id}.jpg`] = arquivos[`${x.id}-p.jpg`] = gente(G[5], { n: 12 - i * 4, feitos: 40, total: 480 - i * 160 }); return x; });
    const conta = { tirou: 24, publicadas: 11, viu: 310, abriu: 58, baixados: 0 };
    const caixa = { ligado: jeito !== 'desligada', cidades: ['Juara, MT'] };
    let vez = 0; const espera = {};
    let denuncias = [{ id: 'p4', nome: 'Rui', total: 1, motivos: 'Aparece alguém que não deixou', vence: feed[4]?.vence }].filter((x) => x.vence);
    window.POS = { conta, arquivos, feed };
    const noAr = () => feed.filter((x) => Date.parse(x.vence) > Date.now() && !x.escondida).sort((a, b) => b.criada.localeCompare(a.criada));
    return {
      storage: async (caminho, op) => {
        if (op.method === 'DELETE') { delete arquivos[caminho]; return new Response('{}'); }
        if (op.method === 'POST') { arquivos[caminho] = op.body; return new Response('{}'); }
        await new Promise((ok) => setTimeout(ok, 250));
        conta.baixados++;
        const b = arquivos[caminho];
        if (!b) return new Response('{}', { status: 404 });
        // a arte não abre desenho: entrega como foto, igual ao app de verdade
        if (b.type !== 'image/svg+xml') return new Response(b);
        return (async () => { const i = new Image(), u = URL.createObjectURL(b); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.getContext('2d').drawImage(i, 0, 0, 1080, 1920); URL.revokeObjectURL(u); return new Response(await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.9))); })();
      },
      rpc: {
        pos_situacao: () => ({ ligado: caixa.ligado, liberada: caixa.cidades.includes('Juara, MT'), cidade: 'Juara', adulto: jeito !== 'menor' }),
        pos_feed: ({ p_antes }) => ({ fotos: noAr().filter((x) => !p_antes || x.criada < p_antes).slice(0, 12), ativas: noAr().map((x) => x.id) }),
        pos_guardadas: () => guardadas,
        pos_viu: () => null,
        pos_quem_viu: () => ({ viram: 12, nomes: [['Bia', true], ['Lu', true], ['Rafa', false], ['Carla', false]].map(([nome, arrasou]) => ({ nome, arrasou })) }),
        pos_contar: ({ p_o, p_n }) => { conta[p_o] = (conta[p_o] ?? 0) + p_n; return null; },
        pos_comecar: ({ p_onde, p_n, p_feitos, p_total, p_desafios }) => { const id = `minha${++vez}`; espera[id] = { p_onde, p_n, p_feitos, p_total, p_desafios }; return id; },
        pos_pronta: ({ p_id }) => { const x = espera[p_id]; if (x.p_onde === 'perfil') guardadas.push({ id: p_id, dia: dia(0) }); else { for (let i = feed.length - 1; i >= 0; i--) if (feed[i].eu) feed.splice(i, 1); feed.push({ ...nova(p_id, 'Alex', 0, x.p_n, x.p_feitos, x.p_total, true, x.p_desafios), criada: new Date().toISOString() }); conta.publicadas++; } return null; },
        pos_arrasar: ({ p_id }) => { const x = feed.find((f) => f.id === p_id); if (x && !x.eu) { x.mandei = true; conta.arrasou = (conta.arrasou ?? 0) + 1; } return null; },
        pos_apagar: ({ p_id }) => { for (const l of [feed, guardadas]) { const i = l.findIndex((x) => x.id === p_id); if (i >= 0) l.splice(i, 1); } return null; },
        pos_denunciar: ({ p_id, p_motivo }) => { const x = feed.find((f) => f.id === p_id); x.escondida = true; denuncias.push({ id: p_id, nome: x.nome, total: 1, motivos: p_motivo, vence: x.vence }); return null; },
        pos_painel: () => ({ ...caixa, dias: [{ dia: dia(0), tiradas: conta.tirou, publicadas: conta.publicadas, pequenas: conta.viu, grandes: conta.abriu }, { dia: dia(1), tiradas: 19, publicadas: 8, pequenas: 204, grandes: 37 }], denuncias, sobraram: 0 }),
        pos_ligar: ({ p_liga }) => { caixa.ligado = p_liga; return null; },
        pos_cidades: ({ p_cidades }) => { caixa.cidades = p_cidades; return null; },
        pos_decidir: ({ p_id, p_remover }) => { denuncias = denuncias.filter((x) => x.id !== p_id); const i = feed.findIndex((x) => x.id === p_id); if (i >= 0) p_remover ? feed.splice(i, 1) : (feed[i].escondida = false); return null; },
      },
    };
  })();
  Object.assign(rpc, pos.rpc);
  window.fetch = async (url, op = {}) => {
    const u = new URL(String(url.url || url), location.href);
    if (!u.hostname.endsWith('supabase.co')) return real(url, op);
    if (/\/storage\/v1\/object\/(authenticated\/)?pos-treino\//.test(u.pathname)) return pos.storage(u.pathname.split('/pos-treino/')[1], op);
    if (u.pathname.startsWith('/storage/v1/object/sign/fotos/')) {
      const pedida = u.pathname.split('/sign/fotos/')[1];
      const foto = fotos[pedida] ?? (pedida === 'empresa/pe1-pd1.jpg' ? new URL('premios/ex-lanche.svg', document.baseURI).href : undefined);
      return new Response(JSON.stringify(foto ? { signedURL: foto } : {}), { status: foto ? 200 : 400 });
    }
    if (u.pathname.startsWith('/storage/v1/object/fotos/')) {
      const caminho = u.pathname.split('/object/fotos/')[1];
      const demora = new URLSearchParams(busca).get('fotolenta'); // ?fotolenta=8: a foto leva 8 segundos; ?fotolenta=erro: não vai
      if (demora) await new Promise((ok) => setTimeout(ok, (+demora || 2) * 1000));
      if (demora === 'erro') return new Response('{}', { status: 500 });
      if (op.method === 'DELETE') delete fotos[caminho];
      else fotos[caminho] = await new Promise((ok) => { const l = new FileReader(); l.onload = () => ok(l.result); l.readAsDataURL(op.body); });
      if (lado && fotos[caminho] && /^(empresa|evento)\//.test(caminho)) { sim.fotos[caminho] = fotos[caminho]; guardar(); }
      return new Response('{}', { status: 200 });
    }
    const corpo = op.body ? JSON.parse(op.body) : {};
    let dados = null;
    // o código do Google Authenticator, de mentira
    // conta de verdade não se cria aqui
    if (/^\/auth\/v1\/(signup|token|verify|resend|recover)$/.test(u.pathname)) return new Response('{"error_code":"simulacao"}', { status: 400 });
    if (u.pathname === '/auth/v1/user') return new Response(JSON.stringify({ factors: portaDemo.codigo ? [{ id: 'f1', status: 'verified' }] : [] }), { status: 200 });
    if (u.pathname === '/auth/v1/factors') return new Response(JSON.stringify({ id: 'f1', totp: { qr_code: qrDemo(), uri: 'otpauth://totp/exemplo?secret=EXEMPLOEXEMPLOEXEMPLOEXEMPLO2345', secret: 'EXEMPLOEXEMPLOEXEMPLOEXEMPLO2345' } }), { status: 200 });
    if (u.pathname.endsWith('/challenge')) return new Response('{"id":"d1"}', { status: 200 });
    if (u.pathname.endsWith('/verify')) {
      if (corpo.code === '123456') return new Response('{"error_code":"mfa_verification_failed"}', { status: 422 });
      portaDemo.codigo = portaDemo.aberta = true;
      const c = JSON.parse(localStorage.getItem('juarafit:conta'));
      return new Response(JSON.stringify({ user: { id: c.id, email: c.email }, access_token: c.token, refresh_token: c.renovar, expires_in: 360000 }), { status: 200 });
    }
    // ?semnumeros: a nuvem ainda não sabe somar Juara
    if (u.pathname.endsWith('/juara_em_numeros') && busca.includes('semnumeros')) return new Response('{"message":"x"}', { status: 404 });
    if (u.pathname === '/functions/v1/pagar') return new Response(JSON.stringify(servidorPagar(corpo)), { status: 200 });
    if (u.pathname.startsWith('/rest/v1/rpc/')) dados = rpc[u.pathname.split('/').pop()]?.(corpo) ?? null;
    else if (u.pathname === '/rest/v1/perfis') { if (op.method === 'PATCH') Object.assign(perfil, corpo); else dados = [perfil]; }
    else if (u.pathname === '/rest/v1/treinos') dados = op.method === 'POST' ? null : treinos;
    else if (u.pathname === '/rest/v1/marcas') dados = op.method === 'POST' ? null : marcas;
    if (dados instanceof Response) return dados;
    return new Response(dados === null ? '' : JSON.stringify(dados), { status: 200 });
  };
})();
