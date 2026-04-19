export type Product = {
  id: number
  name: string
  category: string
  price: string
  oldPrice: string | null
  badge: string
  image: string
  description: string
  emoji: string
}

export const products: Product[] = [
  { id: 1, name: 'Nike Free Run', category: 'Corrida', price: 'R$ 349,90', oldPrice: 'R$ 499,90', badge: 'OFERTA', emoji: '👟', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&crop=center', description: 'Tênis de corrida leve e flexível com solado que imita o movimento natural do pé. Ideal para corredores que buscam liberdade de movimento.' },
  { id: 2, name: 'Nike Air Force Caramel', category: 'Lifestyle', price: 'R$ 289,90', oldPrice: null, badge: 'NOVO', emoji: '👟', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&crop=center', description: 'Clássico reinterpretado em colorway caramel exclusivo. Cabedal em couro premium com amortecimento Air para conforto o dia todo.' },
  { id: 3, name: 'Nike SuperRep Go', category: 'Academia', price: 'R$ 419,90', oldPrice: 'R$ 559,90', badge: 'OFERTA', emoji: '👟', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&crop=center', description: 'Desenvolvido para treinos de alta intensidade como HIIT e crossfit. Solado estável e cabedal respirável para máxima performance.' },
  { id: 4, name: 'Nike Kyrie Flytrap', category: 'Lifestyle', price: 'R$ 259,90', oldPrice: null, badge: 'TOP', emoji: '👟', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&h=600&fit=crop&crop=center', description: 'Inspirado no estilo de Kyrie Irving, combina performance de quadra com visual urbano. Ideal para quem quer atitude no visual.' },
  { id: 5, name: 'Puma Smash V2', category: 'Lifestyle', price: 'R$ 389,90', oldPrice: null, badge: 'NOVO', emoji: '👟', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop&crop=center', description: 'Tênis casual com design minimalista e couro sintético perfurado para máxima respirabilidade. Perfeito para o uso diário com muito estilo.' },
  { id: 6, name: 'Nike Air Max Urban', category: 'Lifestyle', price: 'R$ 319,90', oldPrice: 'R$ 399,90', badge: 'OFERTA', emoji: '👟', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=600&fit=crop&crop=center', description: 'O equilíbrio perfeito entre estilo urbano e conforto. Câmara de ar visível e design icônico para quem dita tendência nas ruas.' },
  { id: 7, name: 'Nike Air Max Neon', category: 'Lifestyle', price: 'R$ 449,90', oldPrice: null, badge: 'TOP', emoji: '👟', image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&crop=center', description: 'Versão ousada do Air Max com colorway neon vibrante. Para quem quer se destacar e não passa despercebido.' },
  { id: 8, name: 'Adidas Neon Boost', category: 'Corrida', price: 'R$ 229,90', oldPrice: 'R$ 299,90', badge: 'OFERTA', emoji: '👟', image: 'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&crop=center', description: 'Tecnologia Boost da Adidas em versão neon. Retorno de energia excepcional em cada passada para treinos e corridas de longa distância.' },
]

export const categories = ['Todos', 'Corrida', 'Lifestyle', 'Academia']