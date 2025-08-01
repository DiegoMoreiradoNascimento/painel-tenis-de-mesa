"use client"

import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from "react"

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

interface PartidasContextType {
  partidas: Partida[]
  setPartidas: (partidas: Partida[]) => void
  partidasPiscando: Set<number>
  setPartidasPiscando: (piscando: Set<number>) => void
  audioHabilitado: boolean
  setAudioHabilitado: (habilitado: boolean) => void
  tituloEvento: string
  setTituloEvento: (titulo: string) => void
  iniciarPiscada: (partidaId: number) => void
  tocarSom: () => void
}

const PartidasContext = createContext<PartidasContextType | undefined>(undefined)

const partidasIniciais: Partida[] = [
  {
    id: 1,
    hora: "08:00",
    mesa: "01",
    categoria: "ABSOLUTO A",
    atleta1: "ATLETA 1",
    clube1: "CLUBE",
    atleta2: "ATLETA 2",
    clube2: "CLUBE",
  },
  {
    id: 2,
    hora: "08:25",
    mesa: "12",
    categoria: "ABSOLUTO B FEMININO",
    atleta1: "ATLETA 1",
    clube1: "CLUBE",
    atleta2: "ATLETA 2",
    clube2: "CLUBE",
  },
  {
    id: 3,
    hora: "09:00",
    mesa: "03",
    categoria: "SUB 15 MASCULINO",
    atleta1: "ATLETA 1",
    clube1: "CLUBE",
    atleta2: "ATLETA 2",
    clube2: "CLUBE",
  },
]

export function PartidasProvider({ children }: { children: ReactNode }) {
  const [partidas, setPartidas] = useState<Partida[]>(partidasIniciais)
  const [partidasPiscando, setPartidasPiscando] = useState<Set<number>>(new Set())
  const [audioHabilitado, setAudioHabilitado] = useState(true)
  const [tituloEvento, setTituloEvento] = useState("Copa Brasil de Tênis de Mesa - 2025")
  const [isInitialized, setIsInitialized] = useState(false)

  // Canal de comunicação entre abas
  const [broadcastChannel, setBroadcastChannel] = useState<BroadcastChannel | null>(null)

  // Refs para evitar loops infinitos
  const isUpdatingFromStorage = useRef(false)
  const isUpdatingFromBroadcast = useRef(false)

  // Inicializar BroadcastChannel
  useEffect(() => {
    if (typeof window !== "undefined") {
      const channel = new BroadcastChannel("copa-brasil-sync")
      setBroadcastChannel(channel)

      // Escutar mensagens de outras abas
      channel.onmessage = (event) => {
        const { type, data } = event.data

        // Marcar que estamos atualizando via broadcast
        isUpdatingFromBroadcast.current = true

        switch (type) {
          case "PISCAR_PARTIDA":
            setPartidasPiscando((prev) => new Set(prev).add(data.partidaId))
            if (data.tocarSom) {
              tocarSomLocal()
            }
            // Para de piscar após 10 segundos (2 ciclos de 5 segundos)
            setTimeout(() => {
              setPartidasPiscando((prev) => {
                const newSet = new Set(prev)
                newSet.delete(data.partidaId)
                return newSet
              })
            }, 10000)
            break

          case "ATUALIZAR_PARTIDAS":
            setPartidas(data.partidas)
            break

          case "ATUALIZAR_AUDIO":
            setAudioHabilitado(data.audioHabilitado)
            break

          case "ATUALIZAR_TITULO":
            setTituloEvento(data.tituloEvento)
            break
        }

        // Reset flag após um pequeno delay
        setTimeout(() => {
          isUpdatingFromBroadcast.current = false
        }, 100)
      }

      return () => {
        channel.close()
      }
    }
  }, [])

  // Carregar dados do localStorage apenas uma vez na inicialização
  useEffect(() => {
    if (typeof window !== "undefined" && !isInitialized) {
      const partidasSalvas = localStorage.getItem("partidas-tenis-mesa")
      const audioSalvo = localStorage.getItem("audio-habilitado")
      const tituloSalvo = localStorage.getItem("titulo-evento")

      if (partidasSalvas) {
        try {
          const parsedPartidas = JSON.parse(partidasSalvas)
          setPartidas(parsedPartidas)
        } catch (error) {
          console.error("Erro ao carregar partidas do localStorage:", error)
        }
      }

      if (audioSalvo) {
        try {
          const parsedAudio = JSON.parse(audioSalvo)
          setAudioHabilitado(parsedAudio)
        } catch (error) {
          console.error("Erro ao carregar configuração de áudio do localStorage:", error)
        }
      }

      if (tituloSalvo) {
        try {
          const parsedTitulo = JSON.parse(tituloSalvo)
          setTituloEvento(parsedTitulo)
        } catch (error) {
          console.error("Erro ao carregar título do localStorage:", error)
        }
      }

      setIsInitialized(true)
    }
  }, [isInitialized])

  // Salvar partidas no localStorage e notificar outras abas
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      isInitialized &&
      !isUpdatingFromStorage.current &&
      !isUpdatingFromBroadcast.current
    ) {
      localStorage.setItem("partidas-tenis-mesa", JSON.stringify(partidas))

      // Notificar outras abas sobre a mudança
      if (broadcastChannel) {
        broadcastChannel.postMessage({
          type: "ATUALIZAR_PARTIDAS",
          data: { partidas },
        })
      }
    }
  }, [partidas, isInitialized, broadcastChannel])

  // Salvar configuração de áudio no localStorage e notificar outras abas
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      isInitialized &&
      !isUpdatingFromStorage.current &&
      !isUpdatingFromBroadcast.current
    ) {
      localStorage.setItem("audio-habilitado", JSON.stringify(audioHabilitado))

      // Notificar outras abas sobre a mudança
      if (broadcastChannel) {
        broadcastChannel.postMessage({
          type: "ATUALIZAR_AUDIO",
          data: { audioHabilitado },
        })
      }
    }
  }, [audioHabilitado, isInitialized, broadcastChannel])

  // Salvar título do evento no localStorage e notificar outras abas
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      isInitialized &&
      !isUpdatingFromStorage.current &&
      !isUpdatingFromBroadcast.current
    ) {
      localStorage.setItem("titulo-evento", JSON.stringify(tituloEvento))

      // Notificar outras abas sobre a mudança
      if (broadcastChannel) {
        broadcastChannel.postMessage({
          type: "ATUALIZAR_TITULO",
          data: { tituloEvento },
        })
      }
    }
  }, [tituloEvento, isInitialized, broadcastChannel])

  // Escutar mudanças no localStorage de outras abas
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleStorageChange = (e: StorageEvent) => {
        // Evitar loops infinitos
        if (isUpdatingFromBroadcast.current) return

        isUpdatingFromStorage.current = true

        if (e.key === "partidas-tenis-mesa" && e.newValue) {
          try {
            const newPartidas = JSON.parse(e.newValue)
            setPartidas(newPartidas)
          } catch (error) {
            console.error("Erro ao processar partidas do storage event:", error)
          }
        }

        if (e.key === "audio-habilitado" && e.newValue) {
          try {
            const newAudio = JSON.parse(e.newValue)
            setAudioHabilitado(newAudio)
          } catch (error) {
            console.error("Erro ao processar áudio do storage event:", error)
          }
        }

        if (e.key === "titulo-evento" && e.newValue) {
          try {
            const newTitulo = JSON.parse(e.newValue)
            setTituloEvento(newTitulo)
          } catch (error) {
            console.error("Erro ao processar título do storage event:", error)
          }
        }

        // Reset flag após um pequeno delay
        setTimeout(() => {
          isUpdatingFromStorage.current = false
        }, 100)
      }

      window.addEventListener("storage", handleStorageChange)
      return () => window.removeEventListener("storage", handleStorageChange)
    }
  }, [])

  const tocarSomLocal = () => {
    if (!audioHabilitado) return

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()

      // Função para criar um bip individual
      const criarBip = (frequencia: number, delay: number, duracao = 0.4) => {
        setTimeout(() => {
          if (audioHabilitado) {
            const oscilador = audioContext.createOscillator()
            const ganho = audioContext.createGain()
            oscilador.connect(ganho)
            ganho.connect(audioContext.destination)
            oscilador.frequency.setValueAtTime(frequencia, audioContext.currentTime)
            oscilador.type = "sine"
            ganho.gain.setValueAtTime(0.4, audioContext.currentTime)
            ganho.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duracao)
            oscilador.start(audioContext.currentTime)
            oscilador.stop(audioContext.currentTime + duracao)
          }
        }, delay)
      }

      // 2 CICLOS DE CHAMADA - cada ciclo com 4 bips
      // CICLO 1 (0-2 segundos)
      criarBip(800, 0, 0.3) // Bip 1
      criarBip(1000, 400, 0.3) // Bip 2
      criarBip(800, 800, 0.3) // Bip 3
      criarBip(1200, 1200, 0.3) // Bip 4

      // CICLO 2 (5-7 segundos)
      criarBip(800, 5000, 0.3) // Bip 1
      criarBip(1000, 5400, 0.3) // Bip 2
      criarBip(800, 5800, 0.3) // Bip 3
      criarBip(1200, 6200, 0.3) // Bip 4 (final)
    } catch (error) {
      console.log("Áudio não suportado neste navegador")
    }
  }

  const tocarSom = () => {
    tocarSomLocal()
  }

  const iniciarPiscada = (partidaId: number) => {
    // Piscar na aba atual
    setPartidasPiscando((prev) => new Set(prev).add(partidaId))
    tocarSomLocal()

    // Notificar outras abas
    if (broadcastChannel) {
      broadcastChannel.postMessage({
        type: "PISCAR_PARTIDA",
        data: { partidaId, tocarSom: true },
      })
    }

    // Para de piscar após 10 segundos (2 ciclos completos)
    setTimeout(() => {
      setPartidasPiscando((prev) => {
        const newSet = new Set(prev)
        newSet.delete(partidaId)
        return newSet
      })
    }, 10000)
  }

  return (
    <PartidasContext.Provider
      value={{
        partidas,
        setPartidas,
        partidasPiscando,
        setPartidasPiscando,
        audioHabilitado,
        setAudioHabilitado,
        tituloEvento,
        setTituloEvento,
        iniciarPiscada,
        tocarSom,
      }}
    >
      {children}
    </PartidasContext.Provider>
  )
}

export function usePartidas() {
  const context = useContext(PartidasContext)
  if (context === undefined) {
    throw new Error("usePartidas deve ser usado dentro de um PartidasProvider")
  }
  return context
}
