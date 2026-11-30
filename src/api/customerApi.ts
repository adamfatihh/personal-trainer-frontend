import type { Customer, CustomersResponse } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export async function getCustomers(): Promise<Customer[]> {
  const response = await fetch(`${API_URL}/customers`)
  if (!response.ok) {
    throw new Error(`Failed to fetch customers: ${response.status}`)
  }
  const data: CustomersResponse = await response.json()
  return data._embedded.customers
}