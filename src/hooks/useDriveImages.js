import { useState, useEffect } from 'react'
import { GOOGLE_DRIVE_CONFIG } from '../../config.js'

// Configuração - Use apenas os IDs das pastas, não URLs completos
const DRIVE_FOLDERS = GOOGLE_DRIVE_CONFIG.FOLDERS

// API Key do Google Drive
const API_KEY = GOOGLE_DRIVE_CONFIG.API_KEY

// Função para buscar imagens do Google Drive usando a API
async function fetchDriveImages(folderId) {
  try {
    // URL da API do Google Drive para listar arquivos de uma pasta
    const url = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+mimeType+contains+'image/'&key=${API_KEY}&fields=files(id,name,webViewLink,webContentLink,thumbnailLink)`

    console.log(`Buscando imagens da pasta: ${folderId}`)

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`)
    }

    const data = await response.json()

    if (data.error) {
      console.error("Erro na API do Google Drive:", data.error)
      return { error: data.error.message }
    }

    console.log(
      `Encontrados ${
        data.files ? data.files.length : 0
      } arquivos na pasta ${folderId}`
    )
    return { files: data.files || [] }
  } catch (error) {
    console.error("Erro ao buscar imagens do Google Drive:", error)
    return { error: error.message }
  }
}

// Função para gerar URL de visualização direta do Google Drive
function getDirectImageUrl(fileId) {
  // Método 1: URL de thumbnail (mais confiável)
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`
}

// Função para formatar o nome do projeto
function formatProjectName(filename) {
  return filename
    .split(".")[0]
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase())
}

export const useDriveImages = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadAllProjects = async () => {
      setLoading(true)
      setError(null)

      try {
        // Buscar imagens de todas as categorias
        const [monteResult, padraoResult, exclusivaResult] = await Promise.all([
          fetchDriveImages(DRIVE_FOLDERS.monte),
          fetchDriveImages(DRIVE_FOLDERS.padrao),
          fetchDriveImages(DRIVE_FOLDERS.exclusiva),
        ])

        // Verificar erros
        const errors = []
        if (monteResult.error) errors.push(`Pegue e Monte: ${monteResult.error}`)
        if (padraoResult.error)
          errors.push(`Decoração Padrão: ${padraoResult.error}`)
        if (exclusivaResult.error)
          errors.push(`Decoração Exclusiva: ${exclusivaResult.error}`)

        if (errors.length > 0) {
          console.error("Erros ao carregar imagens:", errors)
          setError(errors.join("; "))
          return
        }

        // Processar resultados
        const projetosMonte = monteResult.files.map((image) => ({
          id: image.id,
          name: formatProjectName(image.name),
          imageUrl: getDirectImageUrl(image.id),
          category: "monte",
        }))

        const projetosPadrao = padraoResult.files.map((image) => ({
          id: image.id,
          name: formatProjectName(image.name),
          imageUrl: getDirectImageUrl(image.id),
          category: "padrao",
        }))

        const projetosExclusiva = exclusivaResult.files.map((image) => ({
          id: image.id,
          name: formatProjectName(image.name),
          imageUrl: getDirectImageUrl(image.id),
          category: "exclusiva",
        }))

        // Combinar todos os projetos
        const allProjects = [
          ...projetosMonte,
          ...projetosPadrao,
          ...projetosExclusiva,
        ]

        if (allProjects.length === 0) {
          setError("Nenhuma imagem encontrada. Verifique se as pastas do Google Drive contêm imagens e estão compartilhadas publicamente.")
        } else {
          setProjects(allProjects)
        }
      } catch (error) {
        console.error("Erro ao carregar projetos:", error)
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadAllProjects()
  }, [])

  return { projects, loading, error }
}

