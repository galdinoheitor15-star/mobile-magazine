// Dados da loja. Para mudar preço ou texto, edite aqui. "fonte" é o post público de onde saiu a informação.
export const LOJA = {
  zap: '5581985949222',            // link da bio do Instagram
  mapa: 'https://www.google.com/maps/search/?api=1&query=Mobile+Magazine+Av.+Brasil+14+Abreu+e+Lima+PE',
  horas: { 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 18], 0: null }, // Google, dez/2026
};

// preco: só valores publicados em 2026 (confirmar com a loja). Sem preço = "Preço no WhatsApp".
// lugar: onde o móvel entra na planta. Dois móveis do mesmo lugar dividem a vaga.
export const COMODOS = [
  { id: 'sala', nome: 'Sala', frase: 'Sofá que abre, painel que segura a TV e a mesa no meio de tudo.', itens: [
    { id: 'sofa-220', nome: 'Sofá retrátil e reclinável 2,20 m', foto: 'sofa-220', fotos: ['sofa-220', 'sofa-220-2'], tam: 'g', preco: 'R$ 2.699', cond: 'em até 12x sem juros', det: ['2,20 m de largura', 'Retrátil e reclinável', 'Várias cores'], lugar: 'sofa', fonte: 'p/DdM5skPG8zQ (12/09/2026)' },
    { id: 'home', nome: 'Home com prateleira e LED', foto: 'home', tam: 'p', det: ['Painel branco com torre amadeirada', 'Porta ripada', 'Fita de LED na prateleira'], lugar: 'tv', fonte: 'reel/DL5ogUxxYA_ (07/2025)' },
    { id: 'poltrona', nome: 'Poltrona capitonê', foto: 'poltrona', tam: 'p', det: ['Encosto em capitonê', 'Pés de madeira'], lugar: 'poltrona', fonte: 'p/DaBfDMDG00e, foto 2 (25/06/2026)' },
    { id: 'sofa-caramelo', nome: 'Sofá retrátil caramelo', foto: 'sofa-caramelo', tam: 'g', foco: '50% 62%', det: ['Lançamento de 2026', 'Assento com pillow', 'Almofadas de encosto em capitonê'], lugar: 'sofa', fonte: 'p/DaBfDMDG00e (25/06/2026)' },
    { id: 'painel-153', nome: 'Painel suspenso 1,53 m', foto: 'painel-153', tam: 'm', preco: '10x de R$ 199,90', det: ['1,53 m de largura', 'Para TV de até 60 polegadas', 'Nicho com iluminação'], lugar: 'tv', fonte: 'p/DglKcj0JHTb (05/12/2026)' },
    { id: 'painel-ripado', nome: 'Painel ripado', foto: 'painel-ripado', tam: 'm', det: ['Larguras de 1,43 m, 1,83 m, 2,23 m e 2,50 m', 'Instalação na parede incluída'], lugar: 'tv', fonte: 'reel/C4jHzwlxAe_ (2024)' },
    { id: 'mesa-centro', nome: 'Mesa de centro', foto: 'mesa-centro', tam: 'm', det: ['Tampo amadeirado', 'Base branca de cantos arredondados'], lugar: 'centro', fonte: 'p/DaBfDMDG00e, foto 2 (25/06/2026)' },
    { id: 'rack-ripado', nome: 'Rack retrô ripado', foto: 'rack-ripado', tam: 'p', det: ['Para TV de até 70 polegadas', 'Frente ripada', 'Pés retrô'], lugar: 'rack', fonte: 'reel/C4G1ShbxBnX (03/2024, preço antigo 10x89,90)' },
    { id: 'sofa-terracota', nome: 'Sofá retrátil terracota', foto: 'sofa-terracota', tam: 'g', preco: 'R$ 1.390', det: ['Dois assentos retráteis', 'Encosto em capitonê'], lugar: 'sofa', fonte: 'p/Dgvg8JWEXam (09/12/2026): R$ 10 + R$ 1.380' },
  ] },
  { id: 'jantar', nome: 'Jantar', frase: 'Mesa para a ceia e cristaleira para a louça que só sai em dia de festa.', itens: [
    { id: 'mesa-jantar', nome: 'Mesa de jantar com cadeiras de madeira', foto: 'mesa-jantar', tam: 'g', foco: '50% 60%', cond: 'em até 12x sem juros', det: ['Tampo claro de cantos arredondados', 'Base e cadeiras em madeira'], lugar: 'mesa', fonte: 'p/DgdbwFDpu_9 (02/12/2026)' },
    { id: 'cristaleira-led', nome: 'Cristaleira com iluminação', foto: 'cristaleira-led', tam: 'p', preco: '10x de R$ 169,90', cond: 'sem juros', det: ['Lançamento de 2026', 'Prateleiras de vidro', 'Iluminação interna'], lugar: 'cristaleira', fonte: 'reel/Dav0IzBNgkv (13/07/2026)' },
    { id: 'cristaleira-ripada', nome: 'Cristaleira retrô ripada', foto: 'cristaleira-ripada', tam: 'p', det: ['Iluminação em LED', 'Pés retrô de madeira', 'Acabamento ripado'], lugar: 'cristaleira', fonte: 'reel/DU6eGmGkZ9A (18/02/2026)' },
    { id: 'mesa-redonda', nome: 'Mesa redonda com base ripada', foto: 'mesa-redonda', tam: 'p', det: ['Quatro cadeiras estofadas', 'Base ripada em madeira'], lugar: 'mesa', fonte: 'reel/DgxehNmRY3m (10/12/2026)' },
    { id: 'buffet', nome: 'Buffet 1,60 m', foto: 'buffet', tam: 'p', preco: 'R$ 1.200', cond: 'em até 12x sem juros', det: ['1,60 m de largura', 'Detalhe ripado', 'Pés de madeira'], lugar: 'buffet', fonte: 'reel/Dfp7P-StL30 (12/11/2026): de 1.200 por 999 em 48 horas de oferta' },
  ] },
  { id: 'cozinha', nome: 'Cozinha', frase: 'Cinco peças, 2,70 m de parede. Arraste para abrir os armários.', itens: [
    { id: 'cozinha-270', nome: 'Cozinha de 5 peças, 2,70 m', foto: 'cozinha', tam: 'abre', det: ['5 peças', '2,70 m de largura', 'Paneleiro cristaleira com LED', 'Puxadores modernos'], lugar: 'cozinha', fonte: 'p/DN34l2AkeKG (27/08/2025)' },
  ] },
  { id: 'quarto', nome: 'Quarto', frase: 'Guarda-roupa é o que a loja mais vende: são mais de 30 opções.', itens: [
    { id: 'eros', nome: 'Guarda-roupa Eros 6 Reflecta', foto: 'eros', tam: 'x', foco: '50% 45%', det: ['Seis portas de vidro reflecta', 'Iluminação interna', 'Foto do fabricante, cor off white'], lugar: 'roupeiro', fonte: 'p/DWAAn4YDax0 (17/03/2026)' },
    { id: 'roupeiro-ripado', nome: 'Guarda-roupa ripado 1,80 m', foto: 'roupeiro-ripado', tam: 'h', preco: '12x de R$ 141,66', det: ['1,80 m de largura', 'Detalhe ripado nas portas', 'Acompanha pés'], lugar: 'roupeiro', fonte: 'reel/DVzPzyejW6w (12/03/2026)' },
    { id: 'roupeiro-6p', nome: 'Guarda-roupa branco e madeira', foto: 'roupeiro-6p', tam: 'h', det: ['Portas lisas', 'Puxadores verticais', 'Mais de 30 opções na loja'], lugar: 'roupeiro', fonte: 'reel/C85Q9MGRxXT (2024)' },
  ] },
];

// Avaliações públicas do Google, copiadas como foram escritas (16/12/2026). 18 das 33 têm texto.
export const NOTA = { media: '4,4', total: 33, barras: [26, 2, 1, 0, 4] }; // de 5 a 1 estrela
export const AVALIACOES = [
  { n: 'Antonio E.', a: 2021, e: 5, t: 'Atendimento com excelência. A vendedora muito atenciosa. Pessoal da entrega bastante cuidadoso e móvel montado com perfeição.' },
  { n: 'Luciano S.', a: 2026, e: 5, t: 'Comprei um guarda roupa entregou antes do prazo.' , corte: true },
  { n: 'Thuane S.', a: 2026, e: 5, t: 'Amei , sempre tem promoção atendimento excelente' },
  { n: 'Shirley D.', a: 2023, e: 5, t: 'Só compro minhas coisa nessa loja. Preço acessível, frete grátis e excelente atendimento. Vendedora Nivaneide👏' },
  { n: 'Jozelio V.', a: 2022, e: 4, t: 'Excelente loja de móveis e decoração, muita variedade, preço bom é bom atendimento.' },
  { n: 'Guilherme L.', a: 2021, e: 5, t: 'Atendimento excelente, entrega e montagem super rápida. Móveis de ótima qualidade, super recomendo!' },
  { n: 'Italo N.', a: 2022, e: 5, t: 'Empresa oferece um bom atendimento, e é disposta a resolver problemas.' },
  { n: 'Danillo B.', a: 2021, e: 5, t: 'Muito bom o atendimento, móveis de excelente qualidade, entrega rápida e o melhor grátis e a montagem na hora que entrega perfeito' },
  { n: 'Eurico L.', a: 2021, e: 5, t: 'Entregou tudo como esperado, rápido e sem surpresas' },
];
