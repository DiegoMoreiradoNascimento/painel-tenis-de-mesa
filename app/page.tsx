"use client"

import { useState } from "react"

import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Edit, Eye, Save, X, Bell, Settings, Trophy } from "lucide-react"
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

export default function SistemaChamadaAtletas() {
  const {
    partidas,
    setPartidas,
    editandoPartida,
    setEditandoPartida,
    activeTab,
    setActiveTab,
    partidasPiscando,
    setPartidasPiscando,
    audioHabilitado,
    setAudioHabilitado,
    tituloEvento,
  } = usePartidas()

  // Função para criar e tocar o som
  const tocarSom = () => {
    if (!audioHabilitado) return

    try {
      // Criar um contexto de áudio
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()

      // Criar um oscilador para gerar o tom
      const oscilador = audioContext.createOscillator()
      const ganho = audioContext.createGain()

      // Conectar oscilador -> ganho -> saída
      oscilador.connect(ganho)
      ganho.connect(audioContext.destination)

      // Configurar o som (tom de chamada)
      oscilador.frequency.setValueAtTime(800, audioContext.currentTime) // Frequência alta
      oscilador.type = "sine" // Onda senoidal suave

      // Configurar volume
      ganho.gain.setValueAtTime(0.3, audioContext.currentTime)
      ganho.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)

      // Tocar o som
      oscilador.start(audioContext.currentTime)
      oscilador.stop(audioContext.currentTime + 0.3)

      // Repetir o som 3 vezes com intervalo
      setTimeout(() => {
        if (audioHabilitado) {
          const oscilador2 = audioContext.createOscillator()
          const ganho2 = audioContext.createGain()
          oscilador2.connect(ganho2)
          ganho2.connect(audioContext.destination)
          oscilador2.frequency.setValueAtTime(1000, audioContext.currentTime)
          oscilador2.type = "sine"
          ganho2.gain.setValueAtTime(0.3, audioContext.currentTime)
          ganho2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
          oscilador2.start(audioContext.currentTime)
          oscilador2.stop(audioContext.currentTime + 0.3)
        }
      }, 400)

      setTimeout(() => {
        if (audioHabilitado) {
          const oscilador3 = audioContext.createOscillator()
          const ganho3 = audioContext.createGain()
          oscilador3.connect(ganho3)
          ganho3.connect(audioContext.destination)
          oscilador3.frequency.setValueAtTime(800, audioContext.currentTime)
          oscilador3.type = "sine"
          ganho3.gain.setValueAtTime(0.3, audioContext.currentTime)
          ganho3.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
          oscilador3.start(audioContext.currentTime)
          oscilador3.stop(audioContext.currentTime + 0.3)
        }
      }, 800)
    } catch (error) {
      console.log("Áudio não suportado neste navegador")
    }
  }

  const handleSalvarPartida = (partida: Partida) => {
    setPartidas((prev) => prev.map((p) => (p.id === partida.id ? partida : p)))
    setEditandoPartida(null)

    // Fazer a partida piscar quando salva
    iniciarPiscada(partida.id)
  }

  const handleEditarPartida = (partida: Partida) => {
    setEditandoPartida({ ...partida })
    setActiveTab("cadastrar")
  }

  const iniciarPiscada = (partidaId: number) => {
    setPartidasPiscando((prev) => new Set(prev).add(partidaId))

    // Tocar som quando inicia a piscada
    tocarSom()

    // Para de piscar após 10 segundos
    setTimeout(() => {
      setPartidasPiscando((prev) => {
        const newSet = new Set(prev)
        newSet.delete(partidaId)
        return newSet
      })
    }, 10000)
  }

  const handleChamarPartida = (partidaId: number) => {
    iniciarPiscada(partidaId)
    setActiveTab("visualizar") // Muda para a aba de visualização para ver o efeito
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
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="hora">Hora</Label>
            <Input
              id="hora"
              value={formData.hora}
              onChange={(e) => setFormData((prev) => ({ ...prev, hora: e.target.value }))}
              placeholder="08:00"
            />
          </div>
          <div>
            <Label htmlFor="mesa">Mesa</Label>
            <Input
              id="mesa"
              value={formData.mesa}
              onChange={(e) => setFormData((prev) => ({ ...prev, mesa: e.target.value }))}
              placeholder="01"
            />
          </div>
          <div>
            <Label htmlFor="categoria">Categoria</Label>
            <Input
              id="categoria"
              value={formData.categoria}
              onChange={(e) => setFormData((prev) => ({ ...prev, categoria: e.target.value }))}
              placeholder="ABSOLUTO A"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-red-600">Atleta 1</h3>
            <div>
              <Label htmlFor="atleta1">Nome do Atleta</Label>
              <Input
                id="atleta1"
                value={formData.atleta1}
                onChange={(e) => setFormData((prev) => ({ ...prev, atleta1: e.target.value }))}
                placeholder="Nome do Atleta 1"
              />
            </div>
            <div>
              <Label htmlFor="clube1">Clube</Label>
              <Input
                id="clube1"
                value={formData.clube1}
                onChange={(e) => setFormData((prev) => ({ ...prev, clube1: e.target.value }))}
                placeholder="Nome do Clube"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-red-600">Atleta 2</h3>
            <div>
              <Label htmlFor="atleta2">Nome do Atleta</Label>
              <Input
                id="atleta2"
                value={formData.atleta2}
                onChange={(e) => setFormData((prev) => ({ ...prev, atleta2: e.target.value }))}
                placeholder="Nome do Atleta 2"
              />
            </div>
            <div>
              <Label htmlFor="clube2">Clube</Label>
              <Input
                id="clube2"
                value={formData.clube2}
                onChange={(e) => setFormData((prev) => ({ ...prev, clube2: e.target.value }))}
                placeholder="Nome do Clube"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button type="submit" className="bg-red-600 hover:bg-red-700">
            <Save className="w-4 h-4 mr-2" />
            Salvar
          </Button>
          <Button type="button" variant="outline" onClick={onCancelar}>
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
        </div>
      </form>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Trophy className="w-8 h-8 text-red-600" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-red-600 text-center">
              Sistema de Chamada de Atletas
            </h1>
            <Trophy className="w-8 h-8 text-red-600" />
          </div>
          <p className="text-gray-600 font-semibold">{tituloEvento}</p>
          <p className="text-gray-500">Gerencie e visualize as chamadas das partidas em tempo real</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
          <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
              </div>
              <CardTitle className="text-lg sm:text-xl md:text-2xl text-blue-600 text-center">
                Visualizador de Chamadas
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Tela dedicada para exibir as chamadas das partidas com efeitos visuais e sonoros. Ideal para projetores
                e telas de exibição.
              </p>
              <Link href="/visualizadordechamadas">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <Eye className="w-4 h-4 mr-2" />
                  Abrir Visualizador
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Settings className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              </div>
              <CardTitle className="text-lg sm:text-xl md:text-2xl text-green-600 text-center">
                Gerenciador de Partidas
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Interface administrativa para editar informações das partidas e fazer chamadas. Controle total do
                sistema.
              </p>
              <Link href="/gerenciadordechamadas">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <Settings className="w-4 h-4 mr-2" />
                  Abrir Gerenciador
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="border-2 border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="text-center text-yellow-800">💡 Como Usar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-xs sm:text-sm">
              <div>
                <h3 className="font-semibold text-yellow-800 mb-2">📺 Para Exibição:</h3>
                <ul className="space-y-1 text-yellow-700">
                  <li>
                    • Abra o <strong>Visualizador</strong> em uma tela/projetor
                  </li>
                  <li>• Deixe em tela cheia para melhor visualização</li>
                  <li>• As chamadas aparecerão automaticamente</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-yellow-800 mb-2">⚙️ Para Controle:</h3>
                <ul className="space-y-1 text-yellow-700">
                  <li>
                    • Use o <strong>Gerenciador</strong> em outro dispositivo
                  </li>
                  <li>• Edite informações das partidas</li>
                  <li>• Clique em "Chamar" para ativar o piscar</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mt-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="visualizar" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Visualizar Chamadas
            </TabsTrigger>
            <TabsTrigger value="cadastrar" className="flex items-center gap-2">
              <Edit className="w-4 h-4" />
              Gerenciar Partidas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visualizar" className="mt-6">
            <div className="bg-white rounded-lg shadow-xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-red-600 border-4 border-red-600 p-4 rounded-lg bg-red-50 uppercase tracking-wide">
                  {tituloEvento}
                </h2>
              </div>

              <div className="space-y-6">
                {partidas.map((partida) => (
                  <div
                    key={partida.id}
                    className={`border-2 border-red-600 rounded-lg overflow-hidden bg-white transition-all duration-300 ${
                      partidasPiscando.has(partida.id)
                        ? "animate-pulse bg-yellow-100 border-yellow-500 shadow-lg shadow-yellow-300/50"
                        : ""
                    }`}
                  >
                    <div
                      className={`p-4 border-b-2 border-red-600 ${
                        partidasPiscando.has(partida.id) ? "bg-yellow-200 border-yellow-500" : "bg-red-50"
                      }`}
                    >
                      <div className="flex flex-wrap gap-3">
                        <div
                          className={`border-2 px-3 py-2 rounded font-semibold text-sm ${
                            partidasPiscando.has(partida.id)
                              ? "border-yellow-600 bg-yellow-50"
                              : "border-red-600 bg-white"
                          }`}
                        >
                          <span className={partidasPiscando.has(partida.id) ? "text-yellow-700" : "text-red-600"}>
                            HORA:
                          </span>{" "}
                          {partida.hora}
                        </div>
                        <div
                          className={`border-2 px-3 py-2 rounded font-semibold text-sm ${
                            partidasPiscando.has(partida.id)
                              ? "border-yellow-600 bg-yellow-50"
                              : "border-red-600 bg-white"
                          }`}
                        >
                          <span className={partidasPiscando.has(partida.id) ? "text-yellow-700" : "text-red-600"}>
                            MESA:
                          </span>{" "}
                          {partida.mesa}
                        </div>
                        <div
                          className={`border-2 px-3 py-2 rounded font-semibold text-sm ${
                            partidasPiscando.has(partida.id)
                              ? "border-yellow-600 bg-yellow-50"
                              : "border-red-600 bg-white"
                          }`}
                        >
                          <span className={partidasPiscando.has(partida.id) ? "text-yellow-700" : "text-red-600"}>
                            CATEGORIA:
                          </span>{" "}
                          {partida.categoria}
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-center gap-8">
                        <div className="text-center flex-1">
                          <div
                            className={`text-lg font-bold mb-1 ${
                              partidasPiscando.has(partida.id) ? "text-yellow-800" : "text-gray-800"
                            }`}
                          >
                            {partida.atleta1}
                          </div>
                          <div
                            className={`text-sm italic ${
                              partidasPiscando.has(partida.id) ? "text-yellow-700" : "text-gray-600"
                            }`}
                          >
                            ({partida.clube1})
                          </div>
                        </div>
                        <div
                          className={`text-3xl font-bold ${
                            partidasPiscando.has(partida.id) ? "text-yellow-600" : "text-red-600"
                          }`}
                        >
                          X
                        </div>
                        <div className="text-center flex-1">
                          <div
                            className={`text-lg font-bold mb-1 ${
                              partidasPiscando.has(partida.id) ? "text-yellow-800" : "text-gray-800"
                            }`}
                          >
                            {partida.atleta2}
                          </div>
                          <div
                            className={`text-sm italic ${
                              partidasPiscando.has(partida.id) ? "text-yellow-700" : "text-gray-600"
                            }`}
                          >
                            ({partida.clube2})
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="cadastrar" className="mt-6">
            <div className="space-y-6">
              {editandoPartida && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-600">Editando Partida {editandoPartida.id}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormularioPartida
                      partida={editandoPartida}
                      onSalvar={handleSalvarPartida}
                      onCancelar={() => setEditandoPartida(null)}
                    />
                  </CardContent>
                </Card>
              )}

              <div className="grid gap-4">
                {partidas.map((partida) => (
                  <Card key={partida.id} className="border-red-200">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg text-red-600">
                          Partida {partida.id} - {partida.hora}
                        </CardTitle>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditarPartida(partida)}
                            className="border-red-600 text-red-600 hover:bg-red-50"
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleChamarPartida(partida.id)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white"
                          >
                            <Bell className="w-4 h-4 mr-2" />
                            Chamar
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="font-semibold text-gray-600">Mesa:</span> {partida.mesa}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-600">Categoria:</span> {partida.categoria}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-600">Atleta 1:</span> {partida.atleta1} (
                          {partida.clube1})
                        </div>
                        <div>
                          <span className="font-semibold text-gray-600">Atleta 2:</span> {partida.atleta2} (
                          {partida.clube2})
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
