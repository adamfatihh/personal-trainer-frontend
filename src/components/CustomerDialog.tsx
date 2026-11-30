import { useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material'
import type { Customer, CustomerFields } from '../types'

type CustomerDialogProps = {
  customer: Customer | null
  onSave: (customer: CustomerFields) => void
  onClose: () => void
}

const emptyCustomer: CustomerFields = {
  firstname: '',
  lastname: '',
  streetaddress: '',
  postcode: '',
  city: '',
  email: '',
  phone: '',
}

const formFields: { name: keyof CustomerFields; label: string }[] = [
  { name: 'firstname', label: 'First name' },
  { name: 'lastname', label: 'Last name' },
  { name: 'streetaddress', label: 'Street address' },
  { name: 'postcode', label: 'Postcode' },
  { name: 'city', label: 'City' },
  { name: 'email', label: 'Email' },
  { name: 'phone', label: 'Phone' },
]

function toFormData(customer: Customer | null): CustomerFields {
  if (!customer) {
    return emptyCustomer
  }
  return {
    firstname: customer.firstname,
    lastname: customer.lastname,
    streetaddress: customer.streetaddress,
    postcode: customer.postcode,
    city: customer.city,
    email: customer.email,
    phone: customer.phone,
  }
}

function CustomerDialog({ customer, onSave, onClose }: CustomerDialogProps) {
  const [formData, setFormData] = useState<CustomerFields>(toFormData(customer))

  const isValid = Object.values(formData).every((value) => value.trim() !== '')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{customer ? 'Edit customer' : 'New customer'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {formFields.map((field) => (
            <TextField
              key={field.name}
              name={field.name}
              label={field.label}
              value={formData[field.name]}
              onChange={handleChange}
              required
            />
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={() => onSave(formData)} disabled={!isValid}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default CustomerDialog