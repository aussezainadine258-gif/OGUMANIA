"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { services, siteConfig } from "@/lib/site"
import { Upload } from "lucide-react"

const prazoLabels: Record<string, string> = {
  urgente: "O quanto antes",
  "1-2-meses": "1 a 2 meses",
  "3-6-meses": "3 a 6 meses",
  "a-planear": "Ainda a planear",
}

export default function OrcamentoPage() {
  const [showOtherService, setShowOtherService] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [otherService, setOtherService] = useState("")
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    prazo: "",
    description: "",
  })

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const toggleService = (service: string, checked: boolean) => {
    setSelectedServices((current) =>
      checked ? [...current, service] : current.filter((item) => item !== service),
    )
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files).slice(0, 5)
      setSelectedFiles(filesArray)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const servicesText = [...selectedServices]
    if (showOtherService && otherService.trim()) {
      servicesText.push(`Outro: ${otherService.trim()}`)
    }

    const message = [
      "Olá OGUMANIA! Gostaria de pedir um orçamento.",
      `Nome: ${form.name}`,
      `Email: ${form.email}`,
      `Telefone: ${form.phone}`,
      `Serviços: ${servicesText.length > 0 ? servicesText.join(", ") : "Ainda não sei"}`,
      form.business ? `Tipo de negócio: ${form.business}` : "",
      form.prazo ? `Prazo desejado: ${prazoLabels[form.prazo] ?? form.prazo}` : "",
      form.description ? `Descrição: ${form.description}` : "",
      selectedFiles.length > 0
        ? `Referências: ${selectedFiles.length} ficheiro(s) para enviar em seguida`
        : "",
    ]
      .filter(Boolean)
      .join("\n")

    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Pede o teu orçamento gratuito</h1>
            <p className="text-muted-foreground text-base sm:text-lg">
              Preenche os detalhes abaixo e envia o pedido diretamente para o nosso WhatsApp. Entramos em contacto para
              preparar a melhor proposta para o teu negócio.
            </p>
          </div>

          <Card className="bg-card border-border">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4">Informação de Contacto</h2>

                  <div>
                    <Label htmlFor="name" className="text-foreground">
                      Nome
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className="bg-background border-input text-foreground"
                      placeholder="O teu nome completo"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="bg-background border-input text-foreground"
                      placeholder="o.teu.email@exemplo.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-foreground">
                      Telefone
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="bg-background border-input text-foreground"
                      placeholder="O teu número de telefone"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4">Serviço Pretendido</h2>

                  <div>
                    <Label className="text-foreground mb-3 block">Seleciona o(s) serviço(s) de que precisas</Label>
                    <div className="space-y-3">
                      {services.map((service, index) => {
                        const id = `servico-${index}`
                        return (
                          <div key={service.title} className="flex items-center space-x-2">
                            <Checkbox
                              id={id}
                              checked={selectedServices.includes(service.title)}
                              onCheckedChange={(checked) => toggleService(service.title, checked as boolean)}
                            />
                            <label htmlFor={id} className="text-foreground cursor-pointer">
                              {service.title}
                            </label>
                          </div>
                        )
                      })}
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="outro"
                          checked={showOtherService}
                          onCheckedChange={(checked) => setShowOtherService(checked as boolean)}
                        />
                        <label htmlFor="outro" className="text-foreground cursor-pointer">
                          Outro
                        </label>
                      </div>
                      {showOtherService && (
                        <Input
                          type="text"
                          value={otherService}
                          onChange={(e) => setOtherService(e.target.value)}
                          className="bg-background border-input text-foreground mt-2"
                          placeholder="Descreve o serviço de que precisas"
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4">Detalhes do Projeto</h2>

                  <div>
                    <Label htmlFor="negocio" className="text-foreground">
                      Tipo de negócio
                    </Label>
                    <Input
                      id="negocio"
                      type="text"
                      value={form.business}
                      onChange={(e) => updateField("business", e.target.value)}
                      className="bg-background border-input text-foreground"
                      placeholder="Ex.: loja, restaurante, clínica, empresa de serviços..."
                    />
                  </div>

                  <div>
                    <Label htmlFor="prazo" className="text-foreground">
                      Prazo desejado
                    </Label>
                    <Select value={form.prazo} onValueChange={(value) => updateField("prazo", value)}>
                      <SelectTrigger id="prazo" className="bg-background border-input text-foreground">
                        <SelectValue placeholder="Seleciona o prazo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="urgente">O quanto antes</SelectItem>
                        <SelectItem value="1-2-meses">1 a 2 meses</SelectItem>
                        <SelectItem value="3-6-meses">3 a 6 meses</SelectItem>
                        <SelectItem value="a-planear">Ainda a planear</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="descricao" className="text-foreground">
                      Descrição do projeto
                    </Label>
                    <Textarea
                      id="descricao"
                      rows={5}
                      value={form.description}
                      onChange={(e) => updateField("description", e.target.value)}
                      className="bg-background border-input text-foreground"
                      placeholder="Conta-nos o que precisas, que funcionalidades queres e o objetivo do projeto..."
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4">Referências</h2>

                  <div>
                    <Label htmlFor="photos" className="text-foreground">
                      Envia referências, logótipo ou documentos (máx. 5 ficheiros)
                    </Label>
                    <div className="mt-2">
                      <label
                        htmlFor="photos"
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-input border-dashed rounded-lg cursor-pointer bg-background hover:bg-muted transition-colors"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-10 h-10 mb-2 text-muted-foreground" />
                          <p className="mb-2 text-sm text-foreground/80">
                            <span className="font-semibold">Clica para enviar</span> ou arrasta os ficheiros para aqui
                          </p>
                          <p className="text-xs text-muted-foreground">PNG, JPG, JPEG, PDF ou DOC (MÁX. 5 ficheiros)</p>
                        </div>
                        <input
                          id="photos"
                          type="file"
                          className="hidden"
                          multiple
                          accept="image/*,.pdf,.doc,.docx"
                          onChange={handleFileChange}
                        />
                      </label>
                    </div>
                    {selectedFiles.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm text-foreground/80">{selectedFiles.length} ficheiro(s) selecionado(s):</p>
                        <ul className="text-xs text-muted-foreground mt-1">
                          {selectedFiles.map((file, index) => (
                            <li key={index}>{file.name}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <p className="text-sm text-muted-foreground mt-2">
                      O WhatsApp abre com os dados preenchidos, mas os ficheiros não são anexados automaticamente. Podes
                      enviá-los na conversa depois de abrir.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white text-lg py-6"
                  >
                    Enviar Pedido pelo WhatsApp
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Vais ser encaminhado para o WhatsApp da OGUMANIA ({siteConfig.whatsappDisplay}).
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
