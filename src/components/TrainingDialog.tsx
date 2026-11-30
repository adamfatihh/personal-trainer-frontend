import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material'
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import type { Customer, TrainingFormData } from '../types'

type TrainingDialogProps = {
  customer: Customer
  onSave: (training: TrainingFormData) => void
  onClose: () => void
}

function TrainingDialog({ customer, onSave, onClose }: TrainingDialogProps) {
  const [date, setDate] = useState<Dayjs | null>(dayjs())
  const [activity, setActivity] = useState('')
  const [duration, setDuration] = useState('')

  const isValid =
    date !== null && date.isValid() && activity.trim() !== '' && Number(duration) > 0

  const handleSave = () => {
    if (date === null) {
      return
    }
    onSave({
      date: date.toISOString(),
      activity: activity.trim(),
      duration: Number(duration),
    })
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>
        New training for {customer.firstname} {customer.lastname}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <DateTimePicker
            label="Date and time"
            value={date}
            onChange={setDate}
            ampm={false}
            format="DD.MM.YYYY HH:mm"
          />
          <TextField
            label="Activity"
            value={activity}
            onChange={(event) => setActivity(event.target.value)}
            required
          />
          <TextField
            label="Duration (min)"
            type="number"
            value={duration}
            onChange={(event) => setDuration(event.target.value)}
            required
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} disabled={!isValid}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default TrainingDialog