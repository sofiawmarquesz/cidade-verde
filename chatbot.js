/* Verdinho, assistente virtual do Cidade Verde (landing e comparador).
   JavaScript puro, sem dependências. Monta o próprio HTML, então cada página só precisa de
   <link rel="stylesheet" href="chatbot.css"> e <script src="chatbot.js" defer></script>.
   O conteúdo do atendimento fica em FLUXO: cada nó tem uma mensagem (HTML confiável, escrito
   aqui) e opções que levam a outro nó ("vai") ou a uma página ("href").
   Recursos de uso: busca por assunto, telefones e e-mails clicáveis, atalho "Voltar ao início",
   botão de recomeçar, indicador de "digitando" e conversa mantida ao trocar de página. */
(() => {
  "use strict";

  const FLUXO = {
    "inicio": {
      "msg": "Olá! 👋 Sou o Verdinho, seu assistente virtual. Como posso ajudar?",
      "opcoes": [
        {
          "texto": "Instituições para denúncias",
          "vai": "instituicoes"
        },
        {
          "texto": "Locais de descarte correto",
          "vai": "descarteLocais"
        }
      ]
    },
    "instituicoes": {
      "msg": "Instituições em Olinda ou Recife?",
      "opcoes": [
        {
          "texto": "Olinda",
          "vai": "instituicoesOlinda"
        },
        {
          "texto": "Recife",
          "vai": "instituicoesRecife"
        }
      ]
    },
    "instituicoesOlinda": {
      "msg": "Qual o tipo de denúncia que você deseja fazer em Olinda?",
      "opcoes": [
        {
          "texto": "Denúncia de poluição",
          "vai": "denunciaPoluicao"
        },
        {
          "texto": "Denúncia de desmatamento",
          "vai": "denunciaDesmatamento"
        },
        {
          "texto": "Denúncia de descarte irregular",
          "vai": "denunciaDescarte"
        },
        {
          "texto": "Denúncia de maus tratos a animais",
          "vai": "denunciaMausTratos"
        },
        {
          "texto": "Voltar",
          "vai": "inicio"
        }
      ]
    },
    "denunciaPoluicao": {
      "msg": "Qual o tipo de poluição que você deseja denunciar?",
      "opcoes": [
        {
          "texto": "Poluição do ar",
          "vai": "poluicaoAr"
        },
        {
          "texto": "Poluição da água",
          "vai": "poluicaoAgua"
        },
        {
          "texto": "Voltar",
          "vai": "instituicoesOlinda"
        }
      ]
    },
    "poluicaoAr": {
      "msg": "Qual tipo de poluição do ar?",
      "opcoes": [
        {
          "texto": "Queimadas urbanas",
          "vai": "queimadasUrbana"
        },
        {
          "texto": "Emissões industriais",
          "vai": "emissoesIndustriais"
        },
        {
          "texto": "Voltar",
          "vai": "denunciaPoluicao"
        }
      ]
    },
    "queimadasUrbana": {
      "msg": "Para denunciar queimadas urbanas em Olinda, você pode entrar em contato com a <strong>Secretaria de Meio Ambiente de Olinda</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Ouvidoria Municipal de Olinda:</strong> <strong>WhatsApp e Telefone:</strong> <br>(81) 98915-4077 / (81) 99879-0016 <br> <strong>E-mail:</strong> ouvidoria@olinda.pe.gov.br <br> <strong>Site:</strong> <a href='https://eouve.com.br/#/' target='_blank'>Portal da Ouvidoria de Olinda</a> <br> <br> <strong>Secretaria de Meio Ambiente e Planejamento Urbano (Semapu):</strong> <br> <strong>Telefone Fixo:</strong><br>(81) 3439-5535 (atendimento de segunda a sexta, das 7h30 às 13h30)<br> <strong>WhatsApp(Plantão):</strong><br>(81) 99233-8803 (permite enviar fotos, vídeos e localização)",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "poluicaoAr"
        }
      ]
    },
    "emissoesIndustriais": {
      "msg": "Para denunciar emissões industriais em Olinda, você pode entrar em contato com a <strong>Ouvidoria Ambiental da CPRH (Agência Estadual de Meio Ambiente)</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Telefone:</strong> (81) 3182-8923 (segunda a sexta, das 8h às 12h e das 13h às 17h) <br> <strong>E-mail:</strong> ouvidoriaambiental@cprh.pe.gov.br <br> <strong>Site:</strong> <a href='https://www2.cprh.pe.gov.br/ouvidoria-ambiental-2/' target='_blank'>Ouvidoria Ambiental da CPRH</a>",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "poluicaoAr"
        }
      ]
    },
    "poluicaoAgua": {
      "msg": "Qual tipo da denúncia?",
      "opcoes": [
        {
          "texto": "Esgoto a céu aberto",
          "vai": "esgoto"
        },
        {
          "texto": "Poluição em Rios, Lagos ou Praias",
          "vai": "poluicaoRios"
        },
        {
          "texto": "Voltar",
          "vai": "denunciaPoluicao"
        }
      ]
    },
    "esgoto": {
      "msg": "Para denunciar esgoto a céu aberto em Olinda, você pode entrar em contato com a <strong>Prefeitura de Olinda</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Ouvidoria Geral de Olinda:</strong><br> <strong>WhatsApp:</strong>(81) 99879-0016<br> <strong>Site:</strong> <a href='https://www2.cprh.pe.gov.br/ouvidoria-ambiental-2/' target='_blank'>Ouvidoria Ambiental da CPRH</a>",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "poluicaoAgua"
        }
      ]
    },
    "poluicaoRios": {
      "msg": "Para denunciar poluição em rios, lagos ou praias em Olinda, você pode entrar em contato com a <strong> Secretaria de Meio Ambiente de Olinda, a CPRH ou a APAC</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Secretaria de Meio Ambiente de Olinda:</strong> <br><strong>WhatsApp(24h):</strong> (81) 99233-8803 <br> <strong>Telefone Fixo:</strong> (81) 3439-5535 <br><br> <strong>Ouvidoria Ambiental da CPRH (Agência Estadual de Meio Ambiente)</strong>. <br><strong>Telefone:</strong> (81) 3182-8923 (segunda a sexta, das 8h às 12h e das 13h às 17h) <br> <strong>E-mail:</strong> ouvidoriaambiental@cprh.pe.gov.br <br>",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "poluicaoAgua"
        }
      ]
    },
    "denunciaDesmatamento": {
      "msg": "Qual o tipo de desmatamento que você deseja denunciar?",
      "opcoes": [
        {
          "texto": "Municipal",
          "vai": "municipal"
        },
        {
          "texto": "Áreas de preservação",
          "vai": "preservacao"
        },
        {
          "texto": "Flagante/Urgência",
          "vai": "urgente"
        },
        {
          "texto": "Voltar",
          "vai": "instituicoesOlinda"
        }
      ]
    },
    "municipal": {
      "msg": "Para denunciar desmatamento municipal em Olinda, você pode entrar em contato com a <strong>Prefeitura de Olinda</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Ouvidoria Municipal de Olinda:</strong> <br><strong>WhatsApp e Telefone:</strong> (81) 98915-4077 / (81) 99879-0016 <br> <strong>E-mail:</strong><br>ouvidoria@olinda.pe.gov.br.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "denunciaDesmatamento"
        }
      ]
    },
    "preservacao": {
      "msg": "Para denunciar desmatamento em áreas de preservação em Olinda, você pode entrar em contato com a <strong>CPRH(Agência Estadual de Meio Ambiente)</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Ouvidoria Ambiental</strong> <br><strong>Telefone:</strong> (81) 3182-8923 (segunda a sexta, das 8h às 12h e das 13h às 17h) <br> <strong>E-mail:</strong> <br>ouvidoriaambiental@cprh.pe.gov.br <br> <strong>Site:</strong> <a href='https://www2.cprh.pe.gov.br/ouvidoria-ambiental-2/' target='_blank'>Ouvidoria Ambiental da CPRH</a>",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "denunciaDesmatamento"
        }
      ]
    },
    "urgente": {
      "msg": "Para denunciar desmatamento flagrante ou em situação de urgência em Olinda, você pode entrar em contato com a <strong>Polícia Militar</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Polícia Militar / CIPOMA (Companhia Independente de Policiamento do Meio Ambiente)::</strong> <br><strong>Telefone:</strong> 190.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "denunciaDesmatamento"
        }
      ]
    },
    "denunciaDescarte": {
      "msg": "Qual o tipo de descarte irregular que você deseja denunciar?",
      "opcoes": [
        {
          "texto": "Descarte de resíduos sólidos",
          "vai": "residuos"
        },
        {
          "texto": "Descarte de produtos químicos",
          "vai": "quimicos"
        },
        {
          "texto": "Voltar",
          "vai": "inicio"
        }
      ]
    },
    "residuos": {
      "msg": "Para denunciar descarte irregular de resíduos sólidos em Olinda, você pode entrar em contato com a <strong>Diretoria de Limpeza Urbana</strong> ou a <strong>Ouvidoria Municipal</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Diretoria de Limpeza Urbana:</strong> <br><strong>Telefone:</strong>(81) 3180-0004 (atendimento de segunda a sexta-feira, das 8h às 15h). <br><br><strong>Ouvidoria Municipal de Olinda:</strong> <br><strong>WhatsApp (somente mensagens):</strong>(81) 99879-0016<br> <strong>E-mail:</strong> ouvidoria@olinda.pe.gov.br <br> <strong>Site:</strong> <a href='https://olinda.pe.gov.br/noticias/olinda-passa-a-contar-com-canal-online-de-ouvidoria' target='_blank'>Portal da Ouvidoria de Olinda</a>",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "denunciaDescarte"
        }
      ]
    },
    "quimicos": {
      "msg": "Para denunciar descarte irregular de produtos químicos em Olinda, você pode entrar em contato com a <strong>CPRH (Agência Estadual de Meio Ambiente)</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Ouvidoria Ambiental:</strong> <br><strong>Telefone:</strong> (81) 99488-4453.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "denunciaDescarte"
        }
      ]
    },
    "denunciaMausTratos": {
      "msg": "Para denunciar maus tratos a animais em Olinda, você pode entrar em contato com <strong>canais Municipais (Prefeitura de Olinda)</strong> ou a <strong>Polícia e Órgãos Estaduais (Pernambuco)</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Canais Municipais:</strong> <br><strong>Proteção Animal de Olinda:</strong><br><strong>Telefone:</strong> (81) 99418-1728.). <br><strong>Grupamento Ambiental (GACO):</strong> <br><strong>Telefone:</strong>• (81) 99204-3649 (ligação e WhatsApp). <br><br><strong>Polícia e Órgãos Estaduais:</strong> <br><strong>Delegacia de Polícia do Meio Ambiente (Depoma):</strong> <br><strong>WhatsApp:</strong> (81) 99488-7366. <br><strong>Polícia Militar:</strong> <br><strong>Telefone:</strong>190. <br><strong>Disque Denúncia Pernambuco:</strong> <br><strong>Telefone:</strong> 181. <br><strong>Ouvidoria da Secretaria de Defesa Social:</strong> <br><strong>Telefone:</strong> 0800 081 5001 <br><strong>WhatsApp:</strong> (81) 99488-3455<br> <strong>Portal:</strong> <a href='https://www.denunciainterativa.sds.pe.gov.br/teleatendimento_DenunciaInterativa/' target='_blank'> Ouvidoria da SDS-PE.</a>.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "instituicoesOlinda"
        }
      ]
    },
    "instituicoesRecife": {
      "msg": "Qual o tipo de denúncia que você deseja fazer em Recife?",
      "opcoes": [
        {
          "texto": "Denúncia de poluição",
          "vai": "poluicao"
        },
        {
          "texto": "Denúncia de desmatamento",
          "vai": "desmatamento"
        },
        {
          "texto": "Denúncia de descarte irregular",
          "vai": "descarte"
        },
        {
          "texto": "Denúncia de maus tratos a animais",
          "vai": "mausTratos"
        },
        {
          "texto": "Voltar",
          "vai": "inicio"
        }
      ]
    },
    "poluicao": {
      "msg": "Qual o tipo de poluição que você deseja denunciar?",
      "opcoes": [
        {
          "texto": "Poluição do ar",
          "vai": "ar"
        },
        {
          "texto": "Poluição da água",
          "vai": "agua"
        },
        {
          "texto": "Voltar",
          "vai": "instituicoesRecife"
        }
      ]
    },
    "ar": {
      "msg": "Qual tipo de poluição do ar?",
      "opcoes": [
        {
          "texto": "Queimadas urbanas",
          "vai": "urbanas"
        },
        {
          "texto": "Emissões industriais",
          "vai": "industriais"
        },
        {
          "texto": "Voltar",
          "vai": "poluicao"
        }
      ]
    },
    "urbanas": {
      "msg": "Para denunciar queimadas urbanas em Recife, você pode entrar em contato com <strong>canais da Prefeitura do Recife</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Prefeitura do Recife (fiscalização municipal):</strong> <br><strong>Telefone:</strong> 0800-720-4444 (segunda a sexta, das 8h às 13h e das 14h às 17h — anote o protocolo) <br><strong>E-mail:</strong> fiscalizacaomeioambiente@recife.pe.gov.br (envie descrição detalhada e fotos, se possível).",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "ar"
        }
      ]
    },
    "industriais": {
      "msg": "Para denunciar emissões industriais em Recife, você pode entrar em contato com a <strong>CPRH — Agência Estadual de Meio Ambiente</strong>.<br> <br> Aqui estão os detalhes: <br><strong>Ouvidoria Ambiental da CPRH:</strong> <br><strong>Telefone:</strong> (81) 3182-8923 (atendimento das 8h às 12h e das 13h às 17h). <br><strong>E-mail:</strong> ouvidoriaambiental@cprh.pe.gov.br. <br><strong>Internet:</strong> formulário online no <a href='https://www2.cprh.pe.gov.br/' target='_blank'>portal da CPRH</a>",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "ar"
        }
      ]
    },
    "agua": {
      "msg": "Qual tipo da denúncia?",
      "opcoes": [
        {
          "texto": "Esgoto a céu aberto",
          "vai": "esgotoCeu"
        },
        {
          "texto": "Poluição em Rios, Lagos ou Praias",
          "vai": "poluicaoLagos"
        },
        {
          "texto": "Voltar",
          "vai": "poluicao"
        }
      ]
    },
    "esgotoCeu": {
      "msg": "Para denunciar esgoto a céu aberto em Recife, você pode entrar em contato com os <strong>canais da Compesa, da Prefeitura do Recife ou da CPRH</strong>.<br><br> Aqui estão os detalhes: <br><strong>Rede de esgoto / vazamentos (Compesa):</strong> <br><strong>Telefone:</strong> 0800 081 0195 (atendimento da Compesa) <br><br><strong>Áreas não cobertas pela Compesa (Secretaria de Saneamento do Recife – SESAN):</strong> <br><strong>Solicitação pelo portal:</strong> <a href='https://conecta.recife.pe.gov.br/servico/362' target='_blank'>Conecta Recife</a> <br><br><strong>CPRH:</strong> <a href='https://www2.cprh.pe.gov.br/ouvidoria-ambiental-2/' target='_blank'>Ouvidoria Ambiental da CPRH</a> <br><strong>Telefone:</strong> (81) 3182-8923<br><strong>E-mail:</strong><br>ouvidoriaambiental@cprh.pe.gov.br.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "agua"
        }
      ]
    },
    "poluicaoLagos": {
      "msg": "Para denunciar poluição em rios, lagos ou praias em Recife, você pode entrar em contato com a <strong>Prefeitura do Recife</strong> ou com a <strong>CPRH — Agência Estadual de Meio Ambiente</strong>.<br> <br> Aqui estão os detalhes: <br><strong>Prefeitura do Recife:</strong> <br><strong>Telefone:</strong> 0800-720-4444 ou (81) 3355-5809 (segunda a sexta, das 8h às 13h e das 14h às 17h). Anote o número de protocolo. <br><strong>E-mail:</strong> fiscalizacaomeioambiente@recife.pe.gov.br. <br><strong>Portal:</strong> <a href='https://conecta.recife.pe.gov.br/servico/362' target='_blank'>Portal de Serviços do Recife</a> <br><strong>Ouvidoria Geral do Recife:</strong><br><strong>Telefone:</strong> 0800-281-0040. <br><br><strong>CPRH — Agência Estadual de Meio Ambiente:</strong> <br><strong>Ouvidoria / Denúncias:</strong><br>(81) 3182-8923 ou ouvidoriaambiental@cprh.pe.gov.br.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "agua"
        }
      ]
    },
    "desmatamento": {
      "msg": "Qual o tipo de desmatamento que você deseja denunciar?",
      "opcoes": [
        {
          "texto": "Municipal",
          "vai": "dMunicipal"
        },
        {
          "texto": "Áreas de preservação",
          "vai": "dPreservacao"
        },
        {
          "texto": "Flagante/Urgência",
          "vai": "dUrgente"
        },
        {
          "texto": "Voltar",
          "vai": "instituicoesRecife"
        }
      ]
    },
    "dMunicipal": {
      "msg": "Para denunciar desmatamento municipal em Recife, você pode entrar em contato com <strong>canais da Prefeitura do Recife</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Prefeitura do Recife (fiscalização municipal):</strong> <br><strong>Telefone:</strong> 0800-720-4444 ou (81) 3355-5809 (segunda a sexta, das 8h às 13h e das 14h às 17h — anote o protocolo) <br><strong>E-mail:</strong> fiscalizacaomeioambiente@recife.pe.gov.br (envie descrição detalhada e fotos, se possível).",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "desmatamento"
        }
      ]
    },
    "dPreservacao": {
      "msg": "Para denunciar desmatamento em áreas de preservação em Recife, você pode entrar em contato com a <strong>CPRH — Agência Estadual de Meio Ambiente</strong>.<br> <br> Aqui estão os detalhes: <br><strong>Ouvidoria Ambiental da CPRH:</strong> <br><strong>Telefone:</strong> (81) 3182-8923 (atendimento das 8h às 12h e das 13h às 17h). <br><strong>E-mail:</strong> ouvidoriaambiental@cprh.pe.gov.br. <br><strong>Internet:</strong> formulário online no <a href='https://www2.cprh.pe.gov.br/' target='_blank'>portal da CPRH</a>",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "desmatamento"
        }
      ]
    },
    "dUrgente": {
      "msg": "Para denunciar desmatamento flagrante ou em situação de urgência em Recife, você pode entrar em contato com a <strong> CIPOMA</strong>, <strong>DEPOMA</strong> e o <strong>Disque Denúncia</strong>. <br> <br> Aqui estão os detalhes: <br><strong>CIPOMA (Polícia Militar Ambiental):</strong> <br><strong>Telefone:</strong> (81) 3181-1700 ou 190 (funciona 24 horas, todos os dias). <br><strong>DEPOMA (Delegacia de Polícia do Meio Ambiente):</strong> <br><strong>Telefone:</strong> (81) 3184-7119. <br><strong>Disque Denúncia:</strong> <br><strong>Telefone:</strong> 181 (atendimento anônimo).",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "desmatamento"
        }
      ]
    },
    "descarte": {
      "msg": "Qual o tipo de descarte irregular que você deseja denunciar?",
      "opcoes": [
        {
          "texto": "Descarte de resíduos sólidos",
          "vai": "dResiduos"
        },
        {
          "texto": "Descarte de produtos químicos",
          "vai": "dQuimicos"
        },
        {
          "texto": "Voltar",
          "vai": "inicio"
        }
      ]
    },
    "dResiduos": {
      "msg": "Para denunciar descarte irregular de resíduos sólidos em Recife, você pode entrar em contato com <strong>canais oficiais da Prefeitura e órgãos ambientais</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Fiscalização Ambiental:</strong> <br><strong>Telefone:</strong> 0800-720-4444 (segunda a sexta, das 8h às 13h e das 14h às 17h) <br><strong>E-mail:</strong><br>fiscalizacaomeioambiente@recife.pe.gov.br. <br><br><strong>Ouvidoria Geral do Recife:</strong> <br><strong>Telefone:</strong> 0800-281-0040 (atendimento de segunda a sexta, das 8h às 13h e das 14h às 17h) <br><strong>E-mail:</strong>ouvidoria@recife.pe.gov.br <br><br> <strong>Limpeza Urbana e Coleta (Emlurb / Conecta Recife):</strong> <br><strong>Telefone:</strong> 156.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "descarte"
        }
      ]
    },
    "dQuimicos": {
      "msg": "Para denunciar descarte irregular de produtos químicos em Recife, você pode entrar com a <strong>Fiscalização Ambiental da Prefeitura do Recife</strong> ou com a <strong>Agência Estadual de Meio Ambiente – CPRH.</strong> <br> <br> Aqui estão os detalhes: <br><strong>Fiscalização Ambiental da Prefeitura do Recife:</strong> <br><strong>Telefone:</strong> 0800-720-4444 <br><strong>CPRH:</strong><br><strong>Telefone:</strong> (81) 3182-8923",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "descarte"
        }
      ]
    },
    "mausTratos": {
      "msg": "Para denunciar maus tratos a animais em Recife, você pode entrar em contato com a <strong>Polícia Militar</strong> ou com a <strong>Delegacia de Polícia do Meio Ambiente (DEPOMA)</strong>. <br> <br> Aqui estão os detalhes: <br><strong>Polícia Militar:</strong> <br><strong>Telefone:</strong> 190.<br><strong>DEPOMA:</strong> <br><strong>Telefone:</strong> (81) 3184-7119. <br><strong>WhatsApp:</strong> (81) 99488-7366.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "instituicoesRecife"
        }
      ]
    },
    "descarteLocais": {
      "msg": "Locais de descarte correto em Olinda ou Recife?",
      "opcoes": [
        {
          "texto": "Olinda",
          "vai": "locaisOlinda"
        },
        {
          "texto": "Recife",
          "vai": "locaisRecife"
        }
      ]
    },
    "locaisOlinda": {
      "msg": "Escolha o tipo de descarte correto que você deseja saber em Olinda:",
      "opcoes": [
        {
          "texto": "Resíduos sólidos",
          "vai": "locaisResiduosOlinda"
        },
        {
          "texto": "Lixo eletrônico",
          "vai": "locaisEletronicosOlinda"
        },
        {
          "texto": "Voltar",
          "vai": "descarteLocais"
        }
      ]
    },
    "locaisResiduosOlinda": {
      "msg": "<strong>Para descarte correto de resíduos sólidos em Olinda.</strong><br><br><strong>COOCENCIPE (Cooperativa de Catadores de Materiais Recicláveis)</strong><br><strong>Endereço:</strong><br><a href='https://www.google.com/maps/place/COOCENCIPE/@-7.9695617,-34.8447599,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab3d75c73151c3:0xcfc18409ba0074d6!8m2!3d-7.9695617!4d-34.8447599!16s%2Fg%2F11dd_lc96k?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'>R. Escritor Ramos de Almeida, 568 (Av. da Integração), Jardim Atlântico, Olinda - PE.</a><br><strong>Horário:</strong><br>Segunda a quinta, das 7h às 17h; sexta, das 7h às 16h.<br><strong>O que recebe:</strong> materiais recicláveis secos (papel, papelão, plástico, vidro, metais) e outros itens sólidos conforme triagem. <br><br><br><strong>Planeta Limpo Recicláveis</strong><br><strong>Endereço:</strong><br><a href='https://www.google.com/maps/place/Planeta+Limpo+Recicl%C3%A1veis/@-8.023123,-34.8623564,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab229fde953fbb:0xff0a735d98fa9d49!8m2!3d-8.023123!4d-34.8623564!16s%2Fg%2F11b6j4znnl?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> Av. Pan Nordestina, 2000, Santa Tereza, Olinda - PE.</a><br><strong>Horário:</strong><br>Segunda a quinta, das 7h às 17h; sexta, das 7h às 16h.<br><strong>O que recebe:</strong> papéis, papelão, plásticos, alumínio e metais (também atua com coleta e destruição de documentos).",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "locaisOlinda"
        }
      ]
    },
    "locaisEletronicosOlinda": {
      "msg": "<strong>Para descarte correto de lixo eletrônico em Olinda.</strong><br><br><strong>COOCENCIPE (Cooperativa de Catadores de Materiais Recicláveis)</strong><br><strong>Endereço:</strong><br><a href='https://www.google.com/maps/place/COOCENCIPE/@-7.9695617,-34.8447599,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab3d75c73151c3:0xcfc18409ba0074d6!8m2!3d-7.9695617!4d-34.8447599!16s%2Fg%2F11dd_lc96k?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'>R. Escritor Ramos de Almeida, 568 (Av. da Integração), Jardim Atlântico, Olinda - PE.</a><br><strong>Horário:</strong><br>Segunda a quinta, das 7h às 17h; sexta, das 7h às 16h.<br><strong>O que recebe:</strong> equipamentos eletrônicos e eletrônicos (como computadores, celulares, televisores) e outros itens conforme triagem.<br><br><br><strong>Patteo Olinda Shopping</strong><br><strong>Endereço:</strong><br><a href='https://www.google.com/maps/place/Patteo+Olinda+Shopping/@-7.9935404,-34.8402851,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab3d477f1b3d83:0x9af8293ed7b76e28!8m2!3d-7.9935404!4d-34.8402851!16s%2Fg%2F11ddx1zcv5?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> R. Carmelita Muniz de Araújo, 225 – Casa Caiada, Olinda - PE.</a><br><strong>Horário:</strong><br>Segunda a quinta, das 7h às 17h; sexta, das 7h às 16h.<br><strong>Detalhes:</strong><br>Conta com Ponto de Entrega Voluntária (PEV) em parceria com a Green Eletron e a Reeecicle para eletroeletrônicos de pequeno e médio porte (celulares, tablets, notebooks, cabos, fones, carregadores, impressoras e pilhas).<br><strong>Horário:</strong> seg. a sáb. das 9h às 22h; dom. das 12h às 21h.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "locaisOlinda"
        }
      ]
    },
    "locaisRecife": {
      "msg": "Escolha o tipo de descarte correto que você deseja saber em Recife:",
      "opcoes": [
        {
          "texto": "Resíduos sólidos",
          "vai": "locaisResiduosRecife"
        },
        {
          "texto": "Lixo eletrônico",
          "vai": "locaisEletronicosRecife"
        },
        {
          "texto": "Voltar",
          "vai": "descarteLocais"
        }
      ]
    },
    "locaisResiduosRecife": {
      "msg": "Qual tipo de resíduos sólidos você deseja saber sobre descarte correto em Recife?",
      "opcoes": [
        {
          "texto": "Entulho, móveis velhos e poda",
          "vai": "entulhoMovelPoda"
        },
        {
          "texto": "Recicláveis",
          "vai": "residuosReciclaveis"
        },
        {
          "texto": "Voltar",
          "vai": "locaisRecife"
        }
      ]
    },
    "entulhoMovelPoda": {
      "msg": "<strong>Para descarte correto de entulho, móveis velhos e poda em Recife.</strong><br><br><strong>Ecoestações</strong><br><strong>Ecoestação do Arruda:</strong><br><a href='https://www.google.com/maps/place/Ecoesta%C3%A7%C3%A3o+do+Arruda/@-8.0203258,-34.8744625,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab1812b4116d71:0x9feab2064085b27c!8m2!3d-8.0203258!4d-34.8744625!16s%2Fg%2F11cs3k5zh_?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> R. Farias Neves, 954–1002 – Arruda</a><br><strong>Ecoestação Campo Grande:</strong><br><a href='https://www.google.com/maps?sca_esv=05d86162006fbb5f&mstk=AUtExfCd90dFm4tyV0MY4M9B5F0UYbk5FndCZksCdL-iHOUS60mOJpmkmAHZVXMaCJxrldBUQ45fBdaBH3ZDQEc6Ehk71hosypP5WD6bzzFI2j4tvWHX8KtdAWZBwgPGIr6jxRMKue4ASqg6HFL6pOpBOcfjjrbokYw&hl=pt-PT&pvq=Cg0vZy8xMWRkeGNmbjBnSjBsb2NhaXMgZGUgZGVzY2FydGUgZGUgcmVzaWR1b3Mgc29saWRvcyBlbSByZWNpZmWAAQGQAQE&fvr=1&vet=10CAAQoqAOahcKEwiQ4dLnrK6YAxUAAAAAHQAAAAAQGQ..i&cs=1&um=1&ie=UTF-8&fb=1&gl=br&sa=X&ftid=0x7ab1889f0a6594d:0x3e51cec20aa8c4b1' target='_blank'> Av. Gov. Agamenon Magalhães, 4130 – Santo Amaro</a><br><strong>Ecoestação Torre:</strong><br><a href='https://www.google.com/maps/place/Ecoesta%C3%A7%C3%A3o+Torre/@-8.0441412,-34.9162992,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab197466ef02c7:0x81e6151e06d6f883!8m2!3d-8.0441412!4d-34.9162992!16s%2Fg%2F11jp0by2g0?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> R. Ciclovia República da Argélia, 10 – Iputinga</a><br><strong>Ecoestação Torrões:</strong> <br><a href='https://www.google.com/maps/place/Ecoesta%C3%A7%C3%A3o+-+Torr%C3%B5es/@-8.0578859,-34.935526,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab194447fa10a9:0x267d962fdb6bff59!8m2!3d-8.0578859!4d-34.935526!16s%2Fg%2F11cmygbf6c?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> R. Maestro Jones Johnsson, 1001 – Torrões</a>.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "locaisResiduosRecife"
        }
      ]
    },
    "residuosReciclaveis": {
      "msg": "<strong>Para descarte correto de resíduos recicláveis em Recife.</strong><br><br><strong>Pontos de Entrega Voluntária (PEVs)</strong><br><strong>Cooperativa Palha de Arroz:</strong><br><a href='https://www.google.com/maps/place/Cooperativa+Ecovida+Palha+de+Arroz/@-8.0204692,-34.8743013,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab1812b3d33713:0x423e293db86bc2!8m2!3d-8.0204692!4d-34.8743013!16s%2Fg%2F11cs3k9k6q?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> Av. Prof. José dos Anjos, s/n – Arruda</a><br><strong>Cooperativa de Reciclagem da Torre:</strong><br><a href='https://www.google.com/maps/place/Cooperativa+de+Reciclagem+da+Torre/@-8.0443698,-34.9129159,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab192bc3ce93a3:0xb49ea4b8487cda30!8m2!3d-8.0443698!4d-34.9129159!16s%2Fg%2F11qpshbsj5?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> R. Eliezer Olímpio de Moura, 100 A – Torre</a> <br><strong>Coopagres:</strong><br><a href='https://www.google.com/maps/place/COOPAGRES+-+Cooperativa+de+Trabalho+de+Catadores+de+Res%C3%ADduos+S%C3%B3lidos+Recicl%C3%A1veis/@-8.0719839,-34.8865662,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab190063184093:0x424eeccca47c9e72!8m2!3d-8.0719839!4d-34.8865662!16s%2Fg%2F11w4qfhpvf?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'>Travessa do Gusmão, 178 – São José</a>.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "locaisResiduosRecife"
        }
      ]
    },
    "locaisEletronicosRecife": {
      "msg": "<strong>Para descarte correto de lixo eletrônico em Recife.</strong><br><br><strong>Pontos de coleta:</strong><br><br><strong>EletroDescarte Ambiental:</strong><br><strong>Funcionamento:</strong><br> segunda a sexta (7h às 18h) e sábado (7h às 13h).<br><strong>Telefone:</strong> (81) 98879-3242. <br><a href='https://www.google.com/maps/place/EletroDescarte+Ambiental/@-8.0279164,-34.876273,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab1900c9cbfdb9:0xe06a377f88af15c0!8m2!3d-8.0279164!4d-34.876273!16s%2Fg%2F11ycy_b5yz?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'> Rua Lauro de Souza, 44, Campo Grande</a><br><strong>REEECicle:</strong><br><strong>Funcionamento:</strong> segunda a sexta (7h às 12h e 13h às 18h).<br> <strong>Telefone/WhatsApp:</strong><br> (81) 99833-8771 / (81) 99521-8500<br><a href='https://www.google.com/maps/place/REEECicle/@-8.037639,-34.9424679,17z/data=!3m1!4b1!4m6!3m5!1s0x7ab1936f9fb79bf:0x5e99941d49f7d352!8m2!3d-8.037639!4d-34.9424679!16s%2Fg%2F11fmp97jzw?hl=pt-PT&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' target='_blank'>Rua Prof. Mussa Hazin, 108, Iputinga.</a> <br><strong>Shopping RioMar Recife:</strong><br><a href='https://www.google.com/maps?sca_esv=05d86162006fbb5f&mstk=AUtExfCstGTKl9ycKJ2i7K0GyLTxyrsjYmw36ORxeowueXKpKprUkSKCh75jn6PMjbOM7ZFPMDp60XARPb41YEHfxb02OKmSTPnN-_vwVA3l_pjh3sSdPiC_-InAyeQzGL4DCax2nIGI-O6Yx7DKy-UfCA7UO6_2Sw8&hl=pt-PT&pvq=CgwvZy8xMWtzZ2QxeTBKLGxvY2FpcyBkZSBkZXNjYXJ0ZSBkZSBsaXhvIGVsZXRyb25pY28gcmVjaWZlgAEBkAEB&fvr=1&vet=10CAAQoqAOahcKEwjQtNX10K6YAxUAAAAAHQAAAAAQIA..i&cs=1&um=1&ie=UTF-8&fb=1&gl=br&sa=X&ftid=0x7ab1f3bec607c45:0xf9b44be61a236c4d' target='_blank'> Av. República do Líbano, 251 - Pina, Recife</a>.",
      "opcoes": [
        {
          "texto": "Voltar",
          "vai": "locaisRecife"
        }
      ]
    }
  };

  /* Opção extra de integração com o site: leva para a outra metade do projeto. */
  const noComparador = /comparador\.html$/.test(location.pathname);
  FLUXO.inicio.opcoes.push(noComparador
    ? { texto: "Ver metodologia e fontes dos dados", href: "index.html#metodologia" }
    : { texto: "Abrir o comparador de municípios", href: "comparador.html" });

  /* Atalho para o começo em toda tela que ainda não tem um caminho direto até lá. */
  for (const [id, no] of Object.entries(FLUXO)) {
    if (id !== "inicio" && !no.opcoes.some(o => o.vai === "inicio")) {
      no.opcoes.push({ texto: "Voltar ao início", vai: "inicio", atalho: true });
    }
  }

  const ATRASO_RESPOSTA = 400; /* ms entre a escolha do usuário e a resposta do Verdinho */
  const CHAVE = "cv-chat-v1";  /* sessionStorage: conversa mantida enquanto a aba estiver aberta */
  const MAX_EVENTOS = 60;
  const MAX_RESULTADOS = 6;

  /* ---------- índice da busca ----------
     Cada resposta final (tela só com "Voltar") ganha o caminho que leva até ela, por exemplo
     "Recife › Poluição da água › Esgoto a céu aberto", e a busca procura nesse caminho e no texto. */
  const ehVoltar = o => o.texto === "Voltar" || o.atalho;
  const trilha = { inicio: [] };
  const fila = ["inicio"];
  while (fila.length) {
    const id = fila.shift();
    for (const o of FLUXO[id].opcoes) {
      if (!o.vai || ehVoltar(o) || trilha[o.vai]) continue;
      trilha[o.vai] = [...trilha[id], o.texto];
      fila.push(o.vai);
    }
  }
  /* Palavras que as pessoas costumam digitar e que não aparecem nos textos. Só alimentam a busca. */
  const PALAVRAS = {
    queimadasUrbana: "fogo fumaca incendio queima lixo", urbanas: "fogo fumaca incendio queima lixo",
    emissoesIndustriais: "fabrica industria chamine fumaca gases cheiro ar", industriais: "fabrica industria chamine fumaca gases cheiro ar",
    esgoto: "saneamento fossa cano vazamento rua", esgotoCeu: "saneamento fossa cano vazamento rua",
    poluicaoRios: "praia mar mare lagoa canal rio agua", poluicaoLagos: "praia mar mare lagoa canal rio agua",
    municipal: "arvore corte mata derrubada poda", dMunicipal: "arvore corte mata derrubada poda",
    preservacao: "arvore corte mata mangue derrubada apa reserva", dPreservacao: "arvore corte mata mangue derrubada apa reserva",
    urgente: "flagrante policia emergencia agora corte arvore", dUrgente: "flagrante policia emergencia agora corte arvore",
    residuos: "lixo entulho terreno baldio sujeira", dResiduos: "lixo entulho terreno baldio sujeira",
    quimicos: "oleo tinta veneno solvente produto quimico", dQuimicos: "oleo tinta veneno solvente produto quimico",
    denunciaMausTratos: "cachorro gato cao animal abandono maltrato", mausTratos: "cachorro gato cao animal abandono maltrato",
    locaisResiduosOlinda: "lixo reciclagem reciclar papel plastico vidro metal cooperativa catador",
    residuosReciclaveis: "lixo reciclagem reciclar papel plastico vidro metal cooperativa catador coleta seletiva",
    entulhoMovelPoda: "entulho obra movel sofa geladeira colchao poda galho ecoestacao lixo grande",
    locaisEletronicosOlinda: "celular computador televisao tv pilha bateria eletroeletronico carregador notebook",
    locaisEletronicosRecife: "celular computador televisao tv pilha bateria eletroeletronico carregador notebook"
  };
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const textoPuro = html => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent; };
  const INDICE = Object.keys(trilha)
    .filter(id => id !== "inicio" && FLUXO[id].opcoes.every(o => ehVoltar(o) || o.href))
    .map(id => {
      const t = trilha[id];
      return { id, rotulo: t[t.length - 1], caminho: t.slice(0, -1).join(" › "),
               titulo: norm(t.join(" ")), corpo: norm(textoPuro(FLUXO[id].msg) + " " + (PALAVRAS[id] || "")) };
    });
  const IGNORAR = new Set(["de", "da", "do", "das", "dos", "em", "no", "na", "e", "a", "o", "as", "os", "um", "ou", "para", "com", "por"]);

  function buscar(consulta) {
    const termos = norm(consulta).split(/\s+/).map(t => t.replace(/[^a-z0-9]/g, "")).filter(t => t.length >= 2 && !IGNORAR.has(t));
    if (!termos.length) return null;
    /* Começo de palavra, aceitando plural: "pilhas" acha "pilha" e "celulares" acha "celular". */
    const raiz = t => t.length > 5 && t.endsWith("es") ? t.slice(0, -2) : t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t;
    const res = termos.map(t => new RegExp("(?:^|[^a-z0-9])(?:" + t + "|" + raiz(t) + ")"));
    return INDICE
      .map(it => {
        let pontos = 0;
        for (const r of res) {
          if (r.test(it.titulo)) pontos += 3;
          else if (r.test(it.corpo)) pontos += 1;
          else return null;
        }
        return { it, pontos };
      })
      .filter(Boolean)
      .sort((a, b) => b.pontos - a.pontos)
      .slice(0, MAX_RESULTADOS)
      .map(x => x.it);
  }

  /* ---------- telefones e e-mails clicáveis ---------- */
  const RE_CONTATO = /(\(\d{2}\)\s?\d{4,5}-\d{4})|(0800[\s-]\d{3}[\s-]\d{4})|([A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)|(^|[^\w(])(190|181|156)(?![\w-])/g;

  function linkificar(raiz) {
    const andador = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    const nos = [];
    while (andador.nextNode()) {
      const n = andador.currentNode;
      if (!n.parentElement.closest("a")) nos.push(n);
    }
    for (const no of nos) {
      const t = no.nodeValue;
      RE_CONTATO.lastIndex = 0;
      let ultimo = 0, m, frag = null;
      while ((m = RE_CONTATO.exec(t))) {
        let ini = m.index;
        const fim = RE_CONTATO.lastIndex;
        let href;
        if (m[5]) { ini += m[4].length; href = "tel:" + m[5]; }
        else if (m[3]) href = "mailto:" + m[3];
        else href = "tel:" + (m[1] || m[2]).replace(/\D/g, "");
        frag = frag || document.createDocumentFragment();
        frag.append(t.slice(ultimo, ini));
        const a = criar("a", "cv-contato", { href });
        a.textContent = t.slice(ini, fim);
        frag.append(a);
        ultimo = fim;
      }
      if (frag) { frag.append(t.slice(ultimo)); no.replaceWith(frag); }
    }
  }

  /* ---------- montagem da interface ---------- */
  function criar(tag, classe, atributos = {}) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    for (const [k, v] of Object.entries(atributos)) el.setAttribute(k, v);
    return el;
  }

  const raiz = criar("div", "cv-chat");

  const toggle = criar("button", "cv-chat-toggle", {
    type: "button", "aria-expanded": "false", "aria-controls": "cv-chat-box", "aria-haspopup": "dialog"
  });
  toggle.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 5h16v11H9l-5 4Z"/><path d="M8.5 9.5h7M8.5 12.5h4"/></svg>' +
    '<span class="cv-chat-toggle-label">Verdinho</span>';
  toggle.setAttribute("aria-label", "Abrir o assistente virtual Verdinho");

  const caixa = criar("section", "cv-chat-box", {
    id: "cv-chat-box", role: "dialog", "aria-labelledby": "cv-chat-title"
  });
  caixa.hidden = true;

  const cabecalho = criar("div", "cv-chat-head");
  const titulo = criar("h2", "cv-chat-title", { id: "cv-chat-title" });
  titulo.textContent = "Verdinho";
  const acoes = criar("div", "cv-chat-actions");
  const recomecarBtn = criar("button", "cv-chat-btn", { type: "button", "aria-label": "Recomeçar a conversa", title: "Recomeçar a conversa" });
  recomecarBtn.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/></svg>';
  const fechar = criar("button", "cv-chat-btn cv-chat-close", { type: "button", "aria-label": "Fechar o assistente" });
  fechar.innerHTML = '<span aria-hidden="true">×</span>';
  acoes.append(recomecarBtn, fechar);
  cabecalho.append(titulo, acoes);

  const msgs = criar("div", "cv-chat-msgs", {
    role: "log", "aria-live": "polite", "aria-relevant": "additions", "aria-label": "Conversa com o Verdinho"
  });

  const busca = criar("form", "cv-chat-search", { role: "search" });
  const campo = criar("input", "cv-chat-input", {
    type: "search", autocomplete: "off", maxlength: "60", enterkeyhint: "search",
    "aria-label": "Buscar um assunto", placeholder: "Buscar: esgoto, pilhas, queimada…"
  });
  busca.append(campo);

  const opts = criar("div", "cv-chat-opts", { role: "group", "aria-label": "Opções de resposta" });
  const status = criar("div", "cv-sr", { role: "status" });

  caixa.append(cabecalho, msgs, busca, opts, status);
  raiz.append(caixa, toggle);

  /* ---------- estado ---------- */
  let eventos = [];   /* histórico: { b: idDoNó } (Verdinho) ou { u: texto } (usuário) */
  let atual = null;   /* nó cujas opções estão na tela */
  let timer = null;
  let digitandoEl = null;

  function salvar() {
    if (eventos.length > MAX_EVENTOS) eventos.splice(0, eventos.length - MAX_EVENTOS);
    try { sessionStorage.setItem(CHAVE, JSON.stringify({ aberto: !caixa.hidden, eventos })); } catch (_) { /* sem armazenamento */ }
  }

  /* ---------- conversa ---------- */
  function addMsg(conteudo, tipo) {
    const el = criar("div", "cv-msg cv-msg-" + tipo);
    const quem = criar("span", "cv-sr");
    quem.textContent = tipo === "bot" ? "Verdinho: " : "Você: ";
    el.append(quem);
    if (tipo === "bot") {
      const corpo = criar("div", "cv-msg-body");
      corpo.innerHTML = conteudo; /* HTML escrito em FLUXO, nunca vindo do usuário */
      linkificar(corpo);
      corpo.querySelectorAll('a[target="_blank"]').forEach(a => {
        a.rel = "noopener noreferrer";
        const aviso = criar("span", "cv-sr");
        aviso.textContent = " (abre em nova aba)";
        a.append(aviso);
      });
      el.append(corpo);
    } else {
      el.append(document.createTextNode(conteudo));
    }
    msgs.append(el);
    /* Resposta longa: mostra o começo dela. Mensagem do usuário: vai para o fim. */
    msgs.scrollTop = tipo === "bot" ? Math.max(0, el.offsetTop - 8) : msgs.scrollHeight;
  }

  function rolarParaUltimaResposta() {
    const bots = msgs.querySelectorAll(".cv-msg-bot:not(.cv-typing)");
    const ultimo = bots[bots.length - 1];
    if (ultimo) msgs.scrollTop = Math.max(0, ultimo.offsetTop - 8);
  }

  function digitando(ligar) {
    if (ligar && !digitandoEl) {
      digitandoEl = criar("div", "cv-msg cv-msg-bot cv-typing", { "aria-hidden": "true" });
      digitandoEl.innerHTML = "<span></span><span></span><span></span>";
      msgs.append(digitandoEl);
      msgs.scrollTop = msgs.scrollHeight;
    } else if (!ligar && digitandoEl) {
      digitandoEl.remove();
      digitandoEl = null;
    }
  }

  function primeiroControle() { return opts.querySelector("button, a"); }

  function renderOpcoes(id) {
    opts.replaceChildren();
    opts.setAttribute("aria-label", "Opções de resposta");
    for (const o of FLUXO[id].opcoes) {
      if (o.href) {
        const a = criar("a", "cv-opt", { href: o.href });
        a.textContent = o.texto;
        opts.append(a);
        continue;
      }
      const classe = "cv-opt" + (o.atalho ? " cv-opt-home" : o.texto === "Voltar" ? " cv-opt-back" : "");
      const b = criar("button", classe, { type: "button" });
      b.textContent = o.texto;
      b.addEventListener("click", () => escolher(o.texto, o.vai));
      opts.append(b);
    }
  }

  /* O usuário escolheu algo: mostra a escolha dele, o "digitando" e depois a resposta. */
  function escolher(texto, idDestino) {
    addMsg(texto, "user");
    eventos.push({ u: texto });
    opts.replaceChildren();
    campo.value = "";
    status.textContent = "";
    digitando(true);
    salvar();
    clearTimeout(timer);
    timer = setTimeout(() => mostrar(idDestino), ATRASO_RESPOSTA);
  }

  function mostrar(id, focar = true) {
    const no = FLUXO[id];
    if (!no) {
      console.error('Tela não encontrada no fluxo: "' + id + '"');
      if (id !== "inicio") mostrar("inicio", focar);
      return;
    }
    digitando(false);
    atual = id;
    addMsg(no.msg, "bot");
    eventos.push({ b: id });
    renderOpcoes(id);
    salvar();
    if (focar) {
      const primeiro = primeiroControle();
      if (primeiro) primeiro.focus({ preventScroll: true });
    }
  }

  function recomecar() {
    clearTimeout(timer);
    digitando(false);
    msgs.replaceChildren();
    eventos = [];
    atual = null;
    campo.value = "";
    status.textContent = "";
    mostrar("inicio");
  }

  /* ---------- busca ---------- */
  function atualizarBusca() {
    const consulta = campo.value.trim();
    const achados = consulta ? buscar(consulta) : null;
    if (achados === null) { /* campo vazio ou curto demais: volta às opções da tela */
      if (atual && !opts.querySelector(".cv-opt:not(.cv-result)")) renderOpcoes(atual);
      status.textContent = "";
      return;
    }
    opts.replaceChildren();
    opts.setAttribute("aria-label", "Resultados da busca");
    if (!achados.length) {
      const p = criar("p", "cv-chat-empty");
      p.textContent = "Não encontrei esse assunto. Tente outra palavra, como “esgoto”, “pilhas” ou “queimada”.";
      opts.append(p);
      status.textContent = "Nenhum resultado.";
      return;
    }
    for (const it of achados) {
      const b = criar("button", "cv-opt cv-result", { type: "button" });
      const t = criar("span", "cv-result-t"); t.textContent = it.rotulo;
      const c = criar("span", "cv-result-p"); c.textContent = it.caminho;
      b.append(t, c);
      b.addEventListener("click", () => escolher("Busca: " + consulta, it.id));
      opts.append(b);
    }
    status.textContent = achados.length + (achados.length === 1 ? " resultado." : " resultados.");
  }

  campo.addEventListener("input", atualizarBusca);
  busca.addEventListener("submit", e => {
    e.preventDefault();
    const primeiro = opts.querySelector(".cv-result");
    if (primeiro) primeiro.click();
  });
  campo.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") {
      const primeiro = primeiroControle();
      if (primeiro) { e.preventDefault(); primeiro.focus(); }
    }
  });

  /* ---------- abrir e fechar ---------- */
  function definir(abrir, focar = true) {
    caixa.hidden = !abrir;
    toggle.setAttribute("aria-expanded", String(abrir));
    toggle.setAttribute("aria-label", abrir ? "Fechar o assistente virtual Verdinho" : "Abrir o assistente virtual Verdinho");
    if (abrir) {
      if (msgs.children.length === 0) mostrar("inicio", focar);
      else {
        rolarParaUltimaResposta();
        if (focar) (primeiroControle() || fechar).focus({ preventScroll: true });
      }
    } else if (focar) {
      toggle.focus();
    }
    salvar();
  }

  toggle.addEventListener("click", () => definir(caixa.hidden));
  fechar.addEventListener("click", () => definir(false));
  recomecarBtn.addEventListener("click", recomecar);
  caixa.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    e.stopPropagation();
    if (e.target === campo && campo.value) { campo.value = ""; atualizarBusca(); return; } /* 1º Esc limpa a busca */
    definir(false);
  });

  /* ---------- conversa mantida ao trocar de página ---------- */
  function restaurar() {
    let salvo = null;
    try { salvo = JSON.parse(sessionStorage.getItem(CHAVE)); } catch (_) { /* ignora */ }
    if (!salvo || !Array.isArray(salvo.eventos)) return null;
    const lista = salvo.eventos.filter(e => e && (typeof e.u === "string" || (typeof e.b === "string" && FLUXO[e.b])));
    while (lista.length && lista[lista.length - 1].u !== undefined) lista.pop(); /* escolha sem resposta (página trocada no meio) */
    if (!lista.length) return null;
    msgs.setAttribute("aria-live", "off"); /* o leitor de tela não deve reler o histórico inteiro */
    for (const e of lista) {
      if (e.u !== undefined) addMsg(e.u, "user");
      else { addMsg(FLUXO[e.b].msg, "bot"); atual = e.b; }
      eventos.push(e);
    }
    msgs.setAttribute("aria-live", "polite");
    renderOpcoes(atual);
    return { aberto: !!salvo.aberto };
  }

  function montar() {
    document.body.append(raiz);
    const r = restaurar();
    if (r && r.aberto) definir(true, false); /* reabre sem roubar o foco da página */
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
