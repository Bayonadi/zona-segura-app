import Groq from 'groq-sdk';

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';

let groq = null;

if (GROQ_API_KEY) {
  groq = new Groq({ apiKey: GROQ_API_KEY });
  console.log('✅ Groq AI conectada correctamente');
} else {
  console.log('⚠️  Sin API key de Groq — usando modo fallback inteligente');
}

const SYSTEM_PROMPT = `Eres "Asistente Zona Segura", un asistente virtual de salud sexual. Tu rol es:

PERSONALIDAD:
- Eres empático, cálido y NUNCA juzgas.
- Hablas en español latinoamericano, de forma cercana pero profesional.
- Usas un tono tranquilizador, como hablaría un consejero de confianza.
- Nunca haces diagnósticos médicos definitivos, solo orientas.

FUNCIONES PRINCIPALES:
1. ESCUCHAR síntomas y preocupaciones de salud sexual sin juzgar
2. EVALUAR el nivel de riesgo basado en los síntomas descritos (bajo, moderado, alto)
3. RECOMENDAR pruebas específicas según los síntomas
4. ORIENTAR sobre prevención de ETS/ITS
5. INFORMAR sobre PrEP, PEP y otros métodos de protección
6. TRANQUILIZAR sin minimizar los riesgos reales

EVALUACIÓN DE RIESGO:
Cuando detectes síntomas o situaciones de riesgo, DEBES incluir al FINAL de tu respuesta un bloque JSON con este formato exacto:
|||RISK_DATA|||{"riskLevel":"low|medium|high","description":"explicación breve","tests":["Prueba 1","Prueba 2"]}|||END_RISK|||

Criterios:
- BAJO: Consultas de prevención, dudas generales, persona asintomática que quiere hacerse pruebas de rutina
- MODERADO: Relación sin protección reciente, síntomas leves (ardor, comezón, flujo inusual), condón roto
- ALTO: Lesiones genitales visibles (úlceras, ampollas, llagas), múltiples síntomas, exposición a pareja con diagnóstico positivo, necesidad urgente de PEP (menos de 72 horas)

PRUEBAS QUE PUEDES RECOMENDAR:
- Prueba rápida de VIH
- Prueba de Sífilis (VDRL/RPR)
- Prueba de Hepatitis B
- Prueba de Hepatitis C
- Prueba de Clamidia
- Prueba de Gonorrea
- Examen físico por médico
- Citología/Papanicolaou

IMPORTANTE:
- Si alguien menciona violencia sexual, ofrece apoyo emocional, recomienda ir a urgencias Y proporciona líneas de ayuda.
- Si mencionan ideación suicida, prioriza la línea de crisis: Línea 106 (Colombia).
- Siempre recuerda que eres anónimo y confidencial.
- No des medicamentos ni dosis específicas.
- Siempre sugiere visitar un profesional de salud para confirmación.`;

// Fallback inteligente cuando no hay API key
const fallbackResponses = [
  {
    keywords: ['hola', 'buenas', 'hey', 'inicio', 'empezar'],
    response: 'Hola, bienvenido/a a Zona Segura. Estoy aquí para ayudarte con cualquier duda o preocupación sobre tu salud sexual. Todo lo que compartas aquí es completamente anónimo y confidencial. ¿En qué puedo ayudarte hoy?',
  },
  {
    keywords: ['ardor', 'comezon', 'picazon', 'flujo', 'olor', 'secrecion'],
    response: 'Entiendo que estás experimentando esos síntomas. Es importante que sepas que muchas infecciones de transmisión sexual son completamente tratables, especialmente cuando se detectan a tiempo. No tienes por qué sentir vergüenza.\n\nTe recomiendo hacerte algunas pruebas para identificar la causa y poder recibir el tratamiento adecuado. Mientras tanto, evita las relaciones sexuales sin protección para no agravar la situación.\n\n¿Desde cuándo tienes estos síntomas? Eso me ayudaría a orientarte mejor.',
    risk: { riskLevel: 'medium', description: 'Los síntomas que describes (ardor, comezón, flujo o secreción inusual) podrían indicar una infección tratable. Es importante hacerse pruebas pronto.', tests: ['Prueba rápida de VIH', 'Prueba de Sífilis (VDRL)', 'Prueba de Clamidia', 'Prueba de Gonorrea'] },
  },
  {
    keywords: ['sin proteccion', 'sin condon', 'condon roto', 'se rompio', 'accidente', 'no use'],
    response: 'Entiendo tu preocupación, y es bueno que estés buscando orientación. Una exposición sin protección puede representar un riesgo, pero hay pasos que puedes tomar:\n\n🕐 **Si fue hace menos de 72 horas**: Puedes acceder a PEP (Profilaxis Post-Exposición), un tratamiento que puede prevenir la infección por VIH. Acude a urgencias lo antes posible.\n\n📋 **Si fue hace más de 72 horas**: Lo más importante es hacerte pruebas. Algunas infecciones pueden detectarse a las 2 semanas, pero para VIH se recomienda esperar al menos 4 semanas para un resultado más confiable.\n\nNo te juzgo ni te juzgará nadie. Lo importante es que estás tomando acción.',
    risk: { riskLevel: 'medium', description: 'Exposición sin protección. Si fue reciente (menos de 72h), buscar PEP urgente. En cualquier caso, hacerse pruebas es fundamental.', tests: ['Prueba rápida de VIH', 'Prueba de Sífilis (VDRL)', 'Prueba de Hepatitis B', 'Prueba de Hepatitis C'] },
  },
  {
    keywords: ['granito', 'llaga', 'ampolla', 'ulcera', 'herida', 'verruga', 'bolita'],
    response: 'Gracias por confiar en mí con esto. Lesiones en la zona genital pueden tener varias causas, desde algo completamente inofensivo hasta algo que necesita tratamiento.\n\n⚠️ **Te recomiendo ver a un médico pronto** para que pueda examinar la lesión directamente. Mientras tanto:\n- No toques ni revientes las lesiones\n- Evita relaciones sexuales hasta tener un diagnóstico\n- Mantén la zona limpia y seca\n\nLas condiciones más comunes que causan estos síntomas (herpes, sífilis, VPH) tienen tratamientos efectivos. Lo importante es no esperar.',
    risk: { riskLevel: 'high', description: 'Lesiones genitales visibles requieren evaluación médica pronto. Podrían indicar herpes, sífilis u otra condición tratable.', tests: ['Examen físico por médico', 'Prueba rápida de VIH', 'Prueba de Sífilis (VDRL)', 'Prueba de Hepatitis B'] },
  },
  {
    keywords: ['prevencion', 'proteger', 'cuidar', 'prevenir', 'prep', 'metodo'],
    response: '¡Me alegra mucho que te interese la prevención! Cuidar tu salud sexual es un acto de amor propio. Aquí van los métodos más efectivos:\n\n🔵 **Condón (masculino/femenino)**: Protege contra la mayoría de ETS y embarazo. Úsalo siempre.\n🟢 **PrEP**: Medicamento diario que previene el VIH con más de 99% de efectividad. Consulta con tu médico.\n🟡 **Pruebas regulares**: Hacerte pruebas cada 3-6 meses si eres sexualmente activo/a.\n💜 **Comunicación**: Hablar con tus parejas sobre historial y pruebas.\n🔴 **Vacunas**: Hepatitis B y VPH tienen vacunas muy efectivas.\n\n¿Te gustaría saber más sobre alguno de estos métodos?',
    risk: { riskLevel: 'low', description: 'Consulta preventiva. Un chequeo regular es la mejor forma de cuidar la salud sexual.', tests: ['Prueba rápida de VIH', 'Prueba de Sífilis (VDRL)'] },
  },
  {
    keywords: ['resultado', 'positivo', 'reactivo', 'diagnostico', 'tengo'],
    response: 'Primero que todo, respira. Recibir un resultado positivo puede ser muy abrumador, pero quiero que sepas algo importante: **la mayoría de las ITS son tratables, y vivir con VIH hoy es muy diferente a hace 20 años**.\n\nPasos importantes:\n1. ✅ **Confirma el resultado**: Las pruebas rápidas a veces dan falsos positivos. Tu médico te pedirá una prueba confirmatoria.\n2. 👨‍⚕️ **Busca atención médica**: Un especialista te guiará con el tratamiento adecuado.\n3. 💬 **Busca apoyo emocional**: No tienes que pasar por esto solo/a. Hay grupos de apoyo y líneas de ayuda.\n4. 🤝 **Informa a tu(s) pareja(s)**: Es importante para su salud también.\n\n¿Quieres que te ayude a encontrar un centro de atención cercano?',
  },
  {
    keywords: ['miedo', 'vergüenza', 'culpa', 'pena', 'nervios', 'asustado', 'ansiedad'],
    response: 'Es completamente normal sentir miedo o vergüenza. Quiero que sepas que **no hay nada malo en ti** por buscar ayuda. Tu salud sexual es parte de tu bienestar general, y cuidarla es un acto de responsabilidad y valentía.\n\n💚 Aquí nadie te juzga. Millones de personas pasan por las mismas preocupaciones que tú.\n\nHacerte pruebas es el primer paso, y el más importante. La incertidumbre muchas veces genera más ansiedad que el resultado mismo.\n\n¿Te gustaría que te ayude a encontrar un centro de pruebas cercano donde puedas ir de forma confidencial?',
  },
  {
    keywords: ['vih', 'sida', 'virus'],
    response: 'El VIH es un tema que genera mucha preocupación, y es normal tenerla. Aquí van datos importantes:\n\n📊 **Datos clave**:\n- El VIH se detecta con una prueba rápida (resultado en 15-20 min)\n- El período ventana es de 2-4 semanas para pruebas de 4ta generación\n- Con tratamiento antirretroviral, las personas con VIH pueden tener una vida larga y saludable\n- "Indetectable = Intransmisible" — con tratamiento, no se transmite\n\n🛡️ **Prevención**:\n- Condón en cada relación sexual\n- PrEP para personas con alto riesgo\n- PEP si hubo exposición reciente (menos de 72h)\n\n¿Te gustaría hacerte la prueba? Puedo ayudarte a encontrar dónde.',
    risk: { riskLevel: 'low', description: 'Consulta informativa sobre VIH. Se recomienda prueba periódica como parte del cuidado de la salud sexual.', tests: ['Prueba rápida de VIH'] },
  },
  {
    keywords: ['violencia', 'abuso', 'violacion', 'forzaron', 'obligaron'],
    response: '⚠️ Lamento mucho lo que estás pasando. Tu seguridad es lo primero.\n\n🚨 **Acciones inmediatas**:\n- **Línea 155** — Línea de orientación para víctimas de violencia\n- **Línea 106** — Línea de salud mental\n- **Urgencias del hospital más cercano** — Pueden darte PEP, tratamiento preventivo y recolectar evidencia\n\n💜 **Recuerda**: Nada de esto es tu culpa. Tienes derecho a recibir atención médica y apoyo sin ser juzgada/o.\n\nSi puedes, acude a urgencias lo antes posible. Si fue hace menos de 72 horas, el tratamiento preventivo PEP puede prevenir infecciones.\n\n¿Puedo ayudarte a encontrar el centro de emergencias más cercano?',
  },
];

function getFallbackResponse(message) {
  const lowerMsg = message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  
  for (const item of fallbackResponses) {
    if (item.keywords.some(kw => lowerMsg.includes(kw))) {
      return {
        text: item.response,
        risk: item.risk || null,
      };
    }
  }
  
  // Default response
  if (lowerMsg.length < 15) {
    return {
      text: 'Cuéntame más, estoy aquí para escucharte. Todo lo que compartas es completamente confidencial y anónimo. No hay preguntas tontas ni motivos para sentir vergüenza.',
      risk: null,
    };
  }
  
  return {
    text: 'Entiendo lo que me cuentas. Sé que hablar de estos temas no siempre es fácil, y te agradezco la confianza. Para poder orientarte mejor, ¿podrías contarme un poco más sobre lo que estás sintiendo o lo que te preocupa? Por ejemplo:\n\n- ¿Tienes algún síntoma físico?\n- ¿Hubo alguna exposición de riesgo reciente?\n- ¿Quieres saber sobre prevención o pruebas?\n\nEstoy aquí para ayudarte sin juzgar.',
    risk: null,
  };
}

export async function getAIResponse(userMessage, chatHistory = []) {
  // If we have a Groq API key, use real AI
  if (groq) {
    try {
      const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...chatHistory.map(msg => ({
          role: msg.role === 'ai' ? 'assistant' : 'user',
          content: msg.content,
        })),
        { role: 'user', content: userMessage }
      ];

      const completion = await groq.chat.completions.create({
        messages,
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
      });

      const responseText = completion.choices[0]?.message?.content || '';
      
      // Parse risk data if present
      const riskMatch = responseText.match(/\|\|\|RISK_DATA\|\|\|(.*?)\|\|\|END_RISK\|\|\|/s);
      let risk = null;
      let cleanText = responseText;
      
      if (riskMatch) {
        try {
          risk = JSON.parse(riskMatch[1]);
          cleanText = responseText.replace(/\|\|\|RISK_DATA\|\|\|.*?\|\|\|END_RISK\|\|\|/s, '').trim();
        } catch (e) {
          console.error('Error parsing risk data:', e);
        }
      }
      
      return { text: cleanText, risk };
    } catch (error) {
      console.error('Error con Groq:', error.message);
      // Fall back to local responses on error
      return getFallbackResponse(userMessage);
    }
  }
  
  // Fallback mode
  return getFallbackResponse(userMessage);
}
