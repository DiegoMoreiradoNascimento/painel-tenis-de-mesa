"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Edit, Save, X, Bell, Volume2, VolumeX, Eye, Settings2, Trophy } from "lucide-react"
import { usePartidas } from "@/lib/partidas-context"

interface Partida {
  id: number
  hora: string
  mesa: string
  categoria: string
  atleta1: string
  clube1: string
  atleta2: string
  clube2: string
}

export default function GerenciadorChamadas() {
  const { partidas, setPartidas, audioHabilitado, setAudioHabilitado, tituloEvento, setTituloEvento, iniciarPiscada } =
    usePartidas()

  const [editandoPartida, setEditandoPartida] = useState<Partida | null>(null)
  const [editandoTitulo, setEditandoTitulo] = useState(false)
  const [novoTitulo, setNovoTitulo] = useState(tituloEvento)

  const handleSalvarPartida = (partida: Partida) => {
    setPartidas(partidas.map((p) => (p.id === partida.id ? partida : p)))
    setEditandoPartida(null)
    iniciarPiscada(partida.id)
  }

  const handleEditarPartida = (partida: Partida) => {
    setEditandoPartida({ ...partida })
    // Scroll para o topo para mostrar o formulário
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleChamarPartida = (partidaId: number) => {
    iniciarPiscada(partidaId)
  }

  const handleSalvarTitulo = () => {
    setTituloEvento(novoTitulo)
    setEditandoTitulo(false)
  }

  const handleCancelarTitulo = () => {
    setNovoTitulo(tituloEvento)
    setEditandoTitulo(false)
  }

  const FormularioPartida = ({
    partida,
    onSalvar,
    onCancelar,
  }: {
    partida: Partida
    onSalvar: (partida: Partida) => void
    onCancelar: () => void
  }) => {
    const [formData, setFormData] = useState(partida)

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      onSalvar(formData)
    }

    return (
      <div className="bg-white rounded-lg p-4 sm:p-6 shadow-lg border-2 border-red-300">
        <div className="mb-4 pb-4 border-b border-red-200">
          <h3 className="text-lg sm:text-xl font-bold text-red-600 flex items-center gap-2">
            <Edit className="w-5 h-5" />
            Editando Partida {partida.id}
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <Label htmlFor="hora" className="text-base font-semibold text-gray-700 mb-2 block">
                ⏰ Horário da Partida
              </Label>
              <Input
                id="hora"
                type="time"
                value={formData.hora}
                onChange={(e) => setFormData((prev) => ({ ...prev, hora: e.target.value }))}
                className="h-14 text-lg font-mono bg-white border-2 border-gray-300 focus:border-red-500"
              />
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <Label htmlFor="mesa" className="text-base font-semibold text-gray-700 mb-2 block">
                🏓 Número da Mesa
              </Label>
              <Input
                id="mesa"
                value={formData.mesa}
                onChange={(e) => setFormData((prev) => ({ ...prev, mesa: e.target.value }))}
                placeholder="Ex: 01, 02, 03..."
                className="h-14 text-lg bg-white border-2 border-gray-300 focus:border-red-500"
              />
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <Label htmlFor="categoria" className="text-base font-semibold text-gray-700 mb-2 block">
                🏆 Categoria
              </Label>
              <Input
                id="categoria"
                value={formData.categoria}
                onChange={(e) => setFormData((prev) => ({ ...prev, categoria: e.target.value }))}
                placeholder="Ex: ABSOLUTO A, SUB 15 MASCULINO..."
                className="h-14 text-lg bg-white border-2 border-gray-300 focus:border-red-500"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="text-lg font-bold text-blue-700 mb-4 flex items-center gap-2">👤 Primeiro Atleta</h4>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="atleta1" className="text-base font-semibold text-gray-700 mb-2 block">
                    Nome Completo
                  </Label>
                  <Input
                    id="atleta1"
                    value={formData.atleta1}
                    onChange={(e) => setFormData((prev) => ({ ...prev, atleta1: e.target.value }))}
                    placeholder="Digite o nome do atleta"
                    className="h-14 text-lg bg-white border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
                <div>
                  <Label htmlFor="clube1" className="text-base font-semibold text-gray-700 mb-2 block">
                    Clube/Equipe
                  </Label>
                  <Input
                    id="clube1"
                    value={formData.clube1}
                    onChange={(e) => setFormData((prev) => ({ ...prev, clube1: e.target.value }))}
                    placeholder="Digite o nome do clube"
                    className="h-14 text-lg bg-white border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
              <h4 className="text-lg font-bold text-green-700 mb-4 flex items-center gap-2">👤 Segundo Atleta</h4>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="atleta2" className="text-base font-semibold text-gray-700 mb-2 block">
                    Nome Completo
                  </Label>
                  <Input
                    id="atleta2"
                    value={formData.atleta2}
                    onChange={(e) => setFormData((prev) => ({ ...prev, atleta2: e.target.value }))}
                    placeholder="Digite o nome do atleta"
                    className="h-14 text-lg bg-white border-2 border-gray-300 focus:border-green-500"
                  />
                </div>
                <div>
                  <Label htmlFor="clube2" className="text-base font-semibold text-gray-700 mb-2 block">
                    Clube/Equipe
                  </Label>
                  <Input
                    id="clube2"
                    value={formData.clube2}
                    onChange={(e) => setFormData((prev) => ({ ...prev, clube2: e.target.value }))}
                    placeholder="Digite o nome do clube"
                    className="h-14 text-lg bg-white border-2 border-gray-300 focus:border-green-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-gray-200">
            <Button type="submit" className="bg-red-600 hover:bg-red-700 h-14 text-lg font-bold shadow-lg">
              <Save className="w-6 h-6 mr-3" />💾 Salvar e Chamar Partida
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancelar}
              className="h-14 text-lg font-medium border-2 border-gray-300 hover:bg-gray-50 bg-transparent"
            >
              <X className="w-6 h-6 mr-3" />❌ Cancelar Edição
            </Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-2 sm:p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2 bg-white h-12 px-4 shadow-sm">
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Voltar ao Menu</span>
                <span className="sm:hidden">Voltar</span>
              </Button>
            </Link>

            <Button
              variant="outline"
              onClick={() => setAudioHabilitado(!audioHabilitado)}
              className={`h-12 px-4 shadow-sm ${
                audioHabilitado
                  ? "border-green-500 text-green-600 hover:bg-green-50 bg-white"
                  : "border-red-500 text-red-600 hover:bg-red-50 bg-white"
              }`}
            >
              {audioHabilitado ? (
                <>
                  <Volume2 className="w-5 h-5 mr-2" />
                  <span className="hidden sm:inline">Som Ativo</span>
                  <span className="sm:hidden">Som</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-5 h-5 mr-2" />
                  <span className="hidden sm:inline">Som Desligado</span>
                  <span className="sm:hidden">Mudo</span>
                </>
              )}
            </Button>
          </div>

          <Link href="/visualizadordechamadas" className="w-full">
            <Button
              variant="outline"
              className="flex items-center justify-center gap-3 border-2 border-blue-500 text-blue-600 hover:bg-blue-50 bg-white w-full h-14 text-lg font-semibold shadow-sm"
            >
              <Eye className="w-6 h-6" />📺 Ver Tela de Chamadas
            </Button>
          </Link>
        </div>

        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-green-600" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600">Gerenciador de Partidas</h1>
            <Trophy className="w-8 h-8 text-green-600" />
          </div>

          {editandoTitulo ? (
            <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-yellow-300 max-w-2xl mx-auto">
              <Label htmlFor="titulo" className="text-base font-semibold text-gray-700 mb-2 block">
                🏆 Título do Evento
              </Label>
              <Input
                id="titulo"
                value={novoTitulo}
                onChange={(e) => setNovoTitulo(e.target.value)}
                placeholder="Digite o título do evento"
                className="h-12 text-lg mb-4 border-2 border-gray-300 focus:border-yellow-500"
              />
              <div className="flex gap-2">
                <Button onClick={handleSalvarTitulo} className="bg-green-600 hover:bg-green-700 flex-1 h-10">
                  <Save className="w-4 h-4 mr-2" />
                  Salvar
                </Button>
                <Button variant="outline" onClick={handleCancelarTitulo} className="flex-1 h-10 bg-transparent">
                  <X className="w-4 h-4 mr-2" />
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <p className="text-gray-600 text-sm sm:text-base">{tituloEvento}</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditandoTitulo(true)}
                className="text-gray-500 hover:text-gray-700 p-1"
              >
                <Settings2 className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {editandoPartida && (
            <FormularioPartida
              partida={editandoPartida}
              onSalvar={handleSalvarPartida}
              onCancelar={() => setEditandoPartida(null)}
            />
          )}

          <div className="space-y-4">
            {partidas.map((partida) => (
              <Card key={partida.id} className="border-2 border-red-200 shadow-sm bg-white">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg sm:text-xl font-bold text-red-600 flex items-center gap-2">
                        🏓 Partida {partida.id}
                      </h3>
                      <div className="text-2xl font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded-lg">
                        {partida.hora}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between">
                        <span className="font-semibold text-gray-600">🏓 Mesa:</span>
                        <span className="font-bold text-lg">{partida.mesa}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-gray-600">🏆 Categoria:</span>
                        <span className="font-bold text-right">{partida.categoria}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-800 mb-1">{partida.atleta1}</div>
                          <div className="text-sm text-blue-600">({partida.clube1})</div>
                        </div>
                      </div>

                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-800 mb-1">{partida.atleta2}</div>
                          <div className="text-sm text-green-600">({partida.clube2})</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                      <Button
                        variant="outline"
                        onClick={() => handleEditarPartida(partida)}
                        className="border-2 border-red-600 text-red-600 hover:bg-red-50 flex-1 h-12 text-base font-semibold"
                      >
                        <Edit className="w-5 h-5 mr-2" />
                        ✏️ Editar
                      </Button>
                      <Button
                        onClick={() => handleChamarPartida(partida.id)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white flex-1 h-12 text-base font-semibold shadow-lg"
                      >
                        <Bell className="w-5 h-5 mr-2" />📢 Chamar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
