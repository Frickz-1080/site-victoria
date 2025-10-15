import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Flame, ShoppingCart, Heart, Star, Mail, Phone, MapPin, Leaf, Award, Users } from 'lucide-react'
import './App.css'

// Componente de Navegação
function Navigation() {
  const location = useLocation()
  
  return (
    <nav className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <Flame className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-primary">Natureza Essencial</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === '/' ? 'text-primary font-medium' : ''
              }`}
            >
              Início
            </Link>
            <Link 
              to="/velas" 
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === '/velas' ? 'text-primary font-medium' : ''
              }`}
            >
              Velas
            </Link>
            <Link 
              to="/sobre" 
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === '/sobre' ? 'text-primary font-medium' : ''
              }`}
            >
              Sobre Nós
            </Link>
          </div>
          
          <Button variant="outline" size="sm" className="flex items-center space-x-2">
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Carrinho</span>
          </Button>
        </div>
      </div>
    </nav>
  )
}

// Componente de Rodapé
function Footer() {
  return (
    <footer className="bg-muted mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Flame className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold text-primary">Natureza Essencial</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Criando atmosferas acolhedoras com velas artesanais de alta qualidade.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Início</Link></li>
              <li><Link to="/velas" className="text-muted-foreground hover:text-primary transition-colors">Velas</Link></li>
              <li><Link to="/sobre" className="text-muted-foreground hover:text-primary transition-colors">Sobre Nós</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>natureza_essencial@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(11) 9999-8888</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Rio de Janeiro, RJ</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Redes Sociais</h4>
            <p className="text-sm text-muted-foreground">
              @_naturezaessencial
            </p>
          </div>
        </div>
        
        <Separator className="my-8" />
        
        <div className="text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Natureza Essencial. Todos os direitos reservados. Site fictício para fins educacionais.</p>
        </div>
      </div>
    </footer>
  )
}

// Página Inicial
function HomePage() {
  const featuredProducts = [
    {
      name: "Coco",
      description: "Aroma tropical que traz leveza e calmaria",
      price: "R$ 42,90",
      image: "🕯️"
    },
    {
      name: "Canela",
      description: "Canela para relaxamento e melhorar o ânimo",
      price: "R$ 47,90",
      image: "🕯️"
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background to-muted py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Natureza Essencial
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Iluminando seus momentos com velas artesanais e essências exclusivas 
            para transformar seu ambiente em um refúgio de bem-estar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/velas">Descubra Nossas Velas</Link>
            </Button>
            <Button variant="outline" size="lg">
              Saiba Mais
            </Button>
          </div>
        </div>
      </section>

      {/* Introdução da Empresa */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Nossa Paixão por Criar Atmosferas Acolhedoras
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Na Natureza Essencial, acreditamos que cada momento merece ser especial. 
              Nossas velas artesanais são criadas com ingredientes naturais e muito carinho, 
              pensadas para despertar sensações e criar memórias afetivas através dos aromas.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ingredientes Naturais</h3>
              <p className="text-muted-foreground">
                Utilizamos apenas cera vegetal e óleos essenciais puros em nossas criações.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Produção Artesanal</h3>
              <p className="text-muted-foreground">
                Cada vela é cuidadosamente moldada à mão, garantindo qualidade única.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Bem-estar</h3>
              <p className="text-muted-foreground">
                Criamos experiências sensoriais que promovem relaxamento e harmonia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Velas em Destaquee
            </h2>
            <p className="text-lg text-muted-foreground">
              Conheça algumas de nossas criações mais especiais
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4">{product.image}</div>
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
                  <Button className="w-full">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Adicionar ao Carrinho
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              O que Nossos Clientes Dizem
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <CardTitle className="text-lg">Ana Silva</CardTitle>
                <CardDescription>Cliente desde 2023</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic">
                  "As velas da Natureza Essencial transformaram completamente o ambiente da minha casa. 
                  O aroma é incrível e dura muito tempo!"
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <CardTitle className="text-lg">Carlos Mendes</CardTitle>
                <CardDescription>Cliente desde 2022</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic">
                  "Qualidade excepcional! Uso as velas para relaxar após o trabalho. 
                  Recomendo para todos os amigos."
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <CardTitle className="text-lg">Marina Costa</CardTitle>
                <CardDescription>Cliente desde 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic">
                  "Presenteei minha mãe com um kit de velas e ela ficou encantada. 
                  Agora somos clientes fiéis!"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

// Página de Velas
function VelasPage() {
  const products = [
    {
      name: "Coco",
      description: "Em ambientes, seu aroma adocicado carrega leveza e delicadeza, tudo isso apoiado na tropicalidade dessa fruta, trazendo uma sensação de calmaria e leveza ao cômodo.",
      price: "R$ 42,90",
      image: "🕯️",
      category: "Leveza"
    },
    {
      name: "Canela",
      description: "O principal benefício do aroma de canela é a sua capacidade de melhorar o ânimo e reduzir o estresse. Estudos demonstram que o cheiro de canela reduz a ansiedade e promove a sensação de relaxamento.",
      price: "R$ 47,90",
      image: "🕯️",
      category: "Relaxamento"
    }
  ]

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Nossas Velas Artesanais
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Cada vela é cuidadosamente criada com cera vegetal de alta qualidade e óleos essenciais puros. 
            Descubra aromas únicos que transformarão seus momentos em experiências inesquecíveis.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="text-8xl mb-4">{product.image}</div>
                <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                <CardTitle className="text-xl">{product.name}</CardTitle>
                <CardDescription className="text-sm">{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
                <Button className="w-full">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Adicionar ao Carrinho
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 bg-muted/50 rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Por que Escolher Nossas Velas?
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <Leaf className="w-12 h-12 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-2">100% Natural</h3>
                <p className="text-sm text-muted-foreground">
                  Cera vegetal e óleos essenciais puros, sem parafina ou produtos químicos.
                </p>
              </div>
              <div className="text-center">
                <Award className="w-12 h-12 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Artesanal</h3>
                <p className="text-sm text-muted-foreground">
                  Cada vela é moldada à mão com técnicas tradicionais e muito cuidado.
                </p>
              </div>
              <div className="text-center">
                <Heart className="w-12 h-12 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Duração</h3>
                <p className="text-sm text-muted-foreground">
                  Queima limpa e uniforme, proporcionando até 40 horas de aroma.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Página Sobre
function SobrePage() {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Sobre a Natureza Essencial
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Conheça nossa história, valores e o que nos motiva a criar velas artesanais únicas.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Nossa História</h2>
            <p className="text-muted-foreground mb-4">
              A natureza essencial é uma empresa especializada em velas aromáticas, composta por Victória, Mariana, Manuele, Manuela, Alycia e Gabrielle. As nossas produções ocorrem de maneira artesanal, oq as tornam únicas, assim como o marmorizado e a sustentabilidade q são nossa marca registrada. Envolvemos os aromas, estética e o cuidado com a natureza em um só pote.
              Nosso intuito é proporcionar a cada um dos nossos clientes aconchego, bem-estar e uma experiência diferente de todas as outras ao acender nossas velas.
            </p>
          </div>
          <div className="text-center">
            <div className="text-9xl mb-4">🕯️</div>
            <p className="text-sm text-muted-foreground italic">
              "Cada vela conta uma história de dedicação e amor pelo que fazemos."
            </p>
          </div>
        </div>
        
        <div className="bg-muted/50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">
            Nossa Missão e Valores
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Heart className="w-6 h-6 text-accent mr-2" />
                Nossa Missão
              </h3>
              <p className="text-muted-foreground">
                Transformar ambientes e proporcionar momentos de bem-estar através de velas 
                artesanais de alta qualidade, criadas com ingredientes naturais e muito carinho, 
                para que cada pessoa possa criar suas próprias memórias afetivas através dos aromas.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Star className="w-6 h-6 text-accent mr-2" />
                Nossos Valores
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <Leaf className="w-4 h-4 text-accent mr-2" />
                  <span><strong>Sustentabilidade:</strong> Ingredientes naturais e embalagens eco-friendly</span>
                </li>
                <li className="flex items-center">
                  <Award className="w-4 h-4 text-accent mr-2" />
                  <span><strong>Qualidade:</strong> Excelência em cada detalhe do processo</span>
                </li>
                <li className="flex items-center">
                  <Heart className="w-4 h-4 text-accent mr-2" />
                  <span><strong>Bem-estar:</strong> Promover momentos de paz e relaxamento</span>
                </li>
                <li className="flex items-center">
                  <Users className="w-4 h-4 text-accent mr-2" />
                  <span><strong>Transparência:</strong> Honestidade em nossos processos e relacionamentos</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Processo de Produção</h2>
            <p className="text-muted-foreground mb-4">
              Nosso processo artesanal combina técnicas tradicionais com ingredientes de alta qualidade:
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-accent/20 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold">Seleção de Ingredientes</h4>
                  <p className="text-sm text-muted-foreground">
                    Utilizamos apenas cera de soja 100% natural e óleos essenciais puros, 
                    cuidadosamente selecionados por sua qualidade e origem.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-accent/20 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold">Criação das Essências</h4>
                  <p className="text-sm text-muted-foreground">
                    Cada aroma é desenvolvido através de combinações únicas de óleos essenciais, 
                    testadas e aperfeiçoadas ao longo do tempo.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-accent/20 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold">Moldagem Artesanal</h4>
                  <p className="text-sm text-muted-foreground">
                    Cada vela é moldada à mão, com pavios de algodão natural posicionados 
                    cuidadosamente para garantir queima uniforme.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-accent/20 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-bold text-sm">4</span>
                </div>
                <div>
                  <h4 className="font-semibold">Controle de Qualidade</h4>
                  <p className="text-sm text-muted-foreground">
                    Cada vela passa por rigoroso controle de qualidade antes de ser 
                    embalada e enviada aos nossos clientes.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              Entre em Contato
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">natureza_essencial@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">(11) 9999-8888</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Rio de Janeiro, RJ - Brasil</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">E-mail</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Mensagem</label>
                <textarea 
                  rows="4"
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Sua mensagem..."
                ></textarea>
              </div>
              <Button className="w-full">
                Enviar Mensagem
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente Principal
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/velas" element={<VelasPage />} />
            <Route path="/sobre" element={<SobrePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
