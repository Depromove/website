"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, TrendingUp, Users, Target, Zap, Star, Phone, Mail } from "lucide-react"
import Image from "next/image"

export default function DepromoteLanding() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <Image
              src="https://i.ibb.co/gZHqqFX6/logo-depro.jpg"
              alt="Logo Depromove"
              width={40}
              height={40}
              className="rounded-lg shadow-lg"
              crossOrigin="anonymous"
            />
            <span className="text-xl font-bold text-primary">Depromove</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
              className="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
            >
              Serviços
            </button>
            <button
              onClick={() => document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" })}
              className="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
            >
              Sobre
            </button>
            <button
              onClick={() => document.getElementById("depoimentos")?.scrollIntoView({ behavior: "smooth" })}
              className="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
            >
              Depoimentos
            </button>
            <button
              onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
              className="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
            >
              Contato
            </button>
          </nav>
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={() => window.open("https://wa.me/5561993179117", "_blank")}
          >
            Fale Conosco
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-primary via-primary/95 to-primary/80">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4 text-white">
                <div className="space-y-2">
                  <Badge className="bg-white/20 text-white border-white/30 w-fit">
                    Soluções Completas para Empresas
                  </Badge>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Tudo que sua empresa precisa para <span className="text-yellow-300">se alavancar</span>
                  </h1>
                  <p className="max-w-[600px] text-white/90 md:text-xl">
                    Na Depromove, oferecemos soluções completas de marketing digital, consultoria empresarial e
                    estratégias de crescimento para levar seu negócio ao próximo nível.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90"
                    onClick={() => window.open("https://wa.me/5561993179117", "_blank")}
                  >
                    Começar Agora
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                    onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Conhecer Serviços
                  </Button>
                </div>
                <div className="flex items-center space-x-4 pt-4">
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={`hero-star-${i}`} className="h-4 w-4 fill-yellow-300 text-yellow-300" />
                    ))}
                  </div>
                  <span className="text-sm text-white/80">Mais de 170 empresas atendidas</span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="https://i.ibb.co/SXnJ9nCP/Chat-GPT-Image-31-de-jul-de-2025-20-55-13.png"
                  alt="Dashboard de crescimento empresarial Depromove"
                  width={600}
                  height={400}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover shadow-2xl"
                  crossOrigin="anonymous"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge className="bg-primary/10 text-primary">Nossos Serviços</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Soluções Completas para seu Negócio</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Oferecemos tudo que sua empresa precisa para crescer de forma sustentável e alcançar resultados
                  extraordinários.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 xl:grid-cols-4">
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="flex flex-col items-center space-y-4 p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Presença Online & Conversão</h3>
                  <p className="text-center text-muted-foreground">
                    Desenvolvemos sua presença digital completa com sites, e-commerce e landing pages otimizadas para
                    conversão.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Criação de sites institucionais
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Desenvolvimento de e-commerce
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Landing pages e páginas de captura
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Mockups e portfólios online
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="flex flex-col items-center space-y-4 p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Design & Identidade Visual</h3>
                  <p className="text-center text-muted-foreground">
                    Criamos identidades visuais marcantes e materiais gráficos profissionais para fortalecer sua marca.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Identidade visual completa
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Materiais impressos
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Apresentações profissionais
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Design gráfico personalizado
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="flex flex-col items-center space-y-4 p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Marketing Digital & Conteúdo</h3>
                  <p className="text-center text-muted-foreground">
                    Produzimos conteúdo estratégico e campanhas digitais para aumentar seu engajamento e vendas.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Criação de conteúdo para redes sociais
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Produção de vídeos e reels
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Artes para redes sociais
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Design para anúncios pagos
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="flex flex-col items-center space-y-4 p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Marketing Estratégico</h3>
                  <p className="text-center text-muted-foreground">
                    Desenvolvemos estratégias personalizadas de marketing para posicionar sua marca e maximizar
                    resultados.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Plano de marketing para pequenas empresas
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Pesquisa de concorrência e posicionamento
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Funis de vendas automatizados
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Diferenciação de mercado
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="sobre" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary w-fit">Sobre a Depromove</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Sua parceira no crescimento empresarial
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  Com anos de experiência no mercado, a Depromove se especializou em oferecer soluções completas para
                  empresas que buscam crescimento sustentável e resultados excepcionais.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 w-full max-w-md">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">170+ Clientes</h4>
                    <p className="text-sm text-muted-foreground">Empresas atendidas</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">300% ROI</h4>
                    <p className="text-sm text-muted-foreground">Retorno médio</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="depoimentos" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge className="bg-primary/10 text-primary">Depoimentos</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">O que nossos clientes dizem</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Veja como a Depromove transformou negócios e ajudou empresas a alcançarem seus objetivos.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={`testimonial-1-star-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "A Depromove transformou completamente nossa estratégia digital. Em 6 meses, aumentamos nossas
                    vendas em 250%."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">MR</span>
                    </div>
                    <div>
                      <p className="font-semibold">Maria Rodriguez</p>
                      <p className="text-sm text-muted-foreground">CEO, TechStart</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={`testimonial-2-star-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "Profissionais excepcionais! A consultoria da Depromove nos ajudou a otimizar processos e reduzir
                    custos em 40%."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">JS</span>
                    </div>
                    <div>
                      <p className="font-semibold">João Silva</p>
                      <p className="text-sm text-muted-foreground">Diretor, Indústria XYZ</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={`testimonial-3-star-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "Recomendo a Depromove para qualquer empresa que queira crescer. Resultados comprovados e
                    atendimento excepcional."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">AC</span>
                    </div>
                    <div>
                      <p className="font-semibold">Ana Costa</p>
                      <p className="text-sm text-muted-foreground">Fundadora, E-commerce Plus</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center text-white">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Pronto para alavancar sua empresa?</h2>
                <p className="mx-auto max-w-[600px] text-white/90 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Entre em contato conosco hoje mesmo e descubra como podemos transformar seu negócio.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <form className="flex gap-2">
                  
                  
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contato" className="w-full py-12 bg-gray-900 text-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold">
                  D
                </div>
                <span className="text-xl font-bold">Depromove</span>
              </div>
              <p className="text-gray-400">
                Sua parceira no crescimento empresarial. Oferecemos soluções completas para alavancar seu negócio.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Serviços</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Presença Online & Conversão</li>
                <li>Design & Identidade Visual</li>
                <li>Marketing Digital & Conteúdo</li>
                <li>Marketing Estratégico</li>
                <li>Consultoria Empresarial</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Sobre Nós</li>
                <li>Nossa Equipe</li>
                <li>Cases de Sucesso</li>
                <li>Blog</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contato</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>  (61) 99317-9117</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>depromovesuporte@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Depromove. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
