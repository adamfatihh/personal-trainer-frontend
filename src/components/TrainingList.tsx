import { useCallback, useEffect, useState } from 'react'
import { Alert, Box, Snackbar } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import {
  DataGrid,
  GridActionsCell,
  GridActionsCellItem,
} from '@mui/x-data-grid'
import type { GridColDef } from '@mui/x-data-grid'
import dayjs from 'dayjs'
import { deleteTraining, getTrainings } from '../api/trainingApi'
import type { Training } from '../types'

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong'
}

function TrainingList() {
  const [trainings, setTrainings] = useState<Training[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const loadTrainings = useCallback(async () => {
    try {
      setTrainings(await getTrainings())
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTrainings()
  }, [loadTrainings])

  const handleDeleteTraining = async (training: Training) => {
    const confirmed = window.confirm(
      `Delete ${training.activity} on ${dayjs(training.date).format('DD.MM.YYYY HH:mm')}?`,
    )
    if (!confirmed) {
      return
    }
    try {
      await deleteTraining(training.id)
      setMessage('Training deleted')
      await loadTrainings()
    } catch (err) {
      setMessage(getErrorMessage(err))
    }
  }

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
    {
      field: 'actions',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      disableExport: true,
      renderCell: (params) => (
        <GridActionsCell {...params}>
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={() => handleDeleteTraining(params.row)}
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
      <Snackbar
        open={message !== ''}
        autoHideDuration={3000}
        onClose={() => setMessage('')}
        message={message}
      />
    </>
  )
}

export default TrainingList