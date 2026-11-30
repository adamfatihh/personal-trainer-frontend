import { useCallback, useEffect, useState } from 'react'
import { Alert, Box, Button, Snackbar, Stack } from '@mui/material'
import FileDownloadIcon from '@mui/icons-material/FileDownload'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import EventIcon from '@mui/icons-material/Event'
import {
  DataGrid,
  GridActionsCell,
  GridActionsCellItem,
  useGridApiRef,
} from '@mui/x-data-grid'
import type { GridColDef } from '@mui/x-data-grid'
import {
  addCustomer,
  deleteCustomer,
  getCustomers,
  updateCustomer,
} from '../api/customerApi'
import { addTraining } from '../api/trainingApi'
import type { Customer, CustomerFields, TrainingFormData } from '../types'
import CustomerDialog from './CustomerDialog'
import TrainingDialog from './TrainingDialog'

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong'
}

const exportFields = [
  'firstname',
  'lastname',
  'streetaddress',
  'postcode',
  'city',
  'email',
  'phone',
]

function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [customerDialogOpen, setCustomerDialogOpen] = useState(false)
  const [editedCustomer, setEditedCustomer] = useState<Customer | null>(null)
  const [trainingCustomer, setTrainingCustomer] = useState<Customer | null>(null)

  const apiRef = useGridApiRef()

  const loadCustomers = useCallback(async () => {
    try {
      setCustomers(await getCustomers())
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCustomers()
  }, [loadCustomers])

  const handleExportCsv = () => {
    apiRef.current?.exportDataAsCsv({
      fileName: 'customers',
      fields: exportFields,
      delimiter: ';',
      utf8WithBom: true,
    })
  }

  const openAddDialog = () => {
    setEditedCustomer(null)
    setCustomerDialogOpen(true)
  }

  const openEditDialog = (customer: Customer) => {
    setEditedCustomer(customer)
    setCustomerDialogOpen(true)
  }

  const handleSaveCustomer = async (customerData: CustomerFields) => {
    try {
      if (editedCustomer) {
        await updateCustomer(editedCustomer._links.self.href, customerData)
        setMessage('Customer updated')
      } else {
        await addCustomer(customerData)
        setMessage('Customer added')
      }
      setCustomerDialogOpen(false)
      await loadCustomers()
    } catch (err) {
      setMessage(getErrorMessage(err))
    }
  }

  const handleDeleteCustomer = async (customer: Customer) => {
    const confirmed = window.confirm(
      `Delete ${customer.firstname} ${customer.lastname}? ` +
        'All trainings of this customer will be deleted too.',
    )
    if (!confirmed) {
      return
    }
    try {
      await deleteCustomer(customer._links.self.href)
      setMessage('Customer deleted')
      await loadCustomers()
    } catch (err) {
      setMessage(getErrorMessage(err))
    }
  }

  const handleSaveTraining = async (training: TrainingFormData) => {
    if (!trainingCustomer) {
      return
    }
    try {
      await addTraining({
        ...training,
        customer: trainingCustomer._links.self.href,
      })
      setTrainingCustomer(null)
      setMessage('Training added')
    } catch (err) {
      setMessage(getErrorMessage(err))
    }
  }

  const columns: GridColDef<Customer>[] = [
    { field: 'firstname', headerName: 'First name', width: 130 },
    { field: 'lastname', headerName: 'Last name', width: 130 },
    { field: 'streetaddress', headerName: 'Street address', flex: 1, minWidth: 160 },
    { field: 'postcode', headerName: 'Postcode', width: 110 },
    { field: 'city', headerName: 'City', width: 130 },
    { field: 'email', headerName: 'Email', flex: 1, minWidth: 200 },
    { field: 'phone', headerName: 'Phone', width: 150 },
    {
      field: 'actions',
      headerName: '',
      width: 140,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      disableExport: true,
      renderCell: (params) => (
        <GridActionsCell {...params}>
          <GridActionsCellItem
            icon={<EventIcon />}
            label="Add training"
            onClick={() => setTrainingCustomer(params.row)}
          />
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Edit"
            onClick={() => openEditDialog(params.row)}
          />
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={() => handleDeleteCustomer(params.row)}
          />
        </GridActionsCell>
      ),
    },
  ]

  if (error) {
    return <Alert severity="error">{error}</Alert>
  }

  return (
    <>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openAddDialog}>
          Add customer
        </Button>
        <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={handleExportCsv}>
          Export CSV
        </Button>
      </Stack>
      <Box sx={{ height: 650 }}>
        <DataGrid
          apiRef={apiRef}
          rows={customers}
          columns={columns}
          getRowId={(row) => row._links.self.href}
          loading={loading}
          showToolbar
          pageSizeOptions={[10, 25, 50]}
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          disableRowSelectionOnClick
        />
      </Box>
      {customerDialogOpen && (
        <CustomerDialog
          customer={editedCustomer}
          onSave={handleSaveCustomer}
          onClose={() => setCustomerDialogOpen(false)}
        />
      )}
      {trainingCustomer && (
        <TrainingDialog
          customer={trainingCustomer}
          onSave={handleSaveTraining}
          onClose={() => setTrainingCustomer(null)}
        />
      )}
      <Snackbar
        open={message !== ''}
        autoHideDuration={3000}
        onClose={() => setMessage('')}
        message={message}
      />
    </>
  )
}

export default CustomerList