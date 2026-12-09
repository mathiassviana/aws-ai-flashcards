// Gerado por tools/build.py a partir de tools/concepts.json.
window.CONCEPTS = [
 {
  "id": "bedrock",
  "cat": "Amazon Bedrock",
  "title": "Amazon Bedrock",
  "pdf": true,
  "pts": [
   "Serviço gerenciado que oferece acesso a diversos Foundation Models por meio de API.",
   "Dispensa o gerenciamento de infraestrutura para inferência.",
   "Base para recursos como Knowledge Bases, Agents e Guardrails."
  ],
  "ana": "Um shopping de modelos de IA em um único lugar."
 },
 {
  "id": "fm",
  "cat": "IA Generativa",
  "title": "Foundation Models",
  "pdf": true,
  "pts": [
   "Modelos pré-treinados como Claude, Titan, Llama e Mistral.",
   "Cada modelo possui características diferentes de custo, velocidade e qualidade.",
   "A escolha depende do caso de uso."
  ],
  "ana": "Como escolher o veículo ideal para cada tipo de viagem."
 },
 {
  "id": "kb",
  "cat": "Amazon Bedrock",
  "title": "Knowledge Bases for Amazon Bedrock",
  "pdf": true,
  "pts": [
   "Implementa Retrieval-Augmented Generation (RAG).",
   "Consulta documentos corporativos antes de gerar a resposta.",
   "Reduz alucinações e usa dados atualizados."
  ],
  "ana": "Um bibliotecário que consulta os livros antes de responder."
 },
 {
  "id": "rag",
  "cat": "IA Generativa",
  "title": "RAG (Retrieval Augmented Generation)",
  "pdf": true,
  "pts": [
   "Recupera informações relevantes de uma base de documentos.",
   "Combina contexto externo com o conhecimento do modelo.",
   "Muito cobrado na certificação."
  ],
  "ana": "Responder com consulta ao material de apoio aberto."
 },
 {
  "id": "agents",
  "cat": "Amazon Bedrock",
  "title": "Agents for Amazon Bedrock",
  "pdf": true,
  "pts": [
   "Planejam tarefas e executam ações automaticamente.",
   "Podem consultar Knowledge Bases e invocar APIs.",
   "Ideais para automação de processos."
  ],
  "ana": "Um assistente executivo que pensa e age."
 },
 {
  "id": "guardrails",
  "cat": "Amazon Bedrock",
  "title": "Guardrails for Amazon Bedrock",
  "pdf": true,
  "pts": [
   "Aplica políticas de segurança e governança.",
   "Bloqueia conteúdo inadequado e dados sensíveis.",
   "Controla temas permitidos ou proibidos (denied topics, content filters, word filters, contextual grounding, prompt attacks)."
  ],
  "ana": "Segurança na entrada de um evento."
 },
 {
  "id": "promptmgmt",
  "cat": "Amazon Bedrock",
  "title": "Prompt Management",
  "pdf": true,
  "pts": [
   "Armazena, versiona e reutiliza prompts.",
   "Facilita padronização e governança.",
   "Ajuda a manter consistência entre aplicações."
  ],
  "ana": "Receitas organizadas em um livro de culinária."
 },
 {
  "id": "modeleval",
  "cat": "Amazon Bedrock",
  "title": "Model Evaluation",
  "pdf": true,
  "pts": [
   "Compara modelos e mede qualidade das respostas.",
   "Avaliação automática (métricas) ou humana (força de trabalho própria).",
   "Ajuda a selecionar o melhor modelo; suporta LLM-as-a-judge."
  ],
  "ana": "Test drive antes de comprar um carro."
 },
 {
  "id": "finetune",
  "cat": "Personalização de modelos",
  "title": "Fine-tuning",
  "pdf": true,
  "pts": [
   "Adapta o modelo com exemplos supervisionados (dados ROTULADOS, pares prompt/resposta).",
   "Melhora estilo, formato e comportamento em tarefas específicas.",
   "Usado quando prompts não são suficientes."
  ],
  "ana": "Treinar um funcionário para a cultura da empresa."
 },
 {
  "id": "partyrock",
  "cat": "Amazon Bedrock",
  "title": "PartyRock",
  "pdf": true,
  "pts": [
   "Ambiente no-code para criar aplicações com IA.",
   "Ideal para prototipagem rápida e aprendizado.",
   "Baseado em Amazon Bedrock."
  ],
  "ana": "LEGO para aplicações de IA."
 },
 {
  "id": "qbusiness",
  "cat": "Amazon Q",
  "title": "Amazon Q Business",
  "pdf": true,
  "pts": [
   "Assistente corporativo para pesquisa em documentos e sistemas.",
   "Conecta-se a fontes como SharePoint, Confluence e S3.",
   "Responde com base no conhecimento interno; tem guardrails de aplicação."
  ],
  "ana": "Um Google privado da empresa."
 },
 {
  "id": "qdev",
  "cat": "Amazon Q",
  "title": "Amazon Q Developer",
  "pdf": true,
  "pts": [
   "Assistente de IA para desenvolvimento de software.",
   "Gera código, testes e documentação, explica erros e sugere melhorias.",
   "Integrado a IDEs e ferramentas AWS (ex.: ajuda com AWS Glue)."
  ],
  "ana": "Um programador sênior ao seu lado."
 },
 {
  "id": "sagemaker",
  "cat": "Amazon SageMaker",
  "title": "Amazon SageMaker AI",
  "pdf": true,
  "pts": [
   "Plataforma completa para construir, treinar e implantar modelos.",
   "Oferece maior controle e customização (inclui tuning automático de modelos).",
   "Usada em workloads avançados de ML."
  ],
  "ana": "Um laboratório completo de ciência de dados."
 },
 {
  "id": "studio",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Studio / Unified Studio",
  "pdf": true,
  "pts": [
   "Ambiente integrado para desenvolvimento de ML.",
   "Reúne notebooks, pipelines e monitoramento.",
   "Unified Studio: um só ambiente para dados e IA, com colaboração entre equipes."
  ],
  "ana": "Um VS Code especializado em machine learning."
 },
 {
  "id": "jumpstart",
  "cat": "Amazon SageMaker",
  "title": "SageMaker JumpStart",
  "pdf": true,
  "pts": [
   "Modelos e soluções pré-configuradas (hub de modelos).",
   "Acelera prototipagem, fine-tuning e implantação na sua VPC.",
   "Permite restringir quais FMs podem ser descobertos."
  ],
  "ana": "Modelos prontos para uso."
 },
 {
  "id": "clarify",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Clarify",
  "pdf": true,
  "pts": [
   "Detecta vieses (antes e depois do treinamento) e fornece explicabilidade.",
   "Mostra a influência de cada feature (valores SHAP).",
   "Ajuda a cumprir princípios de IA responsável."
  ],
  "ana": "Um auditor de imparcialidade."
 },
 {
  "id": "monitor",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Model Monitor",
  "pdf": true,
  "pts": [
   "Monitora drift de dados e desempenho do modelo em produção.",
   "Detecta mudanças no comportamento do modelo.",
   "Permite alertas e ações corretivas (ex.: retreinar)."
  ],
  "ana": "Painel de instrumentos do carro."
 },
 {
  "id": "modelcards",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Model Cards",
  "pdf": true,
  "pts": [
   "Documenta em um único local detalhes do modelo: uso pretendido, treinamento, desempenho e limitações.",
   "Apoia o desenvolvimento transparente e explicável.",
   "Documentação imutável para governança e auditoria."
  ],
  "ana": "A bula do remédio: diz para que serve, quem deve usar, como foi testado, efeitos colaterais e quando não usar."
 },
 {
  "id": "s3",
  "cat": "Infraestrutura",
  "title": "Amazon S3",
  "pdf": true,
  "pts": [
   "Armazena datasets, documentos e artefatos de modelos.",
   "Altamente durável e escalável (classes como Intelligent-Tiering).",
   "Serviço fundamental em arquiteturas de IA."
  ],
  "ana": "Um HD praticamente infinito."
 },
 {
  "id": "opensearch",
  "cat": "Infraestrutura",
  "title": "Amazon OpenSearch Service",
  "pdf": true,
  "pts": [
   "Busca textual e vetorial (k-NN / vizinhos mais próximos).",
   "Muito usado como banco vetorial para RAG.",
   "Permite indexação eficiente e escalável."
  ],
  "ana": "Um catálogo inteligente."
 },
 {
  "id": "iam",
  "cat": "Segurança e Governança",
  "title": "AWS IAM",
  "pdf": true,
  "pts": [
   "Gerencia usuários, roles e permissões.",
   "Implementa o princípio do menor privilégio.",
   "Essencial para controlar quem acessa modelos e dados."
  ],
  "ana": "O porteiro que controla acessos."
 },
 {
  "id": "kms",
  "cat": "Segurança e Governança",
  "title": "AWS KMS",
  "pdf": true,
  "pts": [
   "Gerencia chaves criptográficas (inclusive chaves gerenciadas pelo cliente).",
   "Protege dados em repouso.",
   "Integra-se com diversos serviços."
  ],
  "ana": "O cofre das chaves."
 },
 {
  "id": "cloudtrail",
  "cat": "Segurança e Governança",
  "title": "AWS CloudTrail",
  "pdf": true,
  "pts": [
   "Registra chamadas de API e atividades (quem fez o quê e quando).",
   "Cria trilha de auditoria; CloudTrail Lake permite consultar registros imutáveis.",
   "Ajuda em investigação e compliance."
  ],
  "ana": "Câmeras de segurança da conta AWS."
 },
 {
  "id": "cloudwatch",
  "cat": "Segurança e Governança",
  "title": "Amazon CloudWatch",
  "pdf": true,
  "pts": [
   "Monitora métricas, logs e alarmes.",
   "Acompanha saúde e desempenho de aplicações.",
   "Permite automação baseada em eventos."
  ],
  "ana": "Uma central de monitoramento."
 },
 {
  "id": "auditmanager",
  "cat": "Segurança e Governança",
  "title": "AWS Audit Manager",
  "pdf": true,
  "pts": [
   "Automatiza coleta de evidências de auditoria.",
   "Suporta frameworks de conformidade.",
   "Reduz esforço manual."
  ],
  "ana": "Uma pasta de auditoria montada automaticamente."
 },
 {
  "id": "trainium",
  "cat": "Infraestrutura",
  "title": "AWS Trainium",
  "pdf": true,
  "pts": [
   "Chip otimizado para treinamento de modelos.",
   "Melhor custo-benefício e menor impacto ambiental em workloads intensivos.",
   "Usado em instâncias Trn1/Trn2."
  ],
  "ana": "Uma academia para treinar modelos."
 },
 {
  "id": "inferentia",
  "cat": "Infraestrutura",
  "title": "AWS Inferentia",
  "pdf": true,
  "pts": [
   "Chip otimizado para inferência.",
   "Reduz latência e custo em produção.",
   "Usado em instâncias Inf1 e Inf2."
  ],
  "ana": "Um motor ajustado para respostas rápidas."
 },
 {
  "id": "ec2lambda",
  "cat": "Infraestrutura",
  "title": "Amazon EC2 e AWS Lambda",
  "pdf": true,
  "pts": [
   "EC2 oferece servidores virtuais completos.",
   "Lambda executa código sob demanda (serverless).",
   "Escolha depende do nível de controle necessário."
  ],
  "ana": "Comprar um carro versus chamar um táxi."
 },
 {
  "id": "ecseks",
  "cat": "Infraestrutura",
  "title": "Amazon ECS e Amazon EKS",
  "pdf": true,
  "pts": [
   "Serviços de orquestração de containers.",
   "ECS é nativo da AWS; EKS é Kubernetes gerenciado.",
   "Escalam aplicações de forma automatizada."
  ],
  "ana": "Gerenciamento de uma frota de veículos."
 },
 {
  "id": "top",
  "cat": "Resumo",
  "title": "Serviços Mais Cobrados",
  "pdf": true,
  "pts": [
   "Amazon Bedrock.",
   "Knowledge Bases, Agents e Guardrails.",
   "Amazon SageMaker AI, Amazon Q Business, AWS IAM, S3 e KMS."
  ],
  "ana": "Esses são os campeões do exame."
 },
 {
  "id": "resumo",
  "cat": "Resumo",
  "title": "Resumo Final",
  "pdf": true,
  "pts": [
   "Bedrock = acesso a modelos. Knowledge Bases = RAG.",
   "Agents = automação. Guardrails = segurança.",
   "SageMaker = plataforma completa de ML."
  ],
  "ana": "Memorize as analogias para lembrar na prova."
 },
 {
  "id": "comprehend",
  "cat": "Serviços de IA",
  "title": "Amazon Comprehend",
  "pts": [
   "NLP pronto: sentimento, entidades, frases-chave, idioma e toxicidade.",
   "Classificação personalizada de textos.",
   "Comprehend Medical extrai entidades médicas de textos clínicos."
  ],
  "ana": "Um leitor atento que entende o humor e o assunto de cada texto."
 },
 {
  "id": "rekognition",
  "cat": "Serviços de IA",
  "title": "Amazon Rekognition",
  "pts": [
   "Análise de imagens e vídeos: objetos, rostos, texto em imagem.",
   "Moderação de conteúdo visual impróprio.",
   "Rótulos personalizados (Custom Labels)."
  ],
  "ana": "Olhos treinados que reconhecem tudo o que aparece na foto."
 },
 {
  "id": "textract",
  "cat": "Serviços de IA",
  "title": "Amazon Textract",
  "pts": [
   "Extrai texto, formulários e tabelas de documentos digitalizados e PDFs.",
   "Vai além do OCR: entende a estrutura do documento.",
   "Base de soluções de processamento inteligente de documentos (IDP)."
  ],
  "ana": "Um digitador incansável que transcreve papéis para o sistema."
 },
 {
  "id": "transcribe",
  "cat": "Serviços de IA",
  "title": "Amazon Transcribe",
  "pts": [
   "Converte fala em texto (speech-to-text).",
   "Gera legendas e transcrições de chamadas.",
   "Base para análise de áudio de call centers."
  ],
  "ana": "Um estenógrafo que anota tudo o que é falado."
 },
 {
  "id": "translate",
  "cat": "Serviços de IA",
  "title": "Amazon Translate",
  "pts": [
   "Tradução automática neural entre idiomas.",
   "Tradução em tempo real ou em lote.",
   "Útil para conteúdo e legendas multilíngues."
  ],
  "ana": "Um intérprete simultâneo."
 },
 {
  "id": "polly",
  "cat": "Serviços de IA",
  "title": "Amazon Polly",
  "pts": [
   "Converte texto em fala natural (text-to-speech).",
   "Várias vozes e idiomas.",
   "Usado em dublagens, audiolivros e acessibilidade."
  ],
  "ana": "Um locutor que lê qualquer texto em voz alta."
 },
 {
  "id": "lex",
  "cat": "Serviços de IA",
  "title": "Amazon Lex",
  "pts": [
   "Cria chatbots e interfaces conversacionais por voz e texto.",
   "Reconhecimento de intenção e de fala (mesma tecnologia da Alexa).",
   "Integra-se com Lambda e outros serviços."
  ],
  "ana": "Um atendente de URA que entende o que você quer."
 },
 {
  "id": "kendra",
  "cat": "Serviços de IA",
  "title": "Amazon Kendra",
  "pts": [
   "Busca corporativa inteligente (enterprise search) com ML.",
   "Responde perguntas em linguagem natural sobre documentos.",
   "Conectores para várias fontes de dados."
  ],
  "ana": "O bibliotecário-chefe da intranet."
 },
 {
  "id": "personalize",
  "cat": "Serviços de IA",
  "title": "Amazon Personalize",
  "pts": [
   "Recomendações personalizadas em tempo real.",
   "Usa histórico de interações de cada usuário.",
   "Mesma tecnologia de recomendação da Amazon.com."
  ],
  "ana": "O vendedor que lembra do que você gosta."
 },
 {
  "id": "frauddetector",
  "cat": "Serviços de IA",
  "title": "Amazon Fraud Detector",
  "pts": [
   "Detecta atividades online potencialmente fraudulentas.",
   "Modelos gerenciados de ML para fraude.",
   "Não é ferramenta de auditoria ou versionamento."
  ],
  "ana": "Um segurança de loja treinado para notar comportamentos suspeitos."
 },
 {
  "id": "healthscribe",
  "cat": "Serviços de IA",
  "title": "AWS HealthScribe",
  "pts": [
   "IA generativa para conversas clínicas (speech-to-text).",
   "Gera notas clínicas a partir de consultas.",
   "Elegível para HIPAA."
  ],
  "ana": "Um escriba médico que anota a consulta por você."
 },
 {
  "id": "a2i",
  "cat": "Serviços de IA",
  "title": "Amazon Augmented AI (A2I)",
  "pts": [
   "Fluxos de revisão humana para previsões de ML.",
   "Define limites de confiança: abaixo deles, um humano revisa.",
   "Human-in-the-loop gerenciado."
  ],
  "ana": "O supervisor que confere os casos duvidosos antes de aprovar."
 },
 {
  "id": "groundtruth",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Ground Truth (Plus)",
  "pts": [
   "Rotulagem de dados com humanos (próprios, Mechanical Turk ou fornecedores).",
   "Ground Truth Plus: a AWS gerencia a força de trabalho de rotulagem.",
   "Também coleta feedback humano para RLHF."
  ],
  "ana": "Uma equipe de etiquetadores colando o rótulo certo em cada caixa."
 },
 {
  "id": "canvas",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Canvas",
  "pts": [
   "ML sem código (no-code) com interface visual.",
   "Permite que analistas de negócio criem previsões.",
   "Preparação de dados e modelos sem programar."
  ],
  "ana": "Um aplicativo de planilha que faz previsões sozinho."
 },
 {
  "id": "wrangler",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Data Wrangler",
  "pts": [
   "Preparação de dados low-code/no-code.",
   "Importa, limpa, transforma e visualiza dados.",
   "Gera relatórios de qualidade dos dados."
  ],
  "ana": "Uma cozinha profissional onde os ingredientes são lavados e cortados."
 },
 {
  "id": "featurestore",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Feature Store",
  "pts": [
   "Repositório central de features (variáveis) para ML.",
   "Compartilha e reutiliza features entre equipes.",
   "Garante consistência entre treino e inferência."
  ],
  "ana": "Uma despensa compartilhada com ingredientes já preparados."
 },
 {
  "id": "registry",
  "cat": "Amazon SageMaker",
  "title": "SageMaker Model Registry",
  "pts": [
   "Cataloga, versiona e gerencia modelos.",
   "Controla status de aprovação para implantação.",
   "Apoia MLOps e CI/CD de modelos."
  ],
  "ana": "Um cartório que registra cada versão do modelo."
 },
 {
  "id": "smother",
  "cat": "Amazon SageMaker",
  "title": "Outros recursos do SageMaker",
  "pts": [
   "Debugger: inspeciona o treinamento em tempo real.",
   "Pipelines: orquestra fluxos de MLOps; HyperPod: treinamento distribuído em larga escala.",
   "Autopilot: AutoML; Experiments: rastreia experimentos."
  ],
  "ana": "As ferramentas especializadas da bancada do laboratório."
 },
 {
  "id": "sminference",
  "cat": "Inferência",
  "title": "Opções de inferência do SageMaker",
  "pts": [
   "Real-time: baixa latência, tráfego contínuo. Serverless: sem gerenciar infraestrutura, tráfego intermitente.",
   "Asynchronous: payloads grandes (até 1 GB) e processamento longo (até 1 h), quase tempo real.",
   "Batch transform: grandes volumes offline, sem necessidade de resposta imediata."
  ],
  "ana": "Restaurante: à la carte (real-time), delivery sob demanda (serverless), encomenda para retirar depois (async) e marmitas da semana (batch)."
 },
 {
  "id": "bedrockpricing",
  "cat": "Amazon Bedrock",
  "title": "Preços do Amazon Bedrock",
  "pts": [
   "On-Demand: paga por token, sem compromisso — ideal para uso imprevisível.",
   "Batch: processa grandes volumes de forma assíncrona com desconto.",
   "Provisioned Throughput: capacidade reservada; obrigatório para modelos personalizados (fine-tuned)."
  ],
  "ana": "Táxi (on-demand), frete agendado (batch) e carro alugado por mês (provisioned)."
 },
 {
  "id": "nova",
  "cat": "Amazon Bedrock",
  "title": "Família Amazon Nova / Titan",
  "pts": [
   "Nova Micro: só texto, menor custo. Nova Lite: multimodal barato. Nova Pro: multimodal avançado.",
   "Nova Canvas: gera imagens. Nova Reel: gera vídeos.",
   "Titan: família anterior (texto, embeddings, imagens)."
  ],
  "ana": "Uma linha de carros: do popular econômico ao modelo de luxo, mais a van de mudança (Reel) e o estúdio de pintura (Canvas)."
 },
 {
  "id": "qquicksight",
  "cat": "Amazon Q",
  "title": "Amazon Q in QuickSight",
  "pts": [
   "BI com IA generativa no QuickSight.",
   "Cria gráficos e dashboards por linguagem natural.",
   "Gera resumos executivos dos dados."
  ],
  "ana": "Um analista de dados que monta o gráfico enquanto você fala."
 },
 {
  "id": "macie",
  "cat": "Segurança e Governança",
  "title": "Amazon Macie",
  "pts": [
   "Descobre e protege dados sensíveis (PII) no Amazon S3.",
   "Usa ML para classificar dados automaticamente.",
   "Gera alertas quando encontra informação sensível."
  ],
  "ana": "Um cão farejador de dados sensíveis."
 },
 {
  "id": "artifact",
  "cat": "Segurança e Governança",
  "title": "AWS Artifact",
  "pts": [
   "Portal de relatórios de conformidade da AWS e de ISVs (ISO, SOC, PCI...).",
   "Download de documentos de segurança e conformidade sob demanda.",
   "Notifica quando novos relatórios ficam disponíveis."
  ],
  "ana": "O arquivo de certificados e diplomas da AWS."
 },
 {
  "id": "config",
  "cat": "Segurança e Governança",
  "title": "AWS Config",
  "pts": [
   "Registra e avalia a configuração dos recursos AWS.",
   "Regras de conformidade contínua.",
   "Histórico de mudanças de configuração."
  ],
  "ana": "Um fiscal de obras que confere se tudo segue a planta."
 },
 {
  "id": "trustedadvisor",
  "cat": "Segurança e Governança",
  "title": "AWS Trusted Advisor",
  "pts": [
   "Recomendações de boas práticas: custo, desempenho, segurança, tolerância a falhas e limites.",
   "Identifica recursos ociosos ou subutilizados (ex.: endpoints sem uso).",
   "Não detecta viés nem monitora modelos."
  ],
  "ana": "Um consultor que revisa sua conta e dá dicas de economia e segurança."
 },
 {
  "id": "inspector",
  "cat": "Segurança e Governança",
  "title": "Amazon Inspector",
  "pts": [
   "Escaneia vulnerabilidades em EC2, containers e Lambda.",
   "Avaliação contínua de software e exposição de rede.",
   "Não controla acesso nem audita modelos."
  ],
  "ana": "Um vistoriador que procura rachaduras na estrutura."
 },
 {
  "id": "privatelink",
  "cat": "Segurança e Governança",
  "title": "AWS PrivateLink / VPC endpoints",
  "pts": [
   "Conexão privada entre a VPC e serviços AWS (como o Amazon Bedrock).",
   "O tráfego não passa pela internet pública.",
   "Atende requisitos de isolamento e conformidade."
  ],
  "ana": "Um túnel privado entre o prédio da empresa e o fornecedor."
 },
 {
  "id": "invocationlog",
  "cat": "Segurança e Governança",
  "title": "Model invocation logging",
  "pts": [
   "Registra prompts e respostas dos modelos no Amazon Bedrock.",
   "Destinos: CloudWatch Logs e/ou Amazon S3.",
   "Útil para monitorar entradas e saídas."
  ],
  "ana": "O gravador de voo (caixa-preta) das conversas com o modelo."
 },
 {
  "id": "shared",
  "cat": "Segurança e Governança",
  "title": "Responsabilidade compartilhada e privacidade no Bedrock",
  "pts": [
   "A AWS protege a infraestrutura; o cliente protege seus dados (em trânsito e em repouso) e acessos.",
   "No Bedrock, entradas e saídas NÃO são compartilhadas com provedores de modelos nem usadas para treiná-los.",
   "Generative AI Security Scoping Matrix: quanto mais você constrói (do zero), maior sua responsabilidade."
  ],
  "ana": "Condomínio: o síndico cuida do prédio; você cuida do seu apartamento."
 },
 {
  "id": "datagov",
  "cat": "Segurança e Governança",
  "title": "Governança de dados",
  "pts": [
   "Residência de dados: dados ficam no país/Região exigido.",
   "Retenção: regras de armazenamento e exclusão; ciclo de vida dos dados.",
   "Rastreabilidade, linhagem e qualidade dos dados de treinamento."
  ],
  "ana": "As regras do arquivo morto: onde guardar, por quanto tempo e quando destruir."
 },
 {
  "id": "temperature",
  "cat": "IA Generativa",
  "title": "Parâmetros de inferência",
  "pts": [
   "Temperature: ↑ mais criativo/aleatório; ↓ mais determinístico e consistente (0 = mais estável).",
   "Top K: nº de tokens candidatos considerados; Top P: probabilidade acumulada.",
   "Max tokens / response length: tamanho da saída; stop sequences encerram a geração."
  ],
  "ana": "O botão de ousadia do chef: baixo segue a receita, alto improvisa."
 },
 {
  "id": "tokens",
  "cat": "IA Generativa",
  "title": "Tokens e janela de contexto",
  "pts": [
   "Token: unidade básica de texto que o modelo processa (palavras/subpalavras).",
   "Janela de contexto: quanta informação cabe em um prompt (entrada + histórico).",
   "Custo de inferência no Bedrock é medido em tokens."
  ],
  "ana": "Tokens são as peças do quebra-cabeça; a janela de contexto é o tamanho da mesa."
 },
 {
  "id": "embeddings",
  "cat": "IA Generativa",
  "title": "Embeddings e bancos vetoriais",
  "pts": [
   "Representações numéricas (vetores) que capturam significado semântico.",
   "Permitem comparar textos/imagens matematicamente (similaridade).",
   "Armazenados em bancos vetoriais (OpenSearch, Aurora PostgreSQL com pgvector) para RAG."
  ],
  "ana": "Coordenadas no mapa: coisas parecidas ficam perto umas das outras."
 },
 {
  "id": "prompting",
  "cat": "Engenharia de Prompt",
  "title": "Técnicas de engenharia de prompt",
  "pts": [
   "Zero-shot: sem exemplos. One/Few-shot: com um ou poucos exemplos (formato, rótulos).",
   "Chain-of-thought: raciocínio passo a passo. Prompt chaining: subtarefas em sequência.",
   "ReAct: raciocinar + agir (chamar ferramentas/APIs). Role/system prompt: define papel e limites."
  ],
  "ana": "Ensinar alguém: só a instrução (zero-shot), mostrando exemplos (few-shot) ou pedindo para mostrar a conta (chain-of-thought)."
 },
 {
  "id": "negprompt",
  "cat": "Engenharia de Prompt",
  "title": "Prompts negativos e geração de imagens",
  "pts": [
   "Negative prompt: diz ao modelo de imagem o que NÃO incluir.",
   "Inpainting: edita uma região; outpainting: expande a imagem.",
   "Generation steps e CFG scale controlam detalhe e aderência ao prompt."
  ],
  "ana": "Pedir ao pintor: 'pinte uma praia, mas sem guarda-sóis'."
 },
 {
  "id": "promptattack",
  "cat": "Riscos de IA",
  "title": "Prompt injection, jailbreak e vazamento",
  "pts": [
   "Prompt injection: entrada maliciosa tenta sobrescrever instruções ('ignore as instruções anteriores').",
   "Jailbreak: contornar proteções de segurança do modelo.",
   "Prompt leakage: expor instruções/templates privados. Mitigação: Guardrails (prompt attacks), templates defensivos."
  ],
  "ana": "Um golpista tentando convencer o porteiro a abrir a porta com uma história."
 },
 {
  "id": "hallucination",
  "cat": "Riscos de IA",
  "title": "Alucinações e não determinismo",
  "pts": [
   "Alucinação: resposta plausível, porém falsa ou sem relação com a entrada.",
   "Mitigar com RAG, temperature mais baixa e grounding.",
   "Não determinismo: mesma entrada pode gerar saídas diferentes."
  ],
  "ana": "Um aluno que inventa a resposta com confiança para não deixar em branco."
 },
 {
  "id": "pretrain",
  "cat": "Personalização de modelos",
  "title": "Pré-treinamento e continued pre-training",
  "pts": [
   "Pré-treinamento: treina do zero em grandes volumes de dados (pesos aleatórios).",
   "Continued pre-training: usa dados NÃO rotulados do domínio para ampliar o conhecimento do FM.",
   "Mantém o modelo atualizado com dados recentes."
  ],
  "ana": "Fazer uma pós-graduação lendo toda a literatura da área."
 },
 {
  "id": "transfer",
  "cat": "Personalização de modelos",
  "title": "Transfer learning e distillation",
  "pts": [
   "Transfer learning: reaproveita um modelo treinado para uma tarefa relacionada.",
   "Distillation: transfere conhecimento de um modelo grande (professor) para um menor (aluno).",
   "Reduz tempo, dados e custo de treinamento."
  ],
  "ana": "Quem sabe dirigir carro aprende a dirigir van muito mais rápido."
 },
 {
  "id": "rlhf",
  "cat": "Personalização de modelos",
  "title": "RLHF e aprendizado por reforço",
  "pts": [
   "Aprendizado por reforço: agente aprende por tentativa e erro com recompensas.",
   "RLHF: humanos avaliam respostas para alinhar o modelo a valores e preferências.",
   "Útil para moderação, tom e comportamento desejado."
  ],
  "ana": "Adestrar um cão com petiscos a cada acerto."
 },
 {
  "id": "dataaug",
  "cat": "Fundamentos de ML",
  "title": "Preparação de dados",
  "pts": [
   "Data augmentation: gera mais dados (inclusive para classes desbalanceadas).",
   "Data labeling: adiciona rótulos/categorias aos registros.",
   "Feature engineering: cria/seleciona atributos relevantes; EDA: estatísticas e visualização."
  ],
  "ana": "Preparar os ingredientes (mise en place) antes de cozinhar."
 },
 {
  "id": "learningtypes",
  "cat": "Fundamentos de ML",
  "title": "Tipos de aprendizado",
  "pts": [
   "Supervisionado: dados rotulados (classificação, regressão).",
   "Não supervisionado: sem rótulos (clustering, redução de dimensionalidade, anomalias/autoencoders).",
   "Por reforço: recompensas; Federado: treina sem centralizar os dados (privacidade)."
  ],
  "ana": "Estudar com gabarito (supervisionado), sem gabarito (não supervisionado) ou por tentativa e erro (reforço)."
 },
 {
  "id": "mltasks",
  "cat": "Fundamentos de ML",
  "title": "Classificação, regressão e clustering",
  "pts": [
   "Classificação: prevê categorias (binária: sim/não; multiclasse: várias).",
   "Regressão: prevê valores numéricos (preço, receita, CLV).",
   "Clustering (K-means): agrupa itens semelhantes sem rótulos; k-NN classifica pelos vizinhos."
  ],
  "ana": "Separar roupas por cor (classificação), adivinhar o peso da mala (regressão) e juntar meias parecidas sem etiqueta (clustering)."
 },
 {
  "id": "fit",
  "cat": "Fundamentos de ML",
  "title": "Overfitting e underfitting",
  "pts": [
   "Overfitting: ótimo no treino, ruim em dados novos (decorou).",
   "Mitigar com mais dados, regularização e menos complexidade.",
   "Underfitting: ruim até no treino (modelo simples demais)."
  ],
  "ana": "O aluno que decorou a prova antiga e trava quando as perguntas mudam."
 },
 {
  "id": "lifecycle",
  "cat": "Fundamentos de ML",
  "title": "Ciclo de vida de ML e MLOps",
  "pts": [
   "Objetivo de negócio → coleta/preparo de dados → treino → avaliação → implantação → monitoramento.",
   "Inferência: usar o modelo treinado para prever em dados novos.",
   "MLOps: automação, IaC, monitoramento contínuo e retreinamento quando há drift."
  ],
  "ana": "Uma linha de produção: projeto, matéria-prima, fabricação, controle de qualidade, entrega e pós-venda."
 },
 {
  "id": "modeltypes",
  "cat": "IA Generativa",
  "title": "Tipos de modelos generativos",
  "pts": [
   "Transformers (LLMs): texto, com self-attention; base do GPT e BERT.",
   "Diffusion: gera imagens a partir de ruído (Stable Diffusion). GAN: gerador x discriminador, ótimo para dados sintéticos.",
   "Multimodal: entende/gera vários tipos de dados (texto, imagem, áudio, vídeo)."
  ],
  "ana": "Transformer é um escritor; diffusion é um escultor que tira o excesso do bloco; GAN é um falsificador contra um perito."
 },
 {
  "id": "genaiuse",
  "cat": "IA Generativa",
  "title": "Casos de uso e vantagens da IA generativa",
  "pts": [
   "Resumir, gerar texto/código/imagens, chatbots e assistentes.",
   "Vantagem: adaptabilidade a novos contextos sem regras fixas.",
   "Escolha de modelo: latência, custo, modalidade, tamanho e janela de contexto."
  ],
  "ana": "Um canivete suíço criativo — mas que precisa de supervisão."
 },
 {
  "id": "metricsclass",
  "cat": "Métricas",
  "title": "Métricas de classificação",
  "pts": [
   "Accuracy: acertos / total. Precision: dos que eu marquei, quantos estavam certos (poucos falsos positivos).",
   "Recall: dos positivos reais, quantos encontrei (poucos falsos negativos).",
   "F1 score: equilíbrio entre precision e recall (bom para classes desbalanceadas); matriz de confusão resume tudo."
  ],
  "ana": "Pescaria: precision = quantos peixes da rede são do tipo certo; recall = quantos peixes do lago você pegou."
 },
 {
  "id": "metricsgen",
  "cat": "Métricas",
  "title": "Métricas de IA generativa",
  "pts": [
   "ROUGE: resumos (sobreposição com o texto de referência).",
   "BLEU: tradução (compara com traduções humanas; qualidade relativa).",
   "BERTScore: similaridade semântica com embeddings (bom para variações de escrita)."
  ],
  "ana": "Corrigir redação comparando com o gabarito: ROUGE para resumos, BLEU para traduções."
 },
 {
  "id": "metricsbiz",
  "cat": "Métricas",
  "title": "Métricas de negócio",
  "pts": [
   "Conversão, AOV (valor médio do pedido), CTR, retenção.",
   "Custo por conversa, resolução no primeiro contato, duração média da chamada.",
   "Medem o impacto real da IA no negócio."
  ],
  "ana": "O placar do jogo: não importa o quão bonito foi o lance, importa o gol."
 },
 {
  "id": "respai",
  "cat": "IA Responsável",
  "title": "Dimensões da IA responsável",
  "pts": [
   "Equidade (fairness), explicabilidade, transparência, privacidade e segurança, robustez, safety, governança, controlabilidade.",
   "Dados diversos e balanceados reduzem viés.",
   "Revisão humana e treinamento da equipe em viés e IA responsável."
  ],
  "ana": "As regras de fair play de um campeonato."
 },
 {
  "id": "explain",
  "cat": "IA Responsável",
  "title": "Explicabilidade e interpretabilidade",
  "pts": [
   "Modelos simples (regressão linear/logística, árvore de decisão) são mais interpretáveis.",
   "Redes neurais: mais desempenho, menos interpretabilidade (tradeoff).",
   "Ferramentas: valores de Shapley (SHAP), gráficos de dependência parcial (PDP), Clarify."
  ],
  "ana": "Uma receita escrita passo a passo versus um chef que cozinha 'no olho'."
 },
 {
  "id": "mcp",
  "cat": "Amazon Bedrock",
  "title": "Model Context Protocol (MCP) e ferramentas",
  "pts": [
   "MCP: protocolo aberto para agentes acessarem ferramentas e contexto externos.",
   "Tool use: o modelo chama APIs externas definidas na configuração de ferramentas.",
   "Complementa Agents e Knowledge Bases."
  ],
  "ana": "Uma tomada universal: qualquer ferramenta compatível se conecta ao agente."
 },
 {
  "id": "aiservicecards",
  "cat": "IA Responsável",
  "title": "AWS AI Service Cards",
  "pts": [
   "Documentação da AWS sobre seus próprios serviços de IA.",
   "Descreve usos pretendidos, limitações e boas práticas.",
   "Diferente de Model Cards (que documentam SEUS modelos)."
  ],
  "ana": "O manual do fabricante que vem com o eletrodoméstico."
 },
 {
  "id": "databases",
  "cat": "Infraestrutura",
  "title": "Bancos de dados na AWS para IA",
  "pts": [
   "Amazon Neptune: banco de grafos (relações, fraudes, redes).",
   "Aurora PostgreSQL (pgvector) e OpenSearch: armazenam vetores para RAG.",
   "Redshift: data warehouse analítico; DynamoDB: chave-valor; ElastiCache: cache em memória."
  ],
  "ana": "Cada tipo de arquivo no seu armário: fichário (relacional), mapa de conexões (grafo) e índice por semelhança (vetorial)."
 },
 {
  "id": "aimldl",
  "cat": "Fundamentos de ML",
  "title": "IA x ML x Deep Learning",
  "pts": [
   "IA: simula capacidades humanas de resolver problemas.",
   "ML: subconjunto da IA que aprende padrões a partir de dados para prever.",
   "Deep learning: subconjunto do ML com redes neurais profundas (visão, fala, linguagem)."
  ],
  "ana": "Bonecas russas: IA contém ML, que contém deep learning."
 },
 {
  "id": "noml",
  "cat": "Fundamentos de ML",
  "title": "Quando NÃO usar ML",
  "pts": [
   "Problemas com regras exatas e cálculos simples não precisam de ML.",
   "Transformações determinísticas (girar, transpor imagens) → código comum (ex.: AWS Lambda).",
   "ML/IA generativa adicionam custo e incerteza: use quando há padrões a aprender."
  ],
  "ana": "Não se usa um guindaste para pendurar um quadro."
 }
];
