// Demonstração não oficial. Preços indicativos, a confirmar com o estabelecimento.
export const BUSINESS = {
  "slug": "queroz-burger-braga",
  "storageKey": "queroz-burger-braga_cart_v1",
  "name": "Quero´Z Burger",
  "shortName": "Quero´Z",
  "neighborhood": "Braga, Portugal",
  "tagline": "Hambúrgueres em pão brioche, petiscos e sobremesa, pedidos pelo WhatsApp.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Quero´Z Burger",
  "address": "Braga",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Quero%C2%B4Z%20Burger%20Braga",
  "hoursText": "Horário a confirmar",
  "openLabel": "Demonstração",
  "closedLabel": "Demonstração",
  "ratingLabel": "Ver no Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "Para levar"
    },
    {
      "id": "mesa",
      "label": "Na mesa"
    },
    {
      "id": "delivery",
      "label": "Entrega"
    }
  ],
  "payments": [
    "MB Way",
    "Multibanco",
    "Dinheiro"
  ],
  "paymentSummary": "MB Way, Multibanco e dinheiro (a confirmar)",
  "highlights": [
    "Hambúrgueres em pão brioche",
    "Coxinhas e petiscos",
    "Pedido organizado direto no WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "burgers",
    "label": "Hambúrgueres"
  },
  "secondaryCta": {
    "categoryId": "petiscos",
    "label": "Petiscos"
  },
  "searchPlaceholder": "Pesquisar na ementa...",
  "footerSubtext": "Proposta de ementa digital, ainda não ativada.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Um link só",
      "title": "A ementa abre no telemóvel",
      "desc": "Sem descarregar aplicações: o cliente abre o link ou o código QR e vê fotos e preços.",
      "tip": "Funciona no Google Maps, Instagram e WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Sugestões no pedido",
      "title": "Bebida sugerida antes de enviar",
      "desc": "Ao rever o pedido, o cliente pode juntar uma bebida com um toque.",
      "tip": "Menos perguntas por mensagem."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Pedido no WhatsApp",
      "title": "Chega tudo organizado",
      "desc": "Artigos, quantidades, modalidade e forma de pagamento numa só mensagem."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sem comissões",
      "title": "Os pedidos são vossos",
      "desc": "A Quero´Z recebe os pedidos diretamente, sem comissão por pedido.",
      "tip": "Experimente montar um pedido."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "burgers",
    "name": "Hambúrgueres",
    "subtitle": "Pão brioche e molho especial"
  },
  {
    "id": "petiscos",
    "name": "Petiscos",
    "subtitle": "Para partilhar"
  },
  {
    "id": "final",
    "name": "Sobremesa e Bebidas",
    "subtitle": "Para fechar"
  }
]

export const FEATURED_IDS = [
  "bacon-bomb",
  "smash",
  "xbacon",
  "coxinha"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "agua"
]

export const ITEMS = [
  {
    "id": "bacon-bomb",
    "category": "burgers",
    "name": "X-Tudo",
    "price": 18.49,
    "image": "/images/bacon-bomb.webp",
    "desc": "O hambúrguer mais completo da casa.",
    "options": []
  },
  {
    "id": "smash",
    "category": "burgers",
    "name": "Triple Smash Bacon",
    "price": 18.45,
    "image": "/images/smash.webp",
    "desc": "Três carnes smash, queijo e bacon.",
    "options": [],
    "tag": "Para muita fome"
  },
  {
    "id": "xbacon",
    "category": "burgers",
    "name": "Master Bacon",
    "price": 17.99,
    "image": "/images/xbacon.webp",
    "desc": "Carne, queijo e bacon.",
    "options": []
  },
  {
    "id": "xsalada",
    "category": "burgers",
    "name": "X-Salada",
    "price": 18.0,
    "image": "/images/xsalada.webp",
    "desc": "Carne, queijo, alface e tomate.",
    "options": []
  },
  {
    "id": "crunch",
    "category": "burgers",
    "name": "Crunch",
    "price": 16.99,
    "image": "/images/crunch.webp",
    "desc": "Hambúrguer crocante da casa.",
    "options": []
  },
  {
    "id": "classic",
    "category": "burgers",
    "name": "Classic",
    "price": 16.49,
    "image": "/images/classic.webp",
    "desc": "O clássico da casa.",
    "options": []
  },
  {
    "id": "veggie",
    "category": "burgers",
    "name": "Vegetariano",
    "price": 16.99,
    "image": "/images/veggie.webp",
    "desc": "Opção sem carne.",
    "options": []
  },
  {
    "id": "coxinha",
    "category": "petiscos",
    "name": "Coxinha grande",
    "price": 4.5,
    "image": "/images/coxinha.webp",
    "desc": "Coxinha dourada.",
    "options": []
  },
  {
    "id": "fritas",
    "category": "petiscos",
    "name": "Batatas fritas",
    "price": 3.5,
    "image": "/images/fritas.webp",
    "desc": "Estaladiças.",
    "options": []
  },
  {
    "id": "fritas-cheddar",
    "category": "petiscos",
    "name": "Batatas com bacon e cheddar",
    "price": 6.49,
    "image": "/images/fritas-cheddar.webp",
    "desc": "Batata, cheddar e bacon.",
    "options": []
  },
  {
    "id": "onion",
    "category": "petiscos",
    "name": "Aros de cebola",
    "price": 3.9,
    "image": "/images/onion.webp",
    "desc": "Panados e estaladiços.",
    "options": []
  },
  {
    "id": "nuggets",
    "category": "petiscos",
    "name": "Nuggets",
    "price": 5.9,
    "image": "/images/nuggets.webp",
    "desc": "Porção de nuggets.",
    "options": []
  },
  {
    "id": "pudim",
    "category": "final",
    "name": "Pudim",
    "price": 3.5,
    "image": "/images/pudim.webp",
    "desc": "Pudim de leite com calda.",
    "options": []
  },
  {
    "id": "cola",
    "category": "final",
    "name": "Coca-Cola 330 ml",
    "price": 2.5,
    "image": "/images/cola.webp",
    "desc": "Lata fresca.",
    "options": []
  },
  {
    "id": "agua",
    "category": "final",
    "name": "Água",
    "price": 1.99,
    "image": "/images/agua.webp",
    "desc": "Fresca ou natural.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
