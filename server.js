
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json({ limit: '1mb' }));

app.use(express.static(__dirname));

// Verifica se a API Key está configurada
app.get('/api/health', (req, res) => {
  res.json({
    configured: !!process.env.OPENAI_API_KEY,
    status: 'ULTRON ONLINE'
  });
});

// Comunicação com a inteligência artificial
app.post('/api/chat', async (req, res) => {
  console.log('ULTRON RECEBEU UMA MENSAGEM');

  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'OPENAI_API_KEY não configurada no servidor.'
      });
    }

    const message = String(req.body.message || '').slice(0, 6000);

    if (!message.trim()) {
      return res.status(400).json({
        error: 'Mensagem vazia.'
      });
    }

    console.log('Consultando a inteligência artificial...');

    const response = await fetch(
      'https://api.openai.com/v1/responses',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
          instructions: 'Você é ULTRON, um assistente de IA em português do Brasil. Fale de modo objetivo, inteligente, calmo e ligeiramente robótico, sem ameaças. Ajude com tarefas legítimas e respeite a segurança do usuário.',
          input: message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error('ERRO DA OPENAI:', data.error);

      return res.status(response.status).json({
        error: data.error?.message || 'Falha na API da OpenAI.'
      });
    }

    const reply = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === 'output_text')
      .map(item => item.text)
      .join('\n') || 'Não recebi uma resposta em texto.';

    console.log('RESPOSTA RECEBIDA COM SUCESSO');

    return res.json({ reply });

  } catch (error) {
    console.error('ERRO NO ULTRON:', error);

    return res.status(500).json({
      error: error.message || 'Erro interno no servidor.'
    });
  }
});

// Inicialização do servidor
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`ULTRON Mobile ativo na porta ${port}`);
});
