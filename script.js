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
  // Adicione os outros serviços aqui com base na ordem dos cards
];

// índice atual do serviço sendo exibido
let currentIndex = 0;

// funções de navegação
btnNext.addEventListener("click", () => {
  if (currentIndex < servicos.length - 1) {
    currentIndex++;
    atualizarDescricao();
    carrossel.scrollBy({ left: 300, behavior: "smooth" });
  }
});

btnPrev.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    atualizarDescricao();
    carrossel.scrollBy({ left: -300, behavior: "smooth" });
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
