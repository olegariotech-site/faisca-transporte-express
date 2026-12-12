export const whatsapp = Object.freeze({
  number: '5519989214305',
  messages: Object.freeze({
    general: 'Olá, Faísca Transporte Express! Conheci a empresa pelo site e gostaria de informações sobre os serviços de transporte.',
    moto: 'Olá, Faísca Transporte Express! Acessei o site e gostaria de pedir uma cotação de motoboy para uma entrega.',
    fiorino: 'Olá, Faísca Transporte Express! Acessei o site e gostaria de solicitar uma cotação de frete com Fiorino.',
    caminhao: 'Olá, Faísca Transporte Express! Acessei o site e gostaria de solicitar uma cotação para transporte de cargas com caminhão.',
    empresa: 'Olá, Faísca Transporte Express! Gostaria de consultar a disponibilidade para coletas recorrentes ou programadas da minha empresa.',
    rota: 'Olá, Faísca Transporte Express! Quero consultar uma rota de coleta e entrega em Campinas e região.',
    cotacao: 'Olá, Faísca Transporte Express! Gostaria de uma cotação e preciso de orientação para escolher o veículo.',
  }),
});

export function whatsappUrl(message) {
  const url = new URL(whatsapp.number, 'https://wa.me/');
  url.searchParams.set('text', message);
  return url.href;
}
