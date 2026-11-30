import { useEffect, useState } from 'react'
import { Alert, Box } from '@mui/material'
import { Calendar, dayjsLocalizer } from 'react-big-calendar'
import dayjs from 'dayjs'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { getTrainings } from '../api/trainingApi'
import type { Training } from '../types'

const localizer = dayjsLocalizer(dayjs)

type TrainingEvent = {
  title: string
  start: Date
  end: Date
}

function toEvent(training: Training): TrainingEvent {
  const start = new Date(training.date)
  const end = dayjs(start).add(training.duration, 'minute').toDate()
  const customerName = training.customer
    ? `${training.customer.firstname} ${training.customer.lastname}`
    : 'Unknown customer'
  return { title: `${training.activity} / ${customerName}`, start, end }
}

function TrainingCalendar() {
  const [events, setEvents] = useState<TrainingEvent[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getTrainings()
      .then((trainings) => setEvents(trainings.map(toEvent)))
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) {
    return <Alert severity="error">{error}</Alert>
  }

  return (
    <Box sx={{ height: 700 }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        views={['month', 'week', 'day']}
        defaultView="week"
      />
    </Box>
  )
}

export default TrainingCalendar