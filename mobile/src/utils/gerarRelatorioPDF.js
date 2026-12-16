import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';

export async function gerarECompartilharRelatorio(dados, isEquipe = false) {
  try {
    let htmlContent = '';

    if (isEquipe) {
      const linhasTabela = dados.rendimento.map(aluno => `
        <tr>
          <td>${aluno.aluno_nome}</td>
          <td>${aluno.faixa}</td>
          <td style="color: ${aluno.media_final_ano >= 6 ? '#00E676' : '#FF4D4F'}; font-weight: bold;">
            ${aluno.media_final_ano.toFixed(1)}
          </td>
          <td>${aluno.total_faltas_ano}</td>
          <td>${aluno.status_ano}</td>
        </tr>
      `).join('');

      const medalhas = dados.resumoCompeticoes.map(c => `
        <tr>
          <td>${c.nome_campeonato}</td>
          <td>${c.ouros}</td>
          <td>${c.pratas}</td>
          <td>${c.bronzes}</td>
          <td>${c.total_pontos_equipe}</td>
        </tr>
      `).join('');

      htmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: 'Helvetica', sans-serif; padding: 30px; color: #333; }
              .header { text-align: center; border-bottom: 3px solid #00E676; padding-bottom: 20px; margin-bottom: 30px; }
              .header h1 { margin: 0; color: #0B0E14; font-size: 28px; }
              .header p { margin: 5px 0 0 0; color: #666; font-size: 14px; }
              .resumo { display: flex; justify-content: space-between; background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 30px; }
              .resumo-item { text-align: center; }
              .resumo-numero { font-size: 24px; font-weight: bold; color: #00E676; margin: 0; }
              .resumo-label { font-size: 12px; color: #666; margin: 0; }
              table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
              th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; font-size: 14px; }
              th { background-color: #0B0E14; color: #FFF; font-weight: bold; }
              tr:nth-child(even) { background-color: #f9f9f9; }
              h2 { font-size: 18px; color: #0B0E14; margin-top: 30px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Engel Team TKD</h1>
              <p>Relatório Geral de Rendimento - ${new Date().getFullYear()}</p>
            </div>

            <div class="resumo">
              <div class="resumo-item">
                <p class="resumo-numero">${dados.totalAlunos}</p>
                <p class="resumo-label">Total de Alunos</p>
              </div>
              <div class="resumo-item">
                <p class="resumo-numero">${dados.rendimento.filter(a => a.media_final_ano >= 6).length}</p>
                <p class="resumo-label">Acima da Média</p>
              </div>
              <div class="resumo-item">
                <p class="resumo-numero">${dados.rendimento.filter(a => a.total_faltas_ano > 4).length}</p>
                <p class="resumo-label">Alerta de Faltas</p>
              </div>
            </div>

            <h2>Rendimento Escolar da Equipe</h2>
            <table>
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Faixa</th>
                  <th>Média Final</th>
                  <th>Faltas</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${linhasTabela}
              </tbody>
            </table>

            <h2>Resumo de Competições</h2>
            <table>
              <thead>
                <tr>
                  <th>Campeonato</th>
                  <th>Ouros</th>
                  <th>Pratas</th>
                  <th>Bronzes</th>
                  <th>Pontos Totais</th>
                </tr>
              </thead>
              <tbody>
                ${medalhas}
              </tbody>
            </table>
            
            <div style="text-align: center; margin-top: 40px; font-size: 12px; color: #888;">
              <p>Documento gerado automaticamente pelo sistema Engel Team Conecta.</p>
              <p>Data de emissão: ${new Date().toLocaleDateString('pt-BR')}</p>
            </div>
          </body>
        </html>
      `;

    } else {

      htmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: 'Helvetica', sans-serif; padding: 40px; color: #333; }
              .header { text-align: center; border-bottom: 2px solid #00E676; padding-bottom: 20px; margin-bottom: 30px; }
              .header h1 { margin: 0; color: #0B0E14; font-size: 28px; }
              .header p { margin: 5px 0 0 0; color: #666; font-size: 14px; }
              .card { background: #f8f9fa; border: 1px solid #ddd; border-radius: 8px; padding: 20px; margin-bottom: 20px; }
              .card h2 { margin-top: 0; color: #0B0E14; font-size: 18px; border-bottom: 1px solid #ddd; padding-bottom: 10px; }
              .row { display: flex; justify-content: space-between; margin-bottom: 10px; }
              .label { color: #666; font-weight: bold; }
              .value { color: #333; }
              .destaque { color: #00E676; font-weight: bold; font-size: 20px; }
              .alerta { color: #FF4D4F; font-weight: bold; }
              .conclusao { text-align: center; padding: 20px; border: 2px dashed #00E676; border-radius: 8px; margin-top: 30px; }
              .conclusao h3 { margin: 0; color: #00E676; font-size: 24px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Engel Team TKD</h1>
              <p>Diagnóstico de Evolução - ${new Date().getFullYear()}</p>
            </div>

            <div class="card">
              <h2>Dados do Atleta</h2>
              <div class="row"><span class="label">Nome:</span> <span class="value">${dados.aluno.nome}</span></div>
              <div class="row"><span class="label">Faixa:</span> <span class="value">${dados.aluno.faixa}</span></div>
              <div class="row"><span class="label">Categoria:</span> <span class="value">${dados.aluno.categoria}</span></div>
              <div class="row"><span class="label">Escola:</span> <span class="value">${dados.aluno.escola} (${dados.aluno.ano_escolar})</span></div>
            </div>

            <div class="card">
              <h2>Escola</h2>
              <div class="row"><span class="label">Média Escolar:</span> <span class="destaque">${dados.escola.media_final}</span></div>
              <div class="row"><span class="label">Tendência:</span> <span class="value">${dados.escola.tendencia === 'melhorou' ? '📈 Melhorou' : dados.escola.tendencia === 'piorou' ? '📉 Piorou' : 'Manteve'}</span></div>
            </div>

            <div class="card">
              <h2>Treinos</h2>
              <div class="row"><span class="label">Presença:</span> <span class="destaque">${dados.treinos.porcentagem}%</span></div>
              <div class="row"><span class="label">Faltas no Treino:</span> <span class="alerta">${dados.treinos.faltas}</span></div>
            </div>

            <div class="card">
              <h2>Reforço Escolar</h2>
              <div class="row"><span class="label">Matéria:</span> <span class="value">${dados.reforco.materia}</span></div>
              <div class="row"><span class="label">Evolução:</span> <span class="value">${dados.reforco.evolucao}</span></div>
            </div>

            <div class="conclusao">
              <h3>${dados.escola.media_final >= 8 ? '⭐ ALUNO DESTAQUE' : dados.escola.media_final >= 6 ? '✅ ALUNO APROVADO' : '⚠️ PRECISA DE ATENÇÃO'}</h3>
              <p>Relatório gerado automaticamente pelo sistema Engel Team Conecta.</p>
            </div>
          </body>
        </html>
      `;
    }

    const { uri } = await Print.printToFileAsync({ html: htmlContent });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
    } else {
      Alert.alert('Erro', 'Compartilhamento não disponível.');
    }

  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    Alert.alert('Erro', 'Não foi possível gerar o PDF.');
  }
}