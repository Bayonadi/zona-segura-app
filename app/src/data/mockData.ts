import type { TestCenter } from '@/types';

export const testCenters: TestCenter[] = [
  {
    id: 'tc-1',
    name: 'Hospital Regional de Barrancabermeja',
    type: 'hospital',
    address: 'Calle 50 # 16-05, Centro',
    phone: '607-385-1234',
    hours: 'Lun-Vie 7:00-18:00, Sab 7:00-12:00',
    lat: 7.0617,
    lng: -73.854,
    services: ['VIH', 'Sífilis', 'Hepatitis B'],
    isFree: true,
  },
  {
    id: 'tc-2',
    name: 'Clínica del Norte',
    type: 'hospital',
    address: 'Carrera 20 # 52-30, La Esperanza',
    phone: '607-385-5678',
    hours: 'Lun-Sab 6:00-20:00',
    lat: 7.068,
    lng: -73.849,
    services: ['VIH', 'Sífilis'],
    isFree: false,
  },
  {
    id: 'tc-3',
    name: 'Droguería La Salud',
    type: 'pharmacy',
    address: 'Calle 52 # 18-12, Centro',
    phone: '607-385-9012',
    hours: 'Lun-Dom 7:00-22:00',
    lat: 7.063,
    lng: -73.856,
    services: ['VIH'],
    isFree: false,
  },
  {
    id: 'tc-4',
    name: 'Fundación Vida Libre',
    type: 'ngo',
    address: 'Carrera 18 # 48-20, El Progreso',
    phone: '607-385-3456',
    hours: 'Mar-Sab 8:00-17:00',
    lat: 7.059,
    lng: -73.851,
    services: ['VIH', 'Sífilis', 'Hepatitis B'],
    isFree: true,
  },
  {
    id: 'tc-5',
    name: 'Farmacia Social BRC',
    type: 'pharmacy',
    address: 'Avenida 40 # 25-10, Petrolera',
    phone: '607-385-7890',
    hours: 'Lun-Dom 6:00-23:00',
    lat: 7.055,
    lng: -73.86,
    services: ['VIH', 'Sífilis'],
    isFree: false,
  },
  {
    id: 'tc-6',
    name: 'Centro de Salud El Llanito',
    type: 'hospital',
    address: 'Calle 8 # 10-05, El Llanito',
    phone: '607-385-2345',
    hours: 'Lun-Vie 7:00-16:00',
    lat: 7.072,
    lng: -73.838,
    services: ['VIH'],
    isFree: true,
  },
  {
    id: 'tc-7',
    name: 'Corporación Salud Joven',
    type: 'ngo',
    address: 'Carrera 22 # 55-40, La Victoria',
    phone: '607-385-6789',
    hours: 'Lun-Vie 9:00-18:00, Sab 9:00-14:00',
    lat: 7.065,
    lng: -73.845,
    services: ['VIH', 'Sífilis', 'Hepatitis B', 'Asesoría'],
    isFree: true,
  },
  {
    id: 'tc-8',
    name: 'Droguería Colombia',
    type: 'pharmacy',
    address: 'Calle 46 # 20-15, Centro',
    phone: '607-385-0123',
    hours: 'Lun-Dom 7:00-21:00',
    lat: 7.058,
    lng: -73.858,
    services: ['VIH'],
    isFree: false,
  },
];

export const chatFlow: { trigger: string; response: string; isRisk?: boolean; riskLevel?: 'low' | 'medium' | 'high'; tests?: string[]; riskDesc?: string }[] = [
  {
    trigger: 'default',
    response: 'Entiendo. Cuéntame un poco más sobre lo que estás sintiendo o lo que te preocupa. Cuanta más información me des, mejor podré orientarte.',
  },
  {
    trigger: 'molestia',
    response: 'Gracias por compartir eso. Sé que no siempre es fácil hablar de estas cosas. ¿Desde cuándo tienes esta molestia? ¿Hay algún otro síntoma que hayas notado?',
  },
  {
    trigger: 'tiempo',
    response: 'Vale, llevas un tiempo con esto. Basándome en lo que me cuentas, te recomendaría hacerte algunas pruebas para descartar cualquier infección de transmisión sexual. No es para alarmarte, es solo para estar seguros.',
  },
];

export const riskAssessment: { keywords: string[]; riskLevel: 'low' | 'medium' | 'high'; description: string; tests: string[] }[] = [
  {
    keywords: ['ardor', 'comezon', 'picazon', 'flujo', 'olor'],
    riskLevel: 'medium',
    description: 'Los síntomas que describes podrían indicar una infección tratable. No te alarmes, muchas ETS son curables con tratamiento temprano.',
    tests: ['Prueba de VIH (rápida)', 'Prueba de Sífilis', 'Examen general de flujo'],
  },
  {
    keywords: ['sin proteccion', 'condon', 'roto', 'accidente'],
    riskLevel: 'medium',
    description: 'Una exposición sin protección aumenta el riesgo, pero las pruebas tempranas son la mejor herramienta. Si fue hace menos de 72 horas, busca atención inmediata para PEP.',
    tests: ['Prueba de VIH (rápida)', 'Prueba de Sífilis', 'Prueba de Hepatitis B'],
  },
  {
    keywords: ['negativo', 'limpio', 'prevencion', 'proteger', 'cuidarme'],
    riskLevel: 'low',
    description: 'Es excelente que estés tomando precauciones. Un chequeo periódico es la mejor forma de cuidar tu salud sexual.',
    tests: ['Prueba de VIH (rápida)', 'Prueba de Sífilis'],
  },
  {
    keywords: ['granito', 'llaga', 'dolor', 'ampolla', 'ulcera'],
    riskLevel: 'high',
    description: 'Estos síntomas requieren atención médica pronto. No entres en pánico: la mayoría de condiciones son tratables, pero es importante actuar rápido.',
    tests: ['Prueba de VIH (rápida)', 'Prueba de Sífilis', 'Prueba de Hepatitis B', 'Examen físico por médico'],
  },
];

export function getAIResponse(userMessage: string): { text: string; isRisk?: boolean; riskLevel?: 'low' | 'medium' | 'high'; tests?: string[]; riskDesc?: string } {
  const lowerMsg = userMessage.toLowerCase();
  
  // Check for risk keywords
  for (const assessment of riskAssessment) {
    if (assessment.keywords.some(kw => lowerMsg.includes(kw))) {
      return {
        text: assessment.description,
        isRisk: true,
        riskLevel: assessment.riskLevel,
        tests: assessment.tests,
        riskDesc: assessment.description,
      };
    }
  }
  
  // Check flow triggers
  for (const flow of chatFlow) {
    if (flow.trigger !== 'default' && lowerMsg.includes(flow.trigger)) {
      return { text: flow.response };
    }
  }
  
  // Default response based on message length
  if (lowerMsg.length < 10) {
    return { text: 'Cuéntame más, estoy aquí para escucharte sin juzgar.' };
  }
  
  return { text: chatFlow[0].response };
}

export const suggestedPrompts = [
  'Tengo una molestia y no sé qué es',
  '¿Dónde puedo hacerme la prueba de VIH?',
  'Quiero saber más sobre protección',
  '¿Qué significa mi resultado?',
];
