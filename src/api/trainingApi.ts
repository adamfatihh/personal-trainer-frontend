import type { Training } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export async function getTrainings(): Promise<Training[]> {
  const response = await fetch(`${API_URL}/gettrainings`)
  if (!response.ok) {
    throw new Error(`Failed to fetch trainings: ${response.status}`)
  }
  return response.json()
}