import type { NewTraining, Training } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export async function getTrainings(): Promise<Training[]> {
  const response = await fetch(`${API_URL}/gettrainings`)
  if (!response.ok) {
    throw new Error(`Failed to fetch trainings: ${response.status}`)
  }
  return response.json()
}

export async function addTraining(training: NewTraining): Promise<void> {
  const response = await fetch(`${API_URL}/trainings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(training),
  })
  if (!response.ok) {
    throw new Error(`Failed to add training: ${response.status}`)
  }
}

export async function deleteTraining(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/trainings/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(`Failed to delete training: ${response.status}`)
  }
}