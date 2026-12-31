import type { ClinicalAlert, ClinicalReference } from './types';

export type EmergencyCategory = 'via-aerea-pcr' | 'choque-sepse' | 'cardio-metab';

export interface EmergencyDrugDose {
  name: string;
  dose: string;
  dilutionOrRoute: string;
  note?: string;
}

export interface EmergencyProtocol {
  id: string;
  title: string;
  shortTitle: string;
  category: EmergencyCategory;
  uspChapter: string;
  summaryBadge: string;
  immediateAction: string;
  steps: string[];
  doses: EmergencyDrugDose[];
  alerts: ClinicalAlert[];
  references: ClinicalReference[];
  keywords: string[];
}

const USP_BOOK_BASE = 'Medicina de Emergência: Abordagem Prática — FMUSP/HC-FMUSP (13ª ed., Manole)';

export const EMERGENCY_PROTOCOLS: EmergencyProtocol[] = [
  {
    id: 'sri-via-aerea',
    title: 'Sequência Rápida de Intubação (SRI)',
    shortTitle: 'Via Aérea / SRI',
    category: 'via-aerea-pcr',
    uspChapter: 'Cap. 2 · p. 11',
    summaryBadge: '7 Ps · Indução + BNM',
    immediateAction:
      'Pré-oxigenar 3–5 min (O₂ 100% / máscara não reinalante), preparar material (SOAPME), otimizar hemodinâmica e aplicar Indutor + Bloqueador Neuromuscular em sequência imediata.',
    steps: [
      '1. Preparação (SOAPME): Sucção, Oxigênio, Via aérea (tubo 7,5–8,0 + cuff testado + bougie), Farmacologia, Monitorização (ECG, PA, SatO₂, capnografia), Equipamento de resgate.',
      '2. Pré-oxigenação: O₂ 100% por 3–5 min (ou 8 respirações profundas) com cabeceira elevada 20–30°; manter cateter nasal 15 L/min (oxigenação apneica).',
      '3. Pré-tratamento (opcional/seletivo): Fentanil 2–3 mcg/kg EV lento (atenuar resposta simpática em HIC, dissecção aórtica ou SCA — evitar em hipotensão).',
      '4. Paralisia com Indução: administrar Indutor EV rápido seguido imediatamente do Bloqueador Neuromuscular (BNM).',
      '5. Posicionamento + Passagem do tubo: aguardar 45–60s (fasciculação/relaxamento), laringoscopia, passagem do TOT e insuflação do cuff.',
      '6. Pós-intubação: confirmar com capnografia em onda (padrão-ouro) + ausculta 5 pontos + RX tórax; iniciar sedoanalgesia contínua imediatamente.',
    ],
    doses: [
      {
        name: 'Etomidato (Indutor)',
        dose: '0,3 mg/kg EV',
        dilutionOrRoute: 'Bolus EV · Início 15–45s · Duração 3–12 min',
        note: 'Estabilidade hemodinâmica (excelente em choque/trauma).',
      },
      {
        name: 'Cetamina (Indutor)',
        dose: '1,5 a 2 mg/kg EV',
        dilutionOrRoute: 'Bolus EV · Início 45–60s · Duração 10–20 min',
        note: 'Broncodilatador + preserva PA (excelente em asma grave e choque séptico).',
      },
      {
        name: 'Propofol (Indutor)',
        dose: '1,5 a 2 mg/kg EV',
        dilutionOrRoute: 'Bolus EV · Início 15–45s',
        note: 'Causa hipotensão! Evitar em pacientes instáveis/hipovolêmicos.',
      },
      {
        name: 'Succinilcolina (BNM Despolarizante)',
        dose: '1,0 a 1,5 mg/kg EV',
        dilutionOrRoute: 'Bolus EV · Início 45s · Duração 6–10 min',
        note: 'Ação ultrarrápida. Checar contraindicações (hipercalemia!).',
      },
      {
        name: 'Rocurônio (BNM Não Despolarizante)',
        dose: '1,0 a 1,2 mg/kg EV',
        dilutionOrRoute: 'Bolus EV · Início 45–60s · Duração 45–60 min',
        note: '1ª escolha se contraindicação à succinilcolina (reversor: Sugamadex).',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Contraindicações da Succinilcolina',
        description:
          'NÃO usar em: hipercalemia conhecida/suspeita (DRC dialítica, rabdomiólise), queimaduras extensas ou trauma raquimedular > 48–72h, miopatias ou história de hipertermia maligna → usar Rocurônio 1,2 mg/kg.',
      },
      {
        level: 'warning',
        title: 'Hipotensão Pós-Intubação',
        description:
          'Ressuscite antes de intubar (cristaloide / noradrenalina pronta na bomba). A pressão positiva intratorácica reduz o retorno venoso rapidamente.',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 2: Via aérea (Regueira, Amoroso, Barbieri, Muniz, Alencar, Marino), p. 11–26.',
        year: '2019',
      },
    ],
    keywords: ['sri', 'iot', 'intubacao', 'via aerea', 'etomidato', 'cetamina', 'propofol', 'succinilcolina', 'rocuronio', 'emergencia'],
  },
  {
    id: 'pcr-acls',
    title: 'Parada Cardiorrespiratória (PCR / ACLS)',
    shortTitle: 'PCR / ACLS',
    category: 'via-aerea-pcr',
    uspChapter: 'Cap. 3 · p. 27',
    summaryBadge: 'FV/TV vs AESP/Assistolia',
    immediateAction:
      'Iniciar RCP de alta qualidade imediatamente (100–120/min, 5–6 cm, retorno total do tórax), conectar monitor/desfibrilador e definir ritmo: Chocável (FV/TVsp) vs Não Chocável (AESP/Assistolia).',
    steps: [
      'RITMO CHOCÁVEL (FV / TV sem pulso): Desfibrilar imediato (200 J bifásico) → reiniciar RCP 2 min imediatamente → acesso EV/IO.',
      'Após 2º choque (FV/TVsp persistente): Adrenalina 1 mg EV a cada 3–5 min.',
      'Após 3º choque (FV/TVsp refratária): Amiodarona 300 mg EV bolus (2ª dose: 150 mg EV) ou Lidocaína 1–1,5 mg/kg EV.',
      'RITMO NÃO CHOCÁVEL (AESP / Assistolia): NÃO chocar! RCP imediata + Adrenalina 1 mg EV o mais rápido possível (repetir a cada 3–5 min) + checar protocolo da linha reta na assistolia.',
      'Tratar causas reversíveis (5Hs e 5Ts): Hipovolemia, Hipóxia, H+ (acidose), Hipo/Hipercalemia, Hipotermia | Tensão (pneumotórax), Tamponamento cardíaco, Toxinas, Trombose pulmonar (TEP), Trombose coronariana (IAM).',
      'Trocar o socorrista das compressões a cada 2 minutos; após via aérea avançada, 1 ventilação a cada 6 segundos (10/min) sem pausar compressões.',
    ],
    doses: [
      {
        name: 'Adrenalina (Epinefrina)',
        dose: '1 mg EV/IO (1 ampola 1:1.000)',
        dilutionOrRoute: 'Bolus + flush 20 mL SF 0,9% a cada 3–5 min',
        note: 'Em AESP/Assistolia: fazer o quanto antes. Em FV/TV: após o 2º choque.',
      },
      {
        name: 'Amiodarona',
        dose: '1ª dose: 300 mg · 2ª dose: 150 mg',
        dilutionOrRoute: 'Bolus EV/IO em FV/TVsp refratária',
        note: 'Alternativa: Lidocaína 1–1,5 mg/kg (depois 0,5–0,75 mg/kg).',
      },
      {
        name: 'Sulfato de Magnésio (Torsades de Pointes)',
        dose: '1 a 2 g EV',
        dilutionOrRoute: 'Diluir em 10 mL SG 5%, infundir em 5–20 min',
        note: 'Apenas em TV polimórfica com QT longo (Torsades).',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Qualidade da RCP Salva Vidas',
        description:
          'Evite hiperventilação (piora retorno venoso!) e minimize pausas nas compressões (< 10 segundos para checar ritmo/pulso ou intubar).',
      },
      {
        level: 'warning',
        title: 'Protocolo da Linha Reta (Assistolia)',
        description:
          'Antes de confirmar assistolia: 1) checar cabos/eletrodos, 2) aumentar ganho do monitor, 3) trocar derivação (descartar FV fina).',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 3: Atendimento à parada cardiorrespiratória (Castro, Amorim, Alencar, Souza), p. 27–53.',
        year: '2019',
      },
    ],
    keywords: ['pcr', 'acls', 'parada', 'rcp', 'fv', 'tv', 'aesp', 'assistolia', 'adrenalina', 'amiodarona', '5h', '5t', 'emergencia'],
  },
  {
    id: 'choque-dva',
    title: 'Choque & Drogas Vasoativas (DVA)',
    shortTitle: 'Choque / DVA',
    category: 'choque-sepse',
    uspChapter: 'Cap. 10 · p. 122',
    summaryBadge: 'Nora · Vaso · Dobuta',
    immediateAction:
      'Identificar hipoperfusão tecidual (lactato elevado, TEC > 3s, oligúria, livedo, confusão), classificar o choque (distributivo, hipovolêmico, cardiogênico ou obstrutivo — usar POCUS!) e titular vasopressor para PAM ≥ 65 mmHg.',
    steps: [
      'Acesso venoso calibroso (2 periféricos; noradrenalina diluída pode ser iniciada em acesso periférico proximal seguro enquanto se providencia acesso central!).',
      'Avaliar fluido-responsividade antes de sobrecarregar volume (elevação passiva de MMII, variação de VCI ao USG, prova de volume 250–500 mL).',
      'Choque distributivo/séptico: Noradrenalina é 1ª escolha. Se dose alta/refratária → associar Vasopressina (0,01–0,03 UI/min) + Hidrocortisona 200 mg/dia.',
      'Choque cardiogênico: evitar volume excessivo; Noradrenalina se hipotensão grave + Dobutamina se baixo débito persistente.',
      'Choque obstrutivo (pneumotórax hipertensivo, tamponamento, TEP maciço): tratar a causa mecânica imediatamente!',
    ],
    doses: [
      {
        name: 'Noradrenalina (Padrão 64 mcg/mL)',
        dose: '0,05 a 2,0 mcg/kg/min',
        dilutionOrRoute: '4 ampolas (16 mg / 16 mL) + 234 mL SG 5% (250 mL total)',
        note: '1ª escolha em choque séptico e na maioria dos choques com hipotensão.',
      },
      {
        name: 'Vasopressina (0,2 UI/mL)',
        dose: '0,01 a 0,03 UI/min (dose fixa)',
        dilutionOrRoute: '1 ampola (20 UI / 1 mL) + 99 mL SF 0,9% ou SG 5% (3 a 9 mL/h)',
        note: '2ª droga associada à noradrenalina no choque séptico refratário.',
      },
      {
        name: 'Dobutamina (1.000 mcg/mL)',
        dose: '2,5 a 20 mcg/kg/min',
        dilutionOrRoute: '1 ampola (250 mg / 20 mL) + 230 mL SG 5% ou SF 0,9%',
        note: 'Inotrópico para choque cardiogênico / disfunção miocárdica (pode causar taquicardia/hipotensão).',
      },
      {
        name: 'Adrenalina Contínua (16 mcg/mL)',
        dose: '0,01 a 0,5 mcg/kg/min',
        dilutionOrRoute: '4 ampolas (4 mg / 4 mL) + 246 mL SG 5%',
        note: 'Útil em choque anafilático refratário, bradicardia grave ou 2ª linha no séptico.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Não Atrasar Noradrenalina Esperando Acesso Central',
        description:
          'Se o paciente está com hipotensão grave (PAM < 65 mmHg), inicie Noradrenalina em acesso venoso periférico calibroso e proximal (fossa antecubital) com vigilância rigorosa do sítio até puncionar o central.',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 10: Choque (Alencar, Souza), p. 122–132 & Anexo: Drogas no DE, p. 1253.',
        year: '2019',
      },
    ],
    keywords: ['choque', 'dva', 'noradrenalina', 'vasopressina', 'dobutamina', 'adrenalina', 'diluicao', 'pam', 'vasopressor', 'emergencia'],
  },
  {
    id: 'sepse-1h',
    title: 'Sepse & Choque Séptico (1ª Hora)',
    shortTitle: 'Sepse (1ª Hora)',
    category: 'choque-sepse',
    uspChapter: 'Cap. 11 · p. 133',
    summaryBadge: 'Bundle 1h · ATB + Volume',
    immediateAction:
      'Executar o Pacote da 1ª Hora: Lactato + 2 Hemoculturas + Antibiótico EV empírico de amplo espectro na 1ª hora + Cristaloide 30 mL/kg (se hipotensão ou lactato ≥ 4) + Noradrenalina se PAM < 65 mmHg.',
    steps: [
      '1. Medir Lactato (repetir em 2–4h se inicial > 2 mmol/L para avaliar clearance).',
      '2. Coletar 2 pares de hemoculturas (e culturas do foco) ANTES do antibiótico — nunca atrasar o ATB > 45 min por dificuldade de coleta!',
      '3. Administrar Antibiótico EV de amplo espectro na 1ª hora (ajustar ao foco provável e perfil comunitário vs hospitalar).',
      '4. Reposição volêmica: 30 mL/kg de cristaloide balanceado (Ringer Lactato) ou SF 0,9% se hipotensão ou lactato ≥ 4 mmol/L.',
      '5. Vasopressor precoce (Noradrenalina) se PAM < 65 mmHg durante ou após volume.',
      '6. Controle de foco infeccioso (drenagem de abscesso, desobstrução urinária/biliar, cirurgia) o mais rápido possível.',
    ],
    doses: [
      {
        name: 'Foco Pulmonar Comunitário Grave',
        dose: 'Ceftriaxona 2 g EV + Azitromicina 500 mg EV',
        dilutionOrRoute: '1ª dose imediata EV',
        note: 'Se risco de Pseudomonas/hospitalar: Piperacilina-Tazobactam ou Cefepime ± Vancomicina.',
      },
      {
        name: 'Foco Abdominal / Biliar',
        dose: 'Ceftriaxona 2 g EV + Metronidazol 500 mg EV',
        dilutionOrRoute: 'Ou Piperacilina-Tazobactam 4,5 g EV',
        note: 'Cobrir gram-negativos entéricos e anaeróbios.',
      },
      {
        name: 'Foco Urinário Grave / Sem Foco Definido',
        dose: 'Ceftriaxona 2 g EV (comunitário) · Cefepime / Pip-Tazo (hospitalar)',
        dilutionOrRoute: '1ª dose plena independente da função renal!',
        note: 'Associar Vancomicina 25–30 mg/kg ataque se suspeita de MRSA ou cateter.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: '1ª Dose do Antibiótico é Sempre Plena',
        description:
          'Mesmo em insuficiência renal aguda, a dose de ataque inicial do antibiótico na sepse NÃO deve ser reduzida — ajuste renal só a partir das doses subsequentes.',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 11: Sepse (Alencar, Souza), p. 133–143.',
        year: '2019',
      },
    ],
    keywords: ['sepse', 'choque septico', 'lactato', 'hemocultura', 'bundle', 'antibiotico', 'ceftriaxona', 'piperacilina', 'emergencia'],
  },
  {
    id: 'anafilaxia',
    title: 'Anafilaxia',
    shortTitle: 'Anafilaxia',
    category: 'choque-sepse',
    uspChapter: 'Cap. 13 · p. 163',
    summaryBadge: 'Adrenalina 0,3–0,5 mg IM',
    immediateAction:
      'ADRENALINA IM IMEDIATA no vasto lateral da coxa (0,3 a 0,5 mg IM — 0,3 a 0,5 mL da ampola 1:1.000). Nenhuma outra medicação substitui ou deve atrasar a adrenalina!',
    steps: [
      '1. Remover o gatilho (interromper infusão de medicamento/contraste se em curso) e chamar ajuda.',
      '2. Adrenalina IM imediata no músculo vasto lateral da coxa (repetir a cada 5–15 min se sem melhora).',
      '3. Posicionar em decúbito dorsal com MMII elevados (NÃO colocar o paciente em pé subitamente — risco de síndrome do ventrículo vazio!).',
      '4. O₂ em alto fluxo (máscara não reinalante) e monitorização contínua; preparar via aérea precoce se estridor/edema de glote.',
      '5. Acesso venoso + expansão rápida com SF 0,9% 1.000 a 2.000 mL se hipotensão.',
      '6. Terapia adjuvante (APÓS adrenalina): anti-H1 (Difenidramina/Prometazina), corticoide (Hidrocortisona/Metilprednisolona) e Salbutamol inalatório se broncoespasmo.',
    ],
    doses: [
      {
        name: 'Adrenalina (1:1.000 = 1 mg/mL) — Adulto',
        dose: '0,3 a 0,5 mg IM (0,3 a 0,5 mL)',
        dilutionOrRoute: 'Vasto lateral da coxa · Repetir a cada 5–15 min',
        note: 'Pediatria: 0,01 mg/kg IM (máx 0,3 mg por dose).',
      },
      {
        name: 'Hidrocortisona (Adjuvante)',
        dose: '200 mg EV (ou Metilprednisolona 1–2 mg/kg EV)',
        dilutionOrRoute: 'EV lento — ajuda a prevenir reação bifásica',
        note: 'Início de ação lento (4–6h): nunca substitui adrenalina.',
      },
      {
        name: 'Difenidramina / Prometazina (Anti-H1)',
        dose: 'Difenidramina 25–50 mg EV ou Prometazina 25 mg IM/EV',
        dilutionOrRoute: 'Alívio de urticária e prurido',
        note: 'Não trata hipotensão nem broncoespasmo.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'NUNCA Fazer Adrenalina EV em Bolus Sem Diluição',
        description:
          'A via inicial segura é sempre IM (coxa). Adrenalina EV só em parada cardíaca ou choque refratário a múltiplas doses IM (em bomba contínua diluída, monitorizado).',
      },
      {
        level: 'warning',
        title: 'Observação por Reação Bifásica',
        description:
          'Manter paciente em observação no pronto-socorro por 4 a 12 horas (até 24h se anafilaxia grave/refratária) antes da alta.',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 13: Anafilaxia e outras alergias (Brandão Neto), p. 163–173.',
        year: '2019',
      },
    ],
    keywords: ['anafilaxia', 'alergia', 'choque anafilatico', 'adrenalina', 'edema de glote', 'urticaria', 'estridor', 'emergencia'],
  },
  {
    id: 'iamcsst',
    title: 'IAM com Supra de ST (IAMCSST)',
    shortTitle: 'IAM c/ Supra',
    category: 'cardio-metab',
    uspChapter: 'Cap. 34 · p. 355',
    summaryBadge: 'ECG <10m · Reperfusão',
    immediateAction:
      'ECG em < 10 min da chegada! Confirmado supra de ST (ou BRE novo presumido): AAS 200–300 mg mastigado + P2Y12 + Anticoagulação + acionar imediatamente Reperfusão (Angioplastia primária < 90 min OU Trombólise < 30 min).',
    steps: [
      '1. Monitorização contínua com desfibrilador ao lado (risco de FV precoce), acesso venoso e ECG 12 derivações (< 10 min). Se IAM inferior (DII, DIII, aVF), fazer V3R, V4R e V7–V9!',
      '2. Dupla antiagregação: AAS 200–300 mg VO mastigado + Clopidogrel (300 mg se trombólise; 600 mg se ICP; 75 mg se > 75 anos na trombólise) ou Ticagrelor 180 mg (se ICP).',
      '3. Anticoagulação: Enoxaparina ou HNF conforme estratégia de reperfusão.',
      '4. Decidir Reperfusão (< 12h do início da dor): ICP primária (porta-balão < 90 min ou transferência < 120 min) OU Trombolítico (porta-agulha < 30 min) se sem contraindicações.',
      '5. Sintomáticos: O₂ apenas se SatO₂ < 90%; Nitrato SL se dor/HAS (NUNCA em IAM de VD ou uso de sildenafila < 24h!); Morfina apenas se dor refratária.',
    ],
    doses: [
      {
        name: 'AAS (Ácido Acetilsalicílico)',
        dose: '200 a 300 mg VO (mastigado)',
        dilutionOrRoute: 'Dose de ataque imediata',
      },
      {
        name: 'Clopidogrel',
        dose: '300 mg (trombólise ≤ 75a) · 75 mg (> 75a) · 600 mg (ICP)',
        dilutionOrRoute: 'VO imediato (alternativa na ICP: Ticagrelor 180 mg)',
      },
      {
        name: 'Enoxaparina (na Trombólise ≤ 75 anos)',
        dose: '30 mg EV bolus + 1 mg/kg SC 12/12h',
        dilutionOrRoute: 'Se > 75 anos: SEM bolus EV, fazer 0,75 mg/kg SC 12/12h',
        note: 'Se ClCr < 30 mL/min: 1 mg/kg SC 1x/dia (ou preferir HNF).',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'NUNCA Dar Nitrato em IAM de Ventrículo Direito',
        description:
          'Em IAM inferior (DII, DIII, aVF), faça V3R/V4R antes de dar nitrato! Nitrato em IAM de VD ou após uso de sildenafila/tadalafila causa hipotensão refratária grave.',
      },
      {
        level: 'critical',
        title: 'Checar Contraindicações Absolutas de Trombólise',
        description:
          'Qualquer sangramento intracraniano prévio, AVC isquêmico < 3 meses, neoplasia/MAV cerebral, dissecção de aorta, sangramento ativo ou TCE grave < 3 meses.',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 34: Infarto agudo do miocárdio com supradesnivelamento do segmento ST (Marchini), p. 355–365.',
        year: '2019',
      },
    ],
    keywords: ['iam', 'infarto', 'supra', 'iamcsst', 'sca', 'dor toracica', 'aas', 'clopidogrel', 'trombolise', 'angioplastia', 'emergencia'],
  },
  {
    id: 'hipercalemia',
    title: 'Hipercalemia Grave',
    shortTitle: 'Hipercalemia',
    category: 'cardio-metab',
    uspChapter: 'Cap. 89 · p. 914',
    summaryBadge: 'Cálcio · Polarizante · Dialisar',
    immediateAction:
      'Fazer ECG imediato! Se houver alteração eletrocardiográfica (onda T apiculada, PR longo, perda de P, QRS largo) ou K⁺ ≥ 6,5 mEq/L: Gluconato de Cálcio 10% EV imediato + Solução Polarizante + Salbutamol!',
    steps: [
      '1. ESTABILIZAR MEMBRANA (proteção cardíaca imediata se ECG alterado): Gluconato de Cálcio 10% — 10 mL (1 g) EV em 2–3 min monitorizado (repetir em 5–10 min se ECG não melhorar).',
      '2. REDISTRIBUIR K⁺ PARA INTRACELULAR: Solução Polarizante (Insulina Regular 10 UI EV + Glicose 50% 50–100 mL EV) + Salbutamol inalatório 10–20 mg.',
      '3. ELIMINAR K⁺ DO ORGANISMO: Furosemida 40–80 mg EV (se diurese preservada), resina de troca (Poliestirenossulfonato de cálcio / Sorcal 30 g VO) e Hemodiálise de urgência se anúria/DRC terminal ou refratariedade.',
      '4. Monitorizar glicemia capilar (HGT) em 30 e 60 min após solução polarizante (alto risco de hipoglicemia tardia!).',
    ],
    doses: [
      {
        name: 'Gluconato de Cálcio 10%',
        dose: '10 mL (1 ampola = 1 g) EV',
        dilutionOrRoute: 'Infundir em 2–3 min monitorizado (início 1–3 min, dura 30–60 min)',
        note: 'NÃO reduz o potássio sérico — apenas protege o miocárdio contra FV/assistolia.',
      },
      {
        name: 'Solução Polarizante',
        dose: 'Insulina Regular 10 UI EV + Glicose 50% 50–100 mL EV',
        dilutionOrRoute: 'Reduz K⁺ em 0,5–1,2 mEq/L em 15–30 min',
        note: 'Se glicemia inicial > 250 mg/dL, fazer insulina sem glicose.',
      },
      {
        name: 'Salbutamol (Nebulização)',
        dose: '10 a 20 mg (nebulização em 10–15 min)',
        dilutionOrRoute: 'Dose alta (4–8x dose de asma) — efeito aditivo à insulina',
        note: 'Cuidado em coronariopatas (taquicardia).',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'QRS Alargado / Padrão Sinusoidal = PCR Iminente',
        description:
          'Faça Gluconato de Cálcio 10% imediatamente antes mesmo de esperar o resultado laboratorial se o ECG típico de hipercalemia grave estiver presente.',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 89: Hipercalemia (Marino, Pinto, Bonardi), p. 914–924.',
        year: '2019',
      },
    ],
    keywords: ['hipercalemia', 'potassio', 'k+', 'gluconato', 'calcio', 'polarizante', 'insulina', 'salbutamol', 'ecg', 'emergencia'],
  },
  {
    id: 'cad-hiperglicemia',
    title: 'Cetoacidose Diabética (CAD) & EHH',
    shortTitle: 'CAD / Hiperglicemia',
    category: 'cardio-metab',
    uspChapter: 'Cap. 94 · p. 958',
    summaryBadge: 'Volume → K⁺ → Insulina EV',
    immediateAction:
      'Ordem obrigatória: 1) Hidratação com SF 0,9% (1.000 mL na 1ª hora) → 2) Checar Potássio sérico (NUNCA iniciar insulina se K⁺ < 3,3!) → 3) Insulina Regular em bomba (0,1 UI/kg/h) + tratar fator precipitante.',
    steps: [
      '1. Diagnóstico rápido: Glicemia > 250 mg/dL, gasometria (pH < 7,30, HCO₃⁻ < 18, ânion-gap aumentado), cetonemia/cetonúria + eletrólitos (Na⁺, K⁺) + pesquisa de infecção.',
      '2. Hidratação (1ª hora): SF 0,9% 1.000 mL (15–20 mL/kg) na 1ª hora; depois 250–500 mL/h conforme Na⁺ corrigido (Na⁺ corrigido = Na⁺ medido + 1,6 para cada 100 mg/dL acima de 100).',
      '3. Reposição de Potássio: K⁺ < 3,3 → NÃO dar insulina, repor 20–30 mEq/h! K⁺ 3,3–5,2 → dar insulina + repor 20–30 mEq KCl por litro de soro. K⁺ > 5,2 → dar insulina sem KCl e rechecar em 2h.',
      '4. Insulina Regular EV contínua: 0,1 UI/kg/h (alvo de queda da glicemia: 50–75 mg/dL/h; HGT de 1/1h).',
      '5. Quando glicemia < 200 mg/dL (CAD) ou < 300 mg/dL (EHH): iniciar SG 5% junto e reduzir insulina para 0,02–0,05 UI/kg/h — NÃO desligar a insulina até fechar a cetose/acidose (pH > 7,3, HCO₃⁻ ≥ 15, AG normal)!',
    ],
    doses: [
      {
        name: 'Insulina Regular em BIC',
        dose: '0,1 UI/kg/h EV contínua',
        dilutionOrRoute: '100 UI Insulina Regular + 100 mL SF 0,9% (= 1 UI/mL)',
        note: 'Ex.: paciente 70 kg → iniciar a 7 mL/h.',
      },
      {
        name: 'Bicarbonato de Sódio 8,4%',
        dose: 'Apenas se pH < 6,9',
        dilutionOrRoute: '100 mEq em 400 mL água destilada + 20 mEq KCl em 2h',
        note: 'Não indicado de rotina se pH ≥ 6,9.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'NUNCA Iniciar Insulina com K⁺ < 3,3 mEq/L',
        description:
          'A insulina desloca o potássio rapidamente para dentro da célula e pode precipitar arritmia fatal/PCR por hipocalemia severa. Repor potássio primeiro!',
      },
      {
        level: 'warning',
        title: 'Transição para Insulina SC',
        description:
          'Só desligar a bomba de insulina EV 1 a 2 horas APÓS aplicar a primeira dose de insulina subcutânea (NPH/Glargina) para evitar rebote de cetoacidose.',
      },
    ],
    references: [
      {
        source: USP_BOOK_BASE,
        detail: 'Cap. 94: Hiperglicemias — CAD e EHH (Brandão Neto, Shiraiwa), p. 958–967.',
        year: '2019',
      },
    ],
    keywords: ['cad', 'cetoacidose', 'ehh', 'hiperglicemia', 'diabetes', 'insulina', 'potassio', 'acidose', 'emergencia'],
  },
];
