type CustomerFields = {
  firstname: string
  lastname: string
  streetaddress: string
  postcode: string
  city: string
  email: string
  phone: string
}

// Asiakas /customers-endpointista: id on vain self-linkissä
export type Customer = CustomerFields & {
  _links: { self: { href: string } }
}

export type CustomersResponse = {
  _embedded: { customers: Customer[] }
}

// Asiakas /gettrainings-vastauksen sisällä
export type TrainingCustomer = CustomerFields & { id: number }

// Harjoitus /gettrainings-endpointista
export type Training = {
  id: number
  date: string
  duration: number
  activity: string
  customer: TrainingCustomer | null
}