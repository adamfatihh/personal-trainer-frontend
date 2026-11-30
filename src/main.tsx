import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import './index.css'
import App from './App.tsx'
import CustomerList from './components/CustomerList.tsx'
import TrainingList from './components/TrainingList.tsx'
import dayjs from 'dayjs'
import 'dayjs/locale/fi'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import TrainingCalendar from './components/TrainingCalendar.tsx'
import TrainingStatistics from './components/TrainingStatistics.tsx'

dayjs.locale('fi')

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <CustomerList /> },
      { path: 'trainings', element: <TrainingList /> },
      { path: 'calendar', element: <TrainingCalendar /> },
      { path: 'statistics', element: <TrainingStatistics /> }
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="fi">
      <RouterProvider router={router} />
    </LocalizationProvider>
  </StrictMode>,
)