
// Função para buscar emissões do país via Climate TRACE
async function fetchEmissoesPais(paisIso3 = 'BRA') {
  try {
    const url = `https://api.climatetrace.org/v6/country/emissions?countries=${paisIso3}&since=2020&to=2022`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const data = await response.json();
    console.log('Resposta Climate TRACE', data);

    if (data && data.length > 0) {
      const emissions = data[0].emissions;

      const total_emissions = emissions.co2e_100yr;
      const ano = 'Atual';

      return { total_emissions, ano };
    } else {
      return null;
    }
  } catch (err) {
    console.error('Erro ao buscar emissões do país:', err);
    return null;
  }    
}

// Função para mostrar comparação
async function mostrarComparacao(instalacaoEmissoes, paisIso3 = 'BRA') {
  const dadosPais = await fetchEmissoesPais(paisIso3);
  if (!dadosPais || !dadosPais.total_emissions) {
    alert('Não foi possível obter dados de emissões do país');
    return;
  }
  const emissoesPais = dadosPais.total_emissions; // unidade conforme API
  const ano = dadosPais.ano;

  const instalacaoValor = instalacaoEmissoes.Emissoes_Total;
  
  const proporcao = (instalacaoValor / emissoesPais) * 100;

  document.getElementById('resultado-comparacao').innerHTML = `
  <p>Emissões nacionais (${paisIso3}) no ano ${ano}: <strong>${emissoesPais.toLocaleString()}</strong> tCO2e</p>
  <p>Emissões da instalação: <strong>${instalacaoValor.toLocaleString()}</strong> tCO2e</p>
  <p>A instalação representa aproximadamente <strong>${proporcao.toFixed(2)}%</strong> das emissões nacionais.</p>
  `;   
}

// Evento do botão "Comparar com emissões do país"
document.addEventListener('DOMContentLoaded', () => {
  const btnComparar = document.getElementById('btn-comparar');
  const selectInstalacao = document.getElementById('instalacaoSelect');

  if (btnComparar) {
    btnComparar.addEventListener('click', async () => {
      const instalacaoSelecionada = selectInstalacao.value;

      try {
        const response = await fetch('http://127.0.0.1:5000/listar_instalacoes');
        if (!response.ok) {
          throw new Error('Erro ao buscar a lista de instalações');
        }
        const lista = await response.json();
        const instalacaoReal = lista.find(i => i.rowid == instalacaoSelecionada);
        if (!instalacaoReal) {
          throw new Error('Instalação não encontrada na lista');
        }

        await mostrarComparacao(instalacaoReal);
      } catch (error) {
        console.error('Erro ao comparar emissões:', error);
      }
    });
  }
});
  
