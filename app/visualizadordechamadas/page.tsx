"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Volume2, VolumeX } from "lucide-react"
import { usePartidas } from "@/lib/partidas-context"

export default function VisualizadorChamadas() {
  const { partidas, partidasPiscando, audioHabilitado, setAudioHabilitado, tituloEvento } = usePartidas()

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 to-teal-200 p-4">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-8">
          <Link href="/">
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-white border-teal-600 text-teal-700 hover:bg-teal-50"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Menu
            </Button>
          </Link>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setAudioHabilitado(!audioHabilitado)}
            className={`bg-white ${
              audioHabilitado
                ? "border-green-500 text-green-600 hover:bg-green-50"
                : "border-red-500 text-red-600 hover:bg-red-50"
            }`}
          >
            {audioHabilitado ? (
              <>
                <Volume2 className="w-4 h-4 mr-2" />
                Som Ativo
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 mr-2" />
                Som Desligado
              </>
            )}
          </Button>
        </div>

        {/* Header do Evento - SEM PISCAR */}
        <div className="mb-8">
          <div className="bg-teal-700 text-white text-center py-6 px-8 rounded-t-2xl font-bold text-2xl sm:text-3xl md:text-4xl uppercase tracking-wider shadow-lg">
            {tituloEvento}
          </div>
        </div>

        {/* Lista de Partidas */}
        <div className="space-y-6">
          {partidas.map((partida) => (
            <div
              key={partida.id}
              className={`bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 ${
                partidasPiscando.has(partida.id)
                  ? "animate-pulse shadow-2xl shadow-yellow-400/50 ring-4 ring-yellow-400"
                  : ""
              }`}
            >
              {/* Barra de Informações */}
              <div
                className={`px-6 py-4 flex flex-wrap items-center justify-between gap-4 transition-all duration-300 ${
                  partidasPiscando.has(partida.id) ? "bg-yellow-600" : "bg-teal-700"
                }`}
              >
                {/* Horário */}
                <div
                  className={`px-4 py-2 rounded-lg font-bold text-2xl sm:text-3xl transition-all duration-300 ${
                    partidasPiscando.has(partida.id)
                      ? "bg-white text-yellow-800 border-2 border-yellow-800"
                      : "bg-white text-teal-800 border-2 border-teal-800"
                  }`}
                >
                  {partida.hora}
                </div>

                {/* Mesa */}
                <div
                  className={`px-4 py-2 rounded-lg font-bold text-xl sm:text-2xl transition-all duration-300 ${
                    partidasPiscando.has(partida.id) ? "bg-white text-red-600" : "bg-white text-red-600"
                  }`}
                >
                  <span className="text-red-600">MESA:</span> <span className="text-black">{partida.mesa}</span>
                </div>

                {/* Categoria */}
                <div
                  className={`px-4 py-2 rounded-lg font-bold text-lg sm:text-xl transition-all duration-300 ${
                    partidasPiscando.has(partida.id) ? "bg-white text-red-600" : "bg-white text-red-600"
                  }`}
                >
                  <span className="text-red-600">CATEGORIA:</span>{" "}
                  <span className="text-black">{partida.categoria}</span>
                </div>
              </div>

              {/* Área dos Atletas */}
              <div className="px-8 py-8 bg-white">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
                  {/* Atleta 1 */}
                  <div className="text-center flex-1">
                    <div
                      className={`text-3xl sm:text-4xl md:text-5xl font-black mb-2 uppercase tracking-wide transition-all duration-300 ${
                        partidasPiscando.has(partida.id) ? "text-yellow-800" : "text-black"
                      }`}
                    >
                      {partida.atleta1}
                    </div>
                    <div
                      className={`text-lg sm:text-xl font-medium transition-all duration-300 ${
                        partidasPiscando.has(partida.id) ? "text-yellow-700" : "text-gray-600"
                      }`}
                    >
                      ({partida.clube1})
                    </div>
                  </div>

                  {/* VS */}
                  <div
                    className={`text-5xl sm:text-6xl md:text-7xl font-black transition-all duration-300 ${
                      partidasPiscando.has(partida.id) ? "text-yellow-600" : "text-red-600"
                    }`}
                  >
                    X
                  </div>

                  {/* Atleta 2 */}
                  <div className="text-center flex-1">
                    <div
                      className={`text-3xl sm:text-4xl md:text-5xl font-black mb-2 uppercase tracking-wide transition-all duration-300 ${
                        partidasPiscando.has(partida.id) ? "text-yellow-800" : "text-black"
                      }`}
                    >
                      {partida.atleta2}
                    </div>
                    <div
                      className={`text-lg sm:text-xl font-medium transition-all duration-300 ${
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

        {/* Espaçamento inferior */}
        <div className="h-8"></div>
      </div>
    </div>
  )
}
