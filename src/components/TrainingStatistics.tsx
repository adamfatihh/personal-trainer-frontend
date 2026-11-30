import { useEffect, useState } from 'react'
import { Alert, Box, Typography } from '@mui/material'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { groupBy, sumBy } from 'lodash'
import { getTrainings } from '../api/trainingApi'
import type { Training } from '../types'

type ActivityStat = {
  activity: string
  minutes: number
}

function toActivityStats(trainings: Training[]): ActivityStat[] {
  const grouped = groupBy(trainings, (training) =>
    training.activity.trim().toLowerCase(),
  )
  return Object.values(grouped).map((items) => ({
    activity: items[0].activity.trim(),
    minutes: sumBy(items, 'duration'),
  }))
}

function TrainingStatistics() {
  const [stats, setStats] = useState<ActivityStat[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getTrainings()
      .then((trainings) => setStats(toActivityStats(trainings)))
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) {
    return <Alert severity="error">{error}</Alert>
  }

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Booked training minutes by activity
      </Typography>
      {stats.length === 0 ? (
        <Typography>No trainings to show.</Typography>
      ) : (
        <Box sx={{ width: '100%', height: 450 }}>
          <ResponsiveContainer>
            <BarChart data={stats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="activity" />
              <YAxis
                label={{ value: 'Duration (min)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip />
              <Bar dataKey="minutes" name="Duration (min)" fill="#1976d2" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      )}
    </>
  )
}

export default TrainingStatistics