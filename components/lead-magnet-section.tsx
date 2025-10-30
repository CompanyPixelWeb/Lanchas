"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LeadMagnetSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Baixe nosso catálogo de lanchas 2025</h2>
          <p className="text-xl text-white/90 mb-8 font-mono text-pretty">
            Fotos, fichas técnicas e condições especiais de lançamento.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <Label htmlFor="name" className="text-white">
                Nome completo
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-white text-foreground"
                required
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-white">
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white text-foreground"
                required
              />
            </div>
            <div>
              <Label htmlFor="phone" className="text-white">
                Telefone (WhatsApp)
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-white text-foreground"
                required
              />
            </div>
            <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-primary font-semibold">
              Baixar Catálogo
            </Button>
          </form>

          <p className="text-sm text-white/70 mt-4 font-mono">Envio imediato — sem compromisso.</p>
        </div>
      </div>
    </section>
  )
}
