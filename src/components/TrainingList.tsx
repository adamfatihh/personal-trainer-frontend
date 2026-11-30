import { useEffect, useState } from 'react'
import { Alert, Box } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import type { GridColDef } from '@mui/x-data-grid'
import dayjs from 'dayjs'
import { getTrainings } from '../api/trainingApi'
import type { Training } from '../types'

const columns: GridColDef<Training>[] = [
  {
    field: 'date',
    headerName: 'Date',
    type: 'dateTime',
    width: 180,
    valueGetter: (value: string) => new Date(value),
    valueFormatter: (value: Date) => dayjs(value).format('DD.MM.YYYY HH:mm'),
  },
  { field: 'duration', headerName: 'Duration (min)', type: 'number', width: 150 },
  { field: 'activity', headerName: 'Activity', flex: 1, minWidth: 160 },
  {
    field: 'customer',
    headerName: 'Customer',
    flex: 1,
    minWidth: 180,
    valueGetter: (_value, row) =>
      row.customer ? `${row.customer.firstname} ${row.customer.lastname}` : '',
  },
]

function TrainingList() {
  const [trainings, setTrainings] = useState<Training[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getTrainings()
      .then(setTrainings)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (error) {
    return <Alert severity="error">{error}</Alert>
  }

  return (
    <Box sx={{ height: 650 }}>
      <DataGrid
        rows={trainings}
        columns={columns}
        loading={loading}
        showToolbar
        pageSizeOptions={[10, 25, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        disableRowSelectionOnClick
      />
    </Box>
  )
}

export default TrainingList