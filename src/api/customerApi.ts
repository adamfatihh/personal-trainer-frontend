import type { Customer, CustomerFields, CustomersResponse } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export async function getCustomers(): Promise<Customer[]> {
  const response = await fetch(`${API_URL}/customers`)
  if (!response.ok) {
    throw new Error(`Failed to fetch customers: ${response.status}`)
  }
  const data: CustomersResponse = await response.json()
  return data._embedded.customers
}

export async function addCustomer(customer: CustomerFields): Promise<void> {
  const response = await fetch(`${API_URL}/customers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(customer),
  })
  if (!response.ok) {
    throw new Error(`Failed to add customer: ${response.status}`)
  }
}

export async function updateCustomer(
  url: string,
  customer: CustomerFields,
): Promise<void> {
  const response = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(customer),
  })
  if (!response.ok) {
    throw new Error(`Failed to update customer: ${response.status}`)
  }
}

export async function deleteCustomer(url: string): Promise<void> {
  const response = await fetch(url, { method: 'DELETE' })
  if (!response.ok) {
    throw new Error(`Failed to delete customer: ${response.status}`)
  }
}