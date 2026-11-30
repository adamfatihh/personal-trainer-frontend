export type CustomerFields = {
  firstname: string
  lastname: string
  streetaddress: string
  postcode: string
  city: string
  email: string
  phone: string
}


export type Customer = CustomerFields & {
  _links: { self: { href: string } }
}

export type CustomersResponse = {
  _embedded: { customers: Customer[] }
}

export type TrainingCustomer = CustomerFields & { id: number }


export type Training = {
  id: number
  date: string
  duration: number
  activity: string
  customer: TrainingCustomer | null
}

export type TrainingFormData = {
  date: string
  activity: string
  duration: number
}

export type NewTraining = TrainingFormData & {
  customer: string
}