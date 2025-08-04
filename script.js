const carrossel = document.querySelector(".carrossel");
const btnPrev = document.getElementById("prev");
const btnNext = document.getElementById("next");

const servicos = [
  {
    titulo: "Laudo Técnico e A.R.T. de Vaso de Pressão NR13",
    descricao: "Todas as empresas que se utilizam de Vasos de Pressão e Compressores para fabricação ou comercialização de algum produto e as empresas que vendem os mesmos, precisam inspecionar conforme a Norma NR13. Vaso de pressão e Compressores precisam de um Laudo Técnico de NR13 exigido pelo Ministério do Trabalho. (Norma Regulamentadora 13 e o artigo 188 aprovada pela Lei 6.514 22 de dezembro de1977).",
    imagem: "img/nr13.png"
  },
  {
    titulo: "PPCI e Dimensionamento de Hidrantes",
    descricao: "Projetos e adequações de prevenção e combate a incêndio com base nas normas vigentes.",
    imagem: "img/ppci.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de Linha de Vida NR35",
    descricao: "Avaliação e elaboração de linha de vida para trabalho em altura conforme NR35.",
    imagem: "img/linha-vida.png"
  },
  {
    titulo: "Reclassificação de Monta",
    descricao: "Quando o veículo sofre um acidente e é enquadrado com algum tipo de dano, seja pequeno, médio ou grande, de acordo com critério da lei, pela autoridade de trânsito. O dano médio gera restrição do veículo no DETRAN que, para ser eliminada, requer inspeção veicular, já o grande pode determinar o seu sucateamento, porém pode ser contestado através dos serviços técnicos de Reclassificação da Monta ( Elaborado por um Engenheiro Mecânico ). Veículos envolvidos em acidente de trânsito com ou sem vitima ao qual foi elaborado boletim de ocorrência recebem uma classificação de danos (pequena, média ou grande monta). Nem sempre a autoridade realiza a classificação adequada diante das avarias, o que pode gerar bloqueio do veículo no caso de média monta ou até a necessidade de baixa do mesmo nos casos de grande monta. Para reverter essa classificação é necessário a emissão de um Laudo de Recuperabilidade um documento assinado por Engenheiro Mecânico para avaliação e classificação dos danos e verificação da viabilidade técnica de recuperação.",
    imagem: "img/reclassificacao.png"
  },
  {
    titulo: "Engenheiro Mecânico Responsável Técnico por Empresas",
    descricao: "Atuamos com Responsabilidade Técnica  para empresas que necessitam de um Engenheiro Mecânico. Nos responsabilizamos tecnicamente pelas atividades desenvolvidas que estejam no âmbito das atribuições profissionais, cumprindo as Leis, Normas Regulamentadoras e Decretos em vigor. Assim emitimos a A.R.T. de Cargo e função para sua empresa conforme o CREA-PR exige, e nos deixamos disponíveis para quaisquer atividade técnica relacionada a área de Engenharia Mecânica.",
    imagem: "img/engmecanico.png"
  },
  {
    titulo: "Laudo Cautelar para Veículos",
    descricao: "O Laudo Cautelar é uma vistoria técnica que avalia as condições estruturais e a originalidade de um veículo, identificando sinais de batidas, adulterações ou problemas mecânicos. É essencial para quem vai comprar ou vender um carro usado, pois garante mais segurança, transparência e evita prejuízos.",
    imagem: "img/cautelar.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de Inspeção para Mangueiras de Incêndio",
    descricao: "Obrigatoriedade da inspeção e teste hidrostático em mangueiras. De acordo com a Norma ABNT NBR 12779, a inspeção e teste hidrostático em mangueiras é obrigatório e deve ser feito a cada 12 meses, em todas as mangueiras de incêndio. Com o tempo, o desgaste natural e a utilização podem provocar danos ao produto por meio de efeitos abrasivos no revestimento externo. O teste hidrostático em mangueiras é uma ferramenta eficaz para analisar as condições da mangueira, antes dela ser reutilizada. O teste serve como um meio de prevenção e certificação de que a mangueira de incêndio funcionará perfeitamente, sem causar transtornos. Após inspeção e testes a mangueira recebe um Lacre de identificação e um Laudo com a validade de 1 ANO.",
    imagem: "img/mangueira.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de Sistemas de exaustão para cozinhas",
    descricao: "O sistema de exaustão é fundamental dentro de uma cozinha industrial, uma vez que ele é responsável por manter o ambiente mais agradável, salubre e confortável para todos. Isso porque este mecanismo deixa o local livre de odores e fumaças, além de impedir a concentração de calor e a disseminação de gases prejudiciais à saúde. Normas ABNT NBR 14518 - Esta Norma estabelece os princípios gerais para projeto, instalação, operação, manutenção e ensaio de sistemas de ventilação para cozinhas profissionais, com ênfase na segurança contra incêndio e no controle ambiental. A Vigilância sanitária regulariza os parâmetros de higiene a serem seguidos.",
    imagem: "img/cozinha.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de Ar condicionado e PMOC",
    descricao: "PMOC (Plano de Manutenção Operação e Controle) é um plano que busca garantir a qualidade do ar, conforto e segurança à saúde das pessoas em ambientes climatizados por meio da manutenção e cuidado correto com os aparelhos climatizados. O não cumprimento deste plano pode render em uma multa de até R$ 200 mil. Obrigação: Art. 1 da Lei 13.589 de 04 de Janeiro de 2018 – Todos os edifícios de uso público e coletivo que possuem ambientes de ar interior climatizado artificialmente devem dispor de um Plano de Manutenção, operação e Controle – PMOC dos respectivos sistemas de climatização, visando à eliminação ou minimização de riscos potenciais à saúde do ocupantes. Esta lei, também se aplica aos ambientes climatizados de uso restrito, tais como aqueles dos processos produtivos, laboratoriais , hospitalares e outros, que deverão obedecer a regulamentos específicos.",
    imagem: "img/ar-condicionado.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de Máquinas pesadas",
    descricao: "As máquinas pesadas são utilizados para diversos fins em grandes projetos. A seleção de diferentes tipos de máquinas pesadas ​​depende do tamanho do trabalho e da economia do projeto. Isso torna o processo de construção mais rápido e fácil. Exemplo de maquinas pesadas: Escavadeira, Retroescavadeira, Trator de Esteira, Rolo compactador, Carregadeira, Entre outras.​",
    imagem: "img/maquinas-pesadas.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de Máquinas NR12",
    descricao: "A NR12 está regulamentada na Lei n° 6.514, de 22 de dezembro de 1977, especificamente na seção XI – Das Máquinas e Equipamentos, os Art. 184, 185 e 186 da CLT. ​Esta Norma Regulamentadora - NR e seus anexos definem referências técnicas, princípios fundamentais e medidas de proteção para resguardar a saúde e a integridade física dos trabalhadores e estabelece requisitos mínimos para a prevenção de acidentes e doenças do trabalho nas fases de projeto e de utilização de máquinas e equipamentos.​",
    imagem: "img/nr12.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de NR11 e Sistemas Transportadores",
    descricao: "A NR-11 lista as obrigações devidas à cada tipo de atividade logística, as quais concernem ao transporte, movimentação e armazenamento de cargas diversas. Normas A NR-11 está regulamentada na Lei n° 6.514, de 22 de dezembro de 1977, especificamente na seção X – Da Movimentação, Armazenagem e Manuseio de Materiais, os Art. 182 e 183 da CLT Obrigação: Laudo Técnico e a respectiva A.R.T. deverão ser renovados anualmente por um Engenheiro Mecânico.​",
    imagem: "img/nr11.png"
  },
  {
    titulo: "Perito e assistente técnico em processos judiciais",
    descricao: "A Perícia Judicial são provas que têm como objetivo apresentar informações que possam determinar a resolução de uma ação judicial. O profissional responsável por elaborar o laudo técnico que aponta essas questões é o Perito Judicial. O Engenheiro Mecânico irá atuar como Perito Técnico ou Assistente Técnico, sempre que a Justiça tiver em mãos um caso, onde o Juiz necessita julgar algo sob a luz de um parecer técnico, onde faz-se necessário a realização de uma perícia. Com isso, é nomeado um perito da área, um profissional legalmente habilitado pelo CONFEA / CREA no caso Engenheiro Mecânico, que o represente e dê em seu nome o parecer técnico requerido. As outras partes envolvidas no processo também necessitam ter o seu Engenheiro Assistente Técnico / Perito, para lhe representar legalmente e emitir cada qual, um laudo com o seu parecer oficial, com o objetivo de apurar os fatos e elucidar o processo.​​",
    imagem: "img/judiciais.png"
  },
  {
    titulo: "Responsável Técnico para Desmanches",
    descricao: "Todo desmanche para estar dentro da Lei, necessita ser credenciado pelo DETRAN, onde será necessário um Engenheiro Mecânico responsável pela empresa, que irá analisar as peças servíveis e inservíveis de cada veiculo. Normas RESOLUÇÃO Nº 611 - Regulamenta a Lei nº 12.977, de 20 de maio de 2014, que regula e disciplina a atividade de desmontagem de veículos automotores terrestres  sujeitos a registro nos termos da Lei nº 9.503, de 23 de setembro de 1997 - Código de Trânsito Brasileiro.​​",
    imagem: "img/desmanche.png"
  },
  {
    titulo: "Laudo Técnico e A.R.T. de Brinquedos e Playgrounds",
    descricao: "eferente a brinquedos e playgrounds, à  necessidade de apresentação de Laudo Técnico e A.R.T. dos equipamentos de diversão instalados por Buffets infantis, Parques de diversões, escolas, condomínios e similares, para fins de expedição ou renovação dos competentes alvarás, bem como sobre a obrigatoriedade de manutenção desses equipamentos por um Engenheiro Mecânico. Obrigação: Laudo Técnico e a respectiva A.R.T. deverão ser renovados semestralmente nos termos previstos na Decisão Normativa n° 52, de 25 de agosto de 1994 exarada pelo CONFEA. Normas ABNT NBR 15926 - especifica os requisitos de segurança do projeto e de instalação de equipamentos de parques de diversão.ABNT NBR 16071 - estabelece diversos requisitos de segurança para playgrounds e áreas para lazer infantil.​",
    imagem: "img/brinquedos.png"
  },
 
];

let currentIndex = 0;

// funções de navegação
btnNext.addEventListener("click", () => {
  if (currentIndex < servicos.length - 1) {
    currentIndex++;
    atualizarDescricao();
    carrossel.scrollBy({ left: 250, behavior: "smooth" });
  }
});

btnPrev.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    atualizarDescricao();
    carrossel.scrollBy({ left: -250, behavior: "smooth" });
  }
});

// função que atualiza a descrição abaixo
function atualizarDescricao() {
  const titulo = document.querySelector("#descricao-servico h3");
  const texto = document.querySelector("#descricao-servico p");
  const imagem = document.querySelector("#imagem-servico");

  const servico = servicos[currentIndex];

  titulo.textContent = servico.titulo;
  texto.textContent = servico.descricao;
  imagem.src = servico.imagem;
}
