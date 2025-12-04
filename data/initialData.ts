import { Collection, Author } from '../types';

export const AUTHORS: Record<string, Author> = {
  admin: { id: 'auth-1', name: 'Time Wine Locals', role: 'Editor', avatarUrl: 'https://ui-avatars.com/api/?name=Wine+Locals&background=991b1b&color=fff' },
  julia: { id: 'auth-2', name: 'Julia Coney', role: 'Jornalista de Vinhos', avatarUrl: 'https://i.pravatar.cc/150?u=julia' },
  eric: { id: 'auth-3', name: 'Eric Asimov', role: 'Crítico Chefe', avatarUrl: 'https://i.pravatar.cc/150?u=eric' },
  gabi: { id: 'auth-4', name: 'Gabi Frizon', role: 'Sommelier', avatarUrl: 'https://i.pravatar.cc/150?u=gabi' },
};

// HELPER para criar placeholders
const lorem = "Uma experiência única que define o terroir uruguaio. Combinando tradição e modernidade, este local oferece vinhos excepcionais e uma hospitalidade calorosa típica da região.";

// --- NÍVEL 1: ESSENCIAIS (8 Coleções) ---

export const INITIAL_COLLECTIONS: Collection[] = [
  // 1. Bodegas Clássicas
  {
    id: 'uy-ess-1',
    title: 'Bodegas Clássicas do Uruguai',
    subtitle: 'As catedrais do vinho que você precisa conhecer.',
    description: 'O ponto de partida para qualquer viagem enológica ao Uruguai. Estas são as marcas que colocaram o país no mapa mundial, combinando arquitetura histórica com vinhos premiados.',
    images: [
      'https://images.unsplash.com/photo-1534234828563-025083a72558?q=80&w=2832&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2000&auto=format&fit=crop'
    ],
    authors: [AUTHORS.admin],
    type: 'Essencial',
    guideGroup: 'essential',
    perfectFor: ['História', 'Primeira Viagem'],
    items: [
      { id: 'uy-bod-1', title: 'Bodega Garzón', type: 'Ícone Moderno', city: 'Maldonado', description: 'A vinícola mais ambiciosa do Uruguai. Arquitetura premiada e vinhos de classe mundial.', images: ['https://bodegagarzon.com/wp-content/uploads/2019/07/arquitectura-bodega-garzon-1.jpg'], perfectFor: ['Arquitetura', 'Restaurante'] },
      { id: 'uy-bod-2', title: 'Bodega Bouza', type: 'Boutique', city: 'Montevidéu', description: 'Vinhos de precisão e uma coleção de carros clássicos a minutos da capital.', images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/da/67/03/bodega-bouza.jpg?w=1200&h=-1&s=1'], perfectFor: ['Perto da Cidade', 'Carros Antigos'] },
      { id: 'uy-bod-3', title: 'Juanicó', type: 'Histórica', city: 'Canelones', description: 'O berço do vinho uruguaio moderno e lar do ícone Preludio.', images: ['https://establecimientojuanico.com/wp-content/uploads/2021/04/Cava-Preludio-Juanico.jpg'], perfectFor: ['História', 'Cavas Subterrâneas'] }
    ]
  },
  // 2. Eventos e Novidades
  {
    id: 'uy-ess-2',
    title: 'Eventos e Novidades da Temporada',
    subtitle: 'O que está acontecendo agora no Uruguai.',
    description: 'De festivais de colheita a inaugurações de novos wine bars. Mantenha-se atualizado com o calendário vibrante da temporada 2025-26.',
    images: ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop'],
    authors: [AUTHORS.gabi],
    type: 'Agenda',
    guideGroup: 'essential',
    perfectFor: ['Social', 'Festivais'],
    items: [
      { id: 'uy-evt-1', title: 'Festival da Vindima em Garzón', type: 'Evento', city: 'Maldonado', description: 'Fevereiro traz a festa da colheita mais exclusiva do país.', images: ['https://images.unsplash.com/photo-1464039397837-d7d5d6109131?q=80&w=2000'], perfectFor: ['Festa', 'Colheita'] },
      { id: 'uy-evt-2', title: 'Noite de San Juan nas Vinícolas', type: 'Celebração', city: 'Várias', description: 'Fogueiras e vinho tinto para celebrar o solstício de inverno em junho.', images: ['https://images.unsplash.com/photo-1517022812141-23620dba5c23?q=80&w=2000'], perfectFor: ['Inverno', 'Fogo'] }
    ]
  },
  // 3. Restaurantes Imperdíveis
  {
    id: 'uy-ess-3',
    title: 'Restaurantes Imperdíveis',
    subtitle: 'Onde a gastronomia encontra os melhores vinhos.',
    description: 'Uma seleção de mesas onde a carta de vinhos é tão protagonista quanto o prato. Do fogo de chão de Francis Mallmann aos bistrôs costeiros.',
    images: ['https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000'],
    authors: [AUTHORS.julia],
    type: 'Gastronomia',
    guideGroup: 'essential',
    perfectFor: ['Jantar', 'Harmonização'],
    items: [
      { id: 'uy-rest-1', title: 'Parador La Huella', type: 'Restaurante de Praia', city: 'José Ignacio', description: 'O restaurante de praia mais famoso da América Latina. Carta de vinhos oceânicos incrível.', images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000'], perfectFor: ['Pé na areia', 'Badalação'] },
      { id: 'uy-rest-2', title: '1921 Restaurant (Sofitel)', type: 'Fine Dining', city: 'Montevidéu', description: 'Luxo clássico em Carrasco com uma adega profunda de safras antigas.', images: ['https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2000'], perfectFor: ['Sofisticação', 'Datas Especiais'] }
    ]
  },
  // 4. Vinhos Ícones
  {
    id: 'uy-ess-4',
    title: 'Vinhos Ícones do Uruguai',
    subtitle: 'As garrafas que contam a história do país.',
    description: 'Estes vinhos transcendem a safra; são lendas engarrafadas. Se você quer entender o potencial máximo do Uruguai, comece por aqui.',
    images: ['https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2000'],
    authors: [AUTHORS.eric],
    type: 'Seleção de Vinhos',
    guideGroup: 'essential',
    perfectFor: ['Colecionadores', 'Presente'],
    items: [
      { id: 'uy-icon-1', title: 'Preludio Barrel Select', type: 'Tinto de Guarda', city: 'Familia Deicas', description: 'O primeiro vinho uruguaio pensado para longa guarda. Um clássico absoluto.', images: ['https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2000'], perfectFor: ['Adega', 'Jantar'] },
      { id: 'uy-icon-2', title: 'Balasto', type: 'Blend', city: 'Bodega Garzón', description: 'O ícone de Garzón, vendido na Place de Bordeaux. Potência e elegância do granito.', images: ['https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=2000'], perfectFor: ['Investimento', 'Luxo'] }
    ]
  },
  // 5. Top 5 Tannats
  {
    id: 'uy-ess-5',
    title: 'TOP 5 Tannats',
    subtitle: 'A uva rainha em suas melhores expressões.',
    description: 'Esqueça a fama de rústico. O Tannat moderno é elegante, vibrante e complexo. Selecionamos as 5 melhores expressões da temporada.',
    images: ['https://images.unsplash.com/photo-1559563362-c667ba5f5480?q=80&w=2000'],
    authors: [AUTHORS.admin],
    type: 'Hit List',
    guideGroup: 'essential',
    perfectFor: ['Carnes', 'Inverno'],
    items: [
      { id: 'uy-tan-1', title: 'Bouza Tannat B6', type: 'Tinto', city: 'Montevidéu', description: 'Um clássico parcelar. Potente, escuro e com potencial de guarda infinito.', images: ['https://images.unsplash.com/photo-1580910543639-6689d71c4801?q=80&w=2000'], perfectFor: ['Churrasco'] },
      { id: 'uy-tan-2', title: 'Pisano RPF Tannat', type: 'Tinto', city: 'Progreso', description: 'A família Pisano domina a arte do Tannat. O RPF é a referência de qualidade constante.', images: ['https://images.unsplash.com/photo-1606758671607-6b64d0d0f73b?q=80&w=2000'], perfectFor: ['Jantar de Domingo'] }
    ]
  },
  // 6. Top 5 Albariños
  {
    id: 'uy-ess-6',
    title: 'TOP 5 Albariños',
    subtitle: 'O novo branco favorito do Uruguai.',
    description: 'A brisa do Atlântico fez do Uruguai a segunda casa mundial da Albariño. Vinhos salinos, elétricos e perfeitos para frutos do mar.',
    images: ['https://images.unsplash.com/photo-1572569722368-2c262a5b6720?q=80&w=2000'],
    authors: [AUTHORS.gabi],
    type: 'Hit List',
    guideGroup: 'essential',
    perfectFor: ['Verão', 'Frutos do Mar'],
    items: [
      { id: 'uy-alb-1', title: 'Bodega Garzón Reserva Albariño', type: 'Branco', city: 'Garzón', description: 'O vinho que mostrou ao mundo o potencial do Albariño uruguaio. Mineral e fresco.', images: ['https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=2000'], perfectFor: ['Piscina', 'Peixe'] },
      { id: 'uy-alb-2', title: 'Cerro del Toro Albariño', type: 'Branco', city: 'Piriápolis', description: 'Literalmente cultivado de frente para o mar. Salinidade pura.', images: ['https://images.unsplash.com/photo-1605646356743-30533509d3d9?q=80&w=2000'], perfectFor: ['Pôr do Sol'] }
    ]
  },
  // 7. Vinhos Achados
  {
    id: 'uy-ess-7',
    title: 'Vinhos "Achados" Autênticos',
    subtitle: 'Pequenos produtores, grandes surpresas.',
    description: 'Fora do roteiro turístico, estes produtores estão fazendo vinhos naturais, laranjas e de intervenção mínima que encantam os sommeliers.',
    images: ['https://images.unsplash.com/photo-1505933618451-f7614d026131?q=80&w=2000'],
    authors: [AUTHORS.julia],
    type: 'Descoberta',
    guideGroup: 'essential',
    perfectFor: ['Aventureiros', 'Hipsters'],
    items: [
      { id: 'uy-und-1', title: 'Nakkal Wines', type: 'Vinho Natural', city: 'Canelones', description: 'Jovens enólogos resgatando vinhedos antigos e fazendo vinhos sem maquiagem.', images: ['https://images.unsplash.com/photo-1615887023596-635e80dc6843?q=80&w=2000'], perfectFor: ['Wine Bar'] }
    ]
  },
  // 8. Custo Benefício
  {
    id: 'uy-ess-8',
    title: 'Ótimo Custo Benefício',
    subtitle: 'Beba muito bem sem gastar uma fortuna.',
    description: 'O Uruguai oferece valores incríveis se você souber onde procurar. Vinhos de dia a dia que entregam muito mais do que custam.',
    images: ['https://images.unsplash.com/photo-1560506728-66276233512e?q=80&w=2000'],
    authors: [AUTHORS.admin],
    type: 'Smart Buy',
    guideGroup: 'essential',
    perfectFor: ['Dia a Dia', 'Churrasco'],
    items: [
      { id: 'uy-val-1', title: 'Don Pascual Reserve Tannat', type: 'Tinto', city: 'Juanicó', description: 'Um grampo na mesa dos uruguaios. Confiável, frutado e acessível.', images: ['https://images.unsplash.com/photo-1559055883-93d39cc90231?q=80&w=2000'], perfectFor: ['Pizza', 'Burger'] }
    ]
  },

  // --- NÍVEL 2: TERROIRS (Exemplos filtrados por Região) ---

  // MONTEVIDÉU
  {
    id: 'uy-ter-mvd-1',
    title: 'Bodegas Urbanas de Montevidéu',
    subtitle: 'Vinho dentro da cidade.',
    description: 'Você não precisa ir longe. Montevidéu tem vinícolas históricas dentro de seus limites.',
    images: ['https://images.unsplash.com/photo-1574950578143-a58c68bb34b5?q=80&w=2000'],
    authors: [AUTHORS.admin],
    type: 'Guia Regional',
    guideGroup: 'terroir',
    region: 'Montevidéu',
    perfectFor: ['Uber', 'Tarde Livre'],
    items: [
      { id: 'uy-mvd-1', title: 'Bodega Bouza', type: 'Vinícola', city: 'Montevidéu', description: 'Refinamento perto do centro.', images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/da/67/03/bodega-bouza.jpg?w=1200&h=-1&s=1'], perfectFor: ['Almoço'] },
      { id: 'uy-mvd-2', title: 'Spinoglio', type: 'Vinícola', city: 'Montevidéu', description: 'Uma "Catedral do Vinho" recuperada. Vinhos vibrantes e um parque lindo.', images: ['https://images.unsplash.com/photo-1569083352281-09d8f9991921?q=80&w=2000'], perfectFor: ['Família'] }
    ]
  },
  
  // CANELONES
  {
    id: 'uy-ter-can-1',
    title: 'O Coração de Canelones',
    subtitle: 'Onde nasce a maioria do vinho uruguaio.',
    description: 'A terra do Tannat. Canelones concentra a maior parte da produção e as vinícolas familiares mais tradicionais.',
    images: ['https://images.unsplash.com/photo-1534234828563-025083a72558?q=80&w=2000'],
    authors: [AUTHORS.eric],
    type: 'Guia Regional',
    guideGroup: 'terroir',
    region: 'Canelones',
    perfectFor: ['Tradição', 'Imersão'],
    items: [
      { id: 'uy-can-1', title: 'Artesana', type: 'Vinícola', city: 'Las Brujas', description: 'Famosa por introduzir Zinfandel no Uruguai. Vinhos femininos e potentes.', images: ['https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2000'], perfectFor: ['Algo Diferente'] },
      { id: 'uy-can-2', title: 'Pizzorno', type: 'Vinícola & Pousada', city: 'Canelones', description: 'Uma das melhores experiências de hospitalidade. Fique para dormir.', images: ['https://images.unsplash.com/photo-1560448204-603b3fc33ddc?q=80&w=2000'], perfectFor: ['Hospedagem'] }
    ]
  },

  // MALDONADO / PUNTA DEL ESTE / JOSÉ IGNACIO
  {
    id: 'uy-ter-punta-1',
    title: 'Rota do Vinho de Maldonado',
    subtitle: 'Vinhos com brisa do mar e glamour.',
    description: 'A nova fronteira. Solos de granito, brisa oceânica e vinícolas de arquitetura espetacular perto de Punta del Este.',
    images: ['https://images.unsplash.com/photo-1528823872057-9c018a7a7553?q=80&w=2000'],
    authors: [AUTHORS.gabi],
    type: 'Guia Regional',
    guideGroup: 'terroir',
    region: 'Punta del Este',
    perfectFor: ['Vistas', 'Luxo'],
    items: [
      { id: 'uy-pun-1', title: 'Alto de la Ballena', type: 'Vinícola', city: 'Maldonado', description: 'Pioneiros na Serra da Baleia. Vista para a Laguna del Sauce.', images: ['https://images.unsplash.com/photo-1528823872057-9c018a7a7553?q=80&w=2000'], perfectFor: ['Pôr do Sol'] },
      { id: 'uy-pun-2', title: 'Viña Edén', type: 'Vinícola', city: 'Pueblo Edén', description: 'Vinícola gravitacional moderna na rota de Pueblo Edén. Vinhos minerais.', images: ['https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?q=80&w=2000'], perfectFor: ['Design'] }
    ]
  },

  // CARMELO
  {
    id: 'uy-ter-carm-1',
    title: 'Carmelo: A Toscana Uruguaia',
    subtitle: 'Charme ribeirinho e tranquilidade.',
    description: 'No encontro dos rios, Carmelo oferece um ritmo mais lento, perfeito para andar de bicicleta entre vinhedos.',
    images: ['https://images.unsplash.com/photo-1533552079361-9c606558667a?q=80&w=2000'],
    authors: [AUTHORS.julia],
    type: 'Guia Regional',
    guideGroup: 'terroir',
    region: 'Carmelo',
    perfectFor: ['Romance', 'Relax'],
    items: [
      { id: 'uy-carm-1', title: 'Narbona', type: 'Wine Lodge', city: 'Carmelo', description: 'O ícone de Carmelo. Relais & Châteaux com vinhos clássicos e doce de leite famoso.', images: ['https://images.unsplash.com/photo-1560448204-603b3fc33ddc?q=80&w=2000'], perfectFor: ['Estadia de Luxo'] },
      { id: 'uy-carm-2', title: 'Campotinto', type: 'Posada', city: 'Carmelo', description: 'Charme rústico-chique no meio das vinhas.', images: ['https://images.unsplash.com/photo-1505933618451-f7614d026131?q=80&w=2000'], perfectFor: ['Piquenique'] }
    ]
  }
];