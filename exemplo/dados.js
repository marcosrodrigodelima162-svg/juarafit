// DEMONSTRAÇÃO: pessoas, lojas e turmas inventadas. Nenhuma chamada sai para o banco de verdade.
(() => {
  // no link (/exemplo/): cenário cheio, faixa avisando que é simulação e nada gravado junto do app de verdade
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
    addEventListener('DOMContentLoaded', () => { const f = document.createElement('div'); f.id = 'faixa'; f.textContent = 'Simulação: gente e empresas de exemplo';
      const linha = document.createElement('div');
      const botao = (texto, para, marcado, antes) => { const b = document.createElement('button'); b.textContent = texto; b.setAttribute('aria-pressed', marcado); b.onclick = () => { antes?.(); location.href = location.pathname + '?ver=' + para; }; linha.append(b); };
      botao('Quem treina', 'cliente', !ver || ver === 'cliente');
      botao('Empresa', 'empresa', ver === 'empresa');
      botao(ver === 'nova' ? 'Recomeçar' : 'Empresa nova', 'nova', ver === 'nova', () => ver === 'nova' && sessionStorage.removeItem('sim:nova'));
      f.append(linha);
      if (ver === 'empresa' || ver === 'nova') { const p = document.createElement('p'); p.textContent = 'Código para testar a entrega: K7M2Q9'; f.append(p); }
      document.body.prepend(f); });
  }
  const dia = (atras) => { const d = new Date(); d.setDate(d.getDate() - atras); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const treinos = [0, 1, 3, 7, 8, 10, 14, 16, 17, 21, 22].map((n, i) => ({ dia: dia(n), lugar: ['geraldao', 'praca', 'casa'][i % 3], parte: 'Pernas', seg: 900 }));
  treinos.push({ dia: dia(2), lugar: 'corrida', parte: 'Corrida', seg: 1500, metros: 3400 }, { dia: dia(9), lugar: 'corrida', parte: 'Corrida', seg: 2100, metros: 4800 });
  const marcas = [['flexao', 18], ['agachamento', 42], ['barra', 4]].map(([movimento, reps]) => ({ dia: dia(1), movimento, reps, nota: 8, seg: movimento === 'barra' ? 25 : null }));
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
  // ?cena=parada: falhou ontem (capivara sonolenta)
  if (cena === 'parada') for (let i = marcas.length - 1; i >= 0; i--) if (marcas[i].dia === dia(1)) marcas.splice(i, 1);
  // ?cena=medalhas: estante bem cheia, a 20 agachamentos da medalha de 1.000
  if (cena === 'medalhas') {
    for (let falta = 980 - marcas.filter((m) => m.movimento === 'agachamento').reduce((t, m) => t + m.reps, 0), n = 10; falta > 0; falta -= 70, n++) marcas.push({ dia: dia(n), movimento: 'agachamento', reps: Math.min(70, falta), nota: 9, seg: null });
    marcas.push({ dia: dia(6), movimento: 'flexao', reps: 90, nota: 9, seg: null }, { dia: dia(6), movimento: 'prancha', reps: 0, nota: 0, seg: 125 });
    treinos.push({ dia: dia(6), lugar: 'corrida', parte: 'Corrida', seg: 4000, metros: 10200 });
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
  localStorage.setItem('juarafit:v1', JSON.stringify({ treinos, marcas, escuro: antes.escuro ?? null, nivel: 'Iniciante', sexo: fem ? 'feminino' : 'masculino' }));

  const nomes = ['Ana Paula', 'Bruno', 'Carla', 'Diego', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Isabela', 'João Vitor', 'Karina', 'Lucas', 'Mariana', 'Natan', 'Olívia', 'Pedro Henrique'];
  const gente = (quantos, comeco) => Array.from({ length: quantos }, (_, i) => {
    const eu = i === 2;
    return { id: eu ? 'eu' : 'p' + i, nome: eu ? 'Alex' : nomes[(i + comeco) % nomes.length], eu, competir: i % 4 !== 3, topou: i % 3 !== 1, vai: i % 2 === 0, hoje: i % 3 === 0 || eu, semana: eu ? 3 : (i * 7 + 1) % 5, semanas: eu ? 4 : (i * 5) % 7, no_combinado: eu ? 6 : (i * 3) % 9, forcas: (i * 2) % 4, mandei: i === 0 };
  });
  const turmas = {
    t1: { nome: 'Galera do Geraldão', tipo: 'treino', dias_semana: 3, codigo: 'GERA24', treinao: 'Sábado, 7h, no Lago do Geraldão', combinado: 'paga o açaí para a turma', combinado_quem: 'ultimo', combinado_de: dia(10), combinado_ate: dia(-20), criador: true, eu: { competir: true, topou: true, vai: true }, pessoas: gente(12, 0), pedidos: [{ id: 'n1', nome: 'Rafaela' }, { id: 'n2', nome: 'Samuel' }] },
    t2: { nome: 'Corre Juara', tipo: 'corrida', dias_semana: 2, codigo: 'CORRE7', treinao: 'Domingo, 6h, saindo da praça', combinado: null, combinado_quem: null, combinado_de: null, combinado_ate: null, criador: false, eu: { competir: true, topou: false, vai: false }, pessoas: gente(7, 5), pedidos: [] },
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
  const desafio = (id, tipo, meta, premio, restam, aprovado = true) => ({ id, tipo, meta, premio, restam, aprovado, validade: '2027-01-31' });
  let minhaTurma = busca.includes('empresa=nova') || ver === 'nova' ? null : {
    id: 'minha', nome: 'Açaí Exemplo', ramo: 'Açaí e sorvetes', cor: '#c0392b', pessoas: 212, cumpriram: 37, entregues: 29,
    desafios: [desafio('a', 'seguidos', 10, '1 açaí de 300 ml', 21), desafio('b', 'km', 30, '30% de desconto', 40), desafio('c', 'seguidos', 30, 'kit da loja', 10, false)],
    hoje: [{ nome: 'Bruno', premio: 'açaí de 300 ml', hora: '14h10' }, { nome: 'Carla', premio: '30% de desconto', hora: '9h35' }],
  };
  // ?planoempresa=gratis: uma turma menor, com 1 desafio. ?planoempresa=pago: com um evento no ar
  const planoEmpresa = new URLSearchParams(busca).get('planoempresa') ?? (exemplo ? 'pago' : null);
  if (planoEmpresa === 'gratis' && minhaTurma) Object.assign(minhaTurma, { pessoas: 48, cumpriram: 6, entregues: 4, desafios: minhaTurma.desafios.slice(0, 1), hoje: [] });
  const dz = (titulo, premio, meta, feito, unidade = 'dias') => ({ id: titulo, titulo, premio, unidade, meta, feito });
  const empresas = [
    ['e1', 'Açaí Exemplo', '#c0392b', 212, true, [dz('Treine 10 dias seguidos', '1 açaí de 300 ml', 10, 6), dz('Corra 30 km no mês', '30% de desconto', 30, 12, 'km'), dz('Treine 30 dias seguidos', 'kit da loja', 30, 6)]],
    ['e2', 'Farmácia Exemplo', '#1e8449', 96, true, [dz('Corra 20 km no mês', '1 garrafa', 20, 14, 'km'), { ...dz('Treine 5 dias seguidos', '10% de desconto', 5, 6), codigo: 'P3X8LM' }]],
    ['e3', 'Bike Exemplo', '#d35400', 128, false, [dz('Corra 50 km no mês', 'revisão da bicicleta', 50, 0, 'km'), dz('Treine 15 dias no mês', '10% de desconto', 15, 0)]],
    ['e4', 'Moda Exemplo', '#6c3483', 64, false, [dz('Treine 20 dias no mês', 'uma camiseta', 20, 0)]],
    ['e5', 'Suplementos Exemplo', '#0e7c86', 51, false, [dz('Treine 12 dias no mês', 'uma coqueteleira', 12, 0)]],
  ].map(([id, nome, cor, pessoas, minha, desafios]) => ({ id, nome, cor, pessoas, minha, desafios }));
  // ?plano=gratis: 5 amigos e 1 turma, para ver os limites. ?plano=pago: sem os limites
  const plano = new URLSearchParams(busca).get('plano');
  if (plano) empresas[1].minha = false;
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
  // cartaz pronto, como o que uma empresa mandaria, já com logo e texto
  const cartaz = (quando) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 300 300"><rect width="300" height="300" fill="#f7b500"/><path d="M0 210L300 120V300H0z" fill="#176b3a"/><path d="M0 232L300 142" stroke="#fff" stroke-width="5" stroke-dasharray="22 14"/><g transform="translate(168 150)" fill="none" stroke="#111" stroke-width="7"><circle cx="0" cy="40" r="29"/><circle cx="86" cy="22" r="29"/><path d="M0 40L26 0 66-6 86 22M26 0L42 34 66-6M42 34L0 40M18-10H32M66-6L62-22H78"/></g><g font-family="Arial Black,Arial" font-weight="900"><text x="18" y="84" font-size="40" fill="#111">PEDAL DA</text><text x="18" y="126" font-size="46" fill="#176b3a">FAMÍLIA</text></g><rect x="18" y="16" width="112" height="26" rx="13" fill="#111"/><g font-family="Arial" font-weight="700" fill="#fff"><text x="74" y="34" text-anchor="middle" font-size="13">BIKE EXEMPLO</text><text x="18" y="256" font-size="17">${quando}</text><text x="18" y="279" font-size="14" font-weight="400">Apoio: Mercado Exemplo e Rádio Exemplo</text></g></svg>`);
  const domingo = daqui(12, 0);
  const eventos = busca.includes('semeventos') ? [] : [
    { id: 'v1', titulo: 'Corrida da Lua', empresa: 'Loja Exemplo', cor: '#0c1f5e', lua: true, dia: daqui(18, 6), hora: '19h30', local: 'Geraldão', distancia: '5 km', preco: 30, sobre: 'Corrida leve pela cidade, com água no caminho e medalha na chegada.', brinde: 'A medalha da Lua, na sua estante', destaque: true, pessoas: 142, amigos: [amigo(0), amigo(1), amigo(2)], vou: false },
    { id: 'v2', titulo: 'Pedal da Família', empresa: 'Bike Exemplo', cor: '#1f7a45', imagem: cartaz(`${+domingo.slice(8)}/${domingo.slice(5, 7)}, 7h`), cartaz: true, dia: domingo, hora: '7h', local: 'Praça central', distancia: '12 km', preco: 0, sobre: 'Passeio devagar, para criança e adulto. Leve capacete e água.', destaque: false, pessoas: 58, amigos: [amigo(4)], vou: false },
    { id: 'v3', titulo: 'Aulão na praça', empresa: 'Academia Exemplo', cor: '#4a2060', imagem: 'fotos/praca.jpg', dia: daqui(25, 6), hora: '17h', local: 'Praça central', preco: 0, sobre: 'Uma hora de treino com professor, para quem está começando.', destaque: false, pessoas: 34, amigos: [], vou: false },
    { id: 'v4', titulo: 'Torneio de flexão', empresa: 'Suplementos Exemplo', cor: '#b83a0b', dia: daqui(38, 6), hora: '16h', local: 'Geraldão', preco: 15, sobre: 'Quem faz mais flexões em dois minutos. Tem feminino e masculino.', destaque: false, pessoas: 21, amigos: [amigo(5), amigo(6)], vou: false },
  ];
  // o que as pessoas criaram e o dono confere. ?dono abre o Painel do dono; ?menor é a conta de um adolescente
  const envio = (x) => ({ tipo: 'evento', cor: '#1d4ed8', preco: 0, propaganda: false, pago: false, situacao: 'enviado', pessoas: 0, dia: '', hora: '', local: '', whatsapp: '66900000000', ...x });
  const envios = [
    envio({ id: 'e1', titulo: 'Desafio da Escada', empresa: 'Academia Exemplo', cor: '#b83a0b', dia: daqui(14, 6), hora: '8h', local: 'Estádio', sobre: 'Quem sobe mais vezes em dez minutos. Leve tênis e água.', imagem: 'fotos/geraldao.jpg', propaganda: true }),
    envio({ id: 'e2', tipo: 'anuncio', titulo: 'Tênis com 20% off', empresa: 'Loja Exemplo', cor: '#4a2060', sobre: 'Mostre o JuaraFit no caixa e ganhe desconto nos tênis de corrida.', propaganda: true }),
  ];
  // ?cinco: como fica com cinco empresas pagando
  if (/[?&](cinco|dez)/.test(busca)) {
    if (busca.includes('dez')) [
      ['Marmita do treino', 'Cozinha Exemplo', '#1f7a45', 'Comida leve, pronta para levar.', 'um suco na primeira'],
      ['Semana da academia', 'Academia Modelo', '#1d4ed8', 'Venha conhecer os aparelhos com um professor.', 'três dias grátis'],
      ['Bike revisada', 'Oficina Exemplo', '#b83a0b', 'Freio, marcha e pneu conferidos na hora.', 'calibragem grátis'],
      ['Açaí depois do treino', 'Açaí Exemplo', '#4a2060', 'Mostre o treino de hoje no balcão.', '10% de desconto'],
      ['Farmácia amiga', 'Farmácia Exemplo', '#0e6a75', 'Passe para medir a pressão antes de começar.', 'medição grátis'],
    ].forEach(([titulo, empresa, cor, sobre, brinde], i) => envios.push(envio({ id: 'd' + i, tipo: 'anuncio', titulo, empresa, cor, sobre, brinde, propaganda: true })));
    envios.push(envio({ id: 'e3', tipo: 'anuncio', titulo: 'Comece o ano treinando', empresa: 'Studio Exemplo', cor: '#0e6a75', sobre: 'Na primeira semana de janeiro, para quem mostrar o JuaraFit.', brinde: 'avaliação física grátis', propaganda: true }));
    envios.forEach((x) => Object.assign(x, { situacao: 'no_ar', pago: true, pessoas: 27 }));
    if (eventos.length) eventos[1].destaque = true;
    envios.push(envio({ id: 'e4', titulo: 'Caminhada das seis', empresa: 'Grupo Exemplo', cor: '#1f7a45', dia: daqui(20, 3), hora: '6h', local: 'Praça central', sobre: 'Quarenta minutos em ritmo leve, para começar bem o dia.', situacao: 'no_ar', pessoas: 12 }));
  }
  const menor = /[?&]menor/.test(busca);
  if (menor) perfil.menor = true;
  if (busca.includes('mudou')) Object.assign(eventos.find((x) => x.id === 'v3'), { vou: true, mudou: true });
  const noAr = (x) => ({ ...x, destaque: x.propaganda, amigos: [], vou: !!x.vou, mudou: !!x.vou && !!x.marcado && x.marcado !== x.dia + x.hora + x.local, cancelado: x.situacao === 'cancelado' });
  const meusIds = [];
  const pedidosAmigo = [{ id: 'n1', nome: 'Regina' }, { id: 'n2', nome: 'Samuel' }];
  if (planoEmpresa === 'pago') { envios.push(envio({ id: 'e9', titulo: 'Caminhada do Açaí', empresa: 'Açaí Exemplo', cor: '#b83a0b', dia: daqui(21, 6), hora: '17h', local: 'Praça central', sobre: 'Volta leve pela praça e açaí no final.', situacao: 'no_ar', pessoas: 34 })); meusIds.push('e9'); }
  const novosAmigos = [];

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
    const tudo = { turma: minhaTurma, eventos: envios.filter((x) => meusIds.includes(x.id)), fotos: sim.fotos, entregue };
    try { sessionStorage.setItem('sim:' + lado, JSON.stringify(tudo)); } catch { sessionStorage.setItem('sim:' + lado, JSON.stringify({ ...tudo, fotos: {} })); }
  };
  const aprovarSozinho = () => {
    if (!lado) return;
    const velho = (x) => x.criado && Date.now() - x.criado > 8000;
    for (const d of minhaTurma?.desafios ?? []) if (!d.aprovado && velho(d)) { d.aprovado = true; if (!minhaTurma.pessoas) Object.assign(minhaTurma, { pessoas: 38, cumpriram: 1 }); }
    for (const x of envios) if (x.situacao === 'enviado' && velho(x)) Object.assign(x, { situacao: 'no_ar', pago: true, pessoas: 12 });
    guardar();
  };
  /** Como quem treina vê a turma da empresa: o primeiro desafio criado já aparece cumprido, para testar o prêmio até o fim. */
  const vistaDoCliente = () => {
    aprovarSozinho();
    if (!lado || !minhaTurma) return empresas;
    const criados = minhaTurma.desafios.filter((d) => d.criado && d.aprovado).map((d, i) => ({
      id: d.id, titulo: d.tipo === 'km' ? `Corra ${d.meta} km no mês` : d.tipo === 'mes' ? `Treine ${d.meta} dias no mês` : `Treine ${d.meta} dias seguidos`,
      premio: d.premio, unidade: d.tipo === 'km' ? 'km' : 'dias', meta: d.meta, feito: i ? Math.floor(d.meta / 2) : d.meta, ...(i ? {} : { codigo: 'K7M2Q9', entregue }),
    }));
    if (lado === 'nova') return criados.length ? [{ id: 'minha', nome: minhaTurma.nome, cor: minhaTurma.cor, pessoas: minhaTurma.pessoas, minha: true, desafios: criados }, ...empresas] : empresas;
    return empresas.map((e) => (e.id === 'e1' ? { ...e, nome: minhaTurma.nome, cor: minhaTurma.cor, desafios: [...criados, ...e.desafios] } : e));
  };
  const premioDoTeste = () => {
    const d = lado && minhaTurma?.desafios.find((x) => x.criado && x.aprovado);
    if (d) return { cliente: 'Alex', premio: d.premio, desafio: `${d.meta} ${d.tipo === 'km' ? 'km no mês' : d.tipo === 'mes' ? 'dias no mês' : 'dias seguidos'}` };
    return lado === 'nova' ? null : { cliente: 'Ana', premio: '1 açaí de 300 ml', desafio: '10 dias seguidos' };
  };
  const rpc = {
    eventos: () => (aprovarSozinho(), [...eventos, ...envios.filter((x) => x.situacao === 'no_ar' || (x.situacao === 'cancelado' && x.vou)).map(noAr)].filter((x) => !menor || (!x.destaque && !x.maiores))),
    meus_eventos: () => (aprovarSozinho(), envios.filter((x) => meusIds.includes(x.id))),
    enviar_evento: ({ p }) => {
      const { tem_imagem, imagem_nova, id, ...x } = p;
      const velho = envios.find((e) => e.id === id);
      const nid = velho ? id : 'm' + Date.now();
      x.imagem = !tem_imagem ? undefined : imagem_nova || !velho ? `evento/${nid}.jpg` : velho.imagem;
      if (!velho) { envios.unshift(envio({ ...x, id: nid, criado: Date.now() })); meusIds.push(nid); guardar(); return nid; }
      const mudou = imagem_nova || velho.situacao !== 'no_ar' || ['titulo', 'dia', 'hora', 'local', 'preco', 'brinde', 'cartaz', 'propaganda'].some((k) => velho[k] !== x[k]);
      Object.assign(velho, x, mudou ? { situacao: 'enviado', motivo: undefined, criado: Date.now() } : {});
      guardar();
      return nid;
    },
    cancelar_evento: ({ p_evento }) => { envios.find((x) => x.id === p_evento).situacao = 'cancelado'; guardar(); return null; },
    eventos_pendentes: () => envios.filter((x) => x.situacao === 'enviado' || x.situacao === 'pagar'),
    decidir_evento: ({ p_evento, p_decisao, p_motivo }) => {
      const x = envios.find((e) => e.id === p_evento);
      if (p_decisao === 'pago') x.pago = true;
      x.situacao = p_decisao === 'aprovar' || p_decisao === 'pago' ? (x.propaganda && !x.pago ? 'pagar' : 'no_ar') : p_decisao === 'ajuste' ? 'ajuste' : 'recusado';
      x.motivo = p_motivo;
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
    minha_corrente: () => ({
      codigo: 'ALEX24',
      amigos: ['Alex', ...nomes.slice(0, plano ? 5 : 15)].map((nome, i) => ({ id: i ? 'p' + i : 'eu', nome, eu: !i, treinou: i < (plano ? 5 : 13) })).concat(novosAmigos),
      pedidos: [...pedidosAmigo],
    }),
    pedir_amizade: () => true,
    responder_amizade: ({ p_de, p_aceita }) => { const i = pedidosAmigo.findIndex((p) => p.id === p_de); const [p] = pedidosAmigo.splice(i, 1); if (p_aceita) novosAmigos.push({ ...p, eu: false, treinou: true }); return null; },
    desfazer_amizade: () => null,
    minhas_turmas: () => Object.keys(turmas).map(resumo),
    buscar_turmas: () => [{ id: 'x1', nome: 'Pedal de domingo', tipo: 'pedal', pessoas: 14 }, { id: 'x2', nome: 'Beach da praça', tipo: 'beach tennis', pessoas: 8 }, { id: 'x3', nome: 'Caminhada da manhã', tipo: 'caminhada', pessoas: 19 }, { id: 'x4', nome: 'Futebol de quarta', tipo: 'futebol', pessoas: 20 }],
    ver_turma: ({ p_turma }) => turmas[p_turma] || turmas.t1,
    conquistas_da_turma: ({ p_turma }) => (turmas[p_turma] || turmas.t1).pessoas.map((p, i) => ({ id: p.id, conquistas: ['1 treino', '3 treinos', '2 semanas'].slice(0, (i % 3) + 1) })),
    ranking_turmas: () => [['r1', 'Corre Juara', 'corrida', 17, 12], ['r2', 'Caminhada da manhã', 'caminhada', 19, 9], ['r3', 'Pedal de domingo', 'pedal', 14, 7], ['r4', 'Beach da praça', 'beach tennis', 8, 5], ['t1', resumo('t1').nome, resumo('t1').tipo, resumo('t1').pessoas, 4], ['r6', 'Alongamento São João', 'alongamento', 11, 3]]
      .map(([id, nome, tipo, pessoas, semanas], i) => ({ posicao: i + 1, id, nome, tipo, pessoas, semanas, minha: id === 't1' })),
    semanas_meta: () => 3,
    turmas_empresas: vistaDoCliente,
    entrar_empresa: ({ p_turma }) => { (empresas.find((e) => e.id === p_turma) ?? {}).minha = true; return null; },
    sair_empresa: ({ p_turma }) => { (empresas.find((e) => e.id === p_turma) ?? {}).minha = false; return null; },
    pegar_premio: () => null,
    desafios_pendentes: () => [],
    minha_turma_empresa: () => (aprovarSozinho(), { turma: minhaTurma }),
    salvar_turma_empresa: ({ p_nome, p_ramo, p_cor }) => { minhaTurma = { id: 'minha', pessoas: 0, cumpriram: 0, entregues: 0, desafios: [], hoje: [], ...minhaTurma, nome: p_nome, ramo: p_ramo, cor: p_cor }; guardar(); return null; },
    criar_desafio_empresa: ({ p_tipo, p_meta, p_premio, p_quantos, p_validade }) => { minhaTurma.desafios.push({ id: 'n' + minhaTurma.desafios.length, tipo: p_tipo, meta: p_meta, premio: p_premio, restam: p_quantos, validade: p_validade, aprovado: false, criado: Date.now() }); guardar(); return null; },
    conferir_premio: ({ p_codigo }) => { aprovarSozinho(); const p = premioDoTeste(); return p_codigo === 'K7M2Q9' && p ? [{ ...p, entregue }] : []; },
    entregar_premio: () => { const p = premioDoTeste(); entregue = true; minhaTurma.entregues++; minhaTurma.hoje.unshift({ nome: p.cliente, premio: p.premio, hora: 'agora' }); guardar(); return null; },
    bonus_abertos: () => lojas,
    minha_empresa: () => empresa,
    sou_dono: () => /[?&]dono/.test(busca),
    denuncias_abertas: () => [],
    bonus_pendentes: () => [],
    conferir_cupom: () => [{ cliente: 'Mariana', produto: 'açaí de 500 ml', desconto: 10, extra: 5, validade: dia(-30), usado: false }],
    usar_cupom: () => 15,
    resgatar_cupom: ({ p_bonus }) => { const b = lojas.find((x) => x.id === p_bonus); if (b) b.codigo = 'DEMO-4M9X'; return null; },
  };

  // ?cena=vazio: conta nova, sem nenhum dado. ?cena=visitante: sem conta
  if (cena === 'vazio' || cena === 'visitante') {
    treinos.length = marcas.length = lojas.length = 0;
    perfil.conquistas = [];
    const parte = busca.includes('empresas') ? empresas : [];
    empresas.forEach((e) => (e.minha = false));
    Object.assign(rpc, { ranking: () => [], ranking_geral: () => [], minhas_turmas: () => [], ranking_turmas: () => [], turmas_empresas: () => parte, minha_corrente: () => ({ codigo: 'ALEX24', amigos: [{ id: 'eu', nome: 'Alex', eu: true, treinou: false }], pedidos: [] }) });
    localStorage.setItem('juarafit:v1', JSON.stringify({ treinos, marcas, escuro: antes.escuro ?? null, nivel: 'Iniciante', sexo: 'masculino' }));
    if (cena === 'visitante') localStorage.removeItem('juarafit:conta');
  }

  // rostos desenhados no lugar das fotos; o que a pessoa enviar fica só na memória
  const rosto = (i) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${['#c9d4f5', '#dfe3e9', '#cfe8d8', '#f3dccb'][i % 4]}"/><path d="M14 100c4-24 20-30 36-30s32 6 36 30z" fill="${['#1d4ed8', '#0b0f17', '#5f6772'][i % 3]}"/><circle cx="50" cy="44" r="23" fill="${['#c98e66', '#e2ab86', '#8d5a3b'][i % 3]}"/><path d="M26 42c-2-20 12-28 25-28s27 9 23 30c-4-10-8-13-12-18-9 8-24 11-36 16z" fill="${['#2b1d16', '#3b2416', '#140d09', '#6b3f1d'][i % 4]}"/><circle cx="41" cy="46" r="2.6" fill="#1b110c"/><circle cx="59" cy="46" r="2.6" fill="#1b110c"/><path d="M42 56q8 6 16 0" stroke="#5a2e20" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`);
  const fotos = busca.includes('semfoto') ? {} : { 'perfil/eu.jpg': rosto(0) };
  for (let i = 0; i < 20; i++) if (i % 5 !== 4) fotos[`perfil/p${i}.jpg`] = rosto(i + 1); // alguns sem foto, para ver a inicial

  Object.assign(fotos, sim.fotos);
  if (sim.fotos['empresa/minha.jpg'] && lado === 'empresa') fotos['empresa/e1.jpg'] = sim.fotos['empresa/minha.jpg'];
  const real = window.fetch.bind(window);
  window.fetch = async (url, op = {}) => {
    const u = new URL(String(url.url || url), location.href);
    if (!u.hostname.endsWith('supabase.co')) return real(url, op);
    if (u.pathname.startsWith('/storage/v1/object/sign/fotos/')) {
      const foto = fotos[u.pathname.split('/sign/fotos/')[1]];
      return new Response(JSON.stringify(foto ? { signedURL: foto } : {}), { status: foto ? 200 : 400 });
    }
    if (u.pathname.startsWith('/storage/v1/object/fotos/')) {
      const caminho = u.pathname.split('/object/fotos/')[1];
      if (op.method === 'DELETE') delete fotos[caminho];
      else fotos[caminho] = await new Promise((ok) => { const l = new FileReader(); l.onload = () => ok(l.result); l.readAsDataURL(op.body); });
      if (lado && fotos[caminho] && /^(empresa|evento)\//.test(caminho)) { sim.fotos[caminho] = fotos[caminho]; guardar(); }
      return new Response('{}', { status: 200 });
    }
    const corpo = op.body ? JSON.parse(op.body) : {};
    let dados = null;
    // ?semnumeros: a nuvem ainda não sabe somar Juara
    if (u.pathname.endsWith('/juara_em_numeros') && busca.includes('semnumeros')) return new Response('{"message":"x"}', { status: 404 });
    if (u.pathname.startsWith('/rest/v1/rpc/')) dados = rpc[u.pathname.split('/').pop()]?.(corpo) ?? null;
    else if (u.pathname === '/rest/v1/perfis') { if (op.method === 'PATCH') Object.assign(perfil, corpo); else dados = [perfil]; }
    else if (u.pathname === '/rest/v1/treinos') dados = op.method === 'POST' ? null : treinos;
    else if (u.pathname === '/rest/v1/marcas') dados = op.method === 'POST' ? null : marcas;
    return new Response(dados === null ? '' : JSON.stringify(dados), { status: 200 });
  };
})();
