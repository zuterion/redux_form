import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from 'react-router-dom'
import { createBrowserRouter } from 'react-router-dom'
import PersonalInfo from './components/personalinfo.jsx'
import AddressForm from './components/address.jsx'
import EducationForm from './components/education.jsx'
import ExperienceForm from './components/experience.jsx'
import HobbyForm from './components/hobby.jsx'
import ProgressBar from './components/progressbar.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import Layout from './components/layout.jsx'

const router= createBrowserRouter([
  {
    path:'/',
    element:<Layout />,
    children:[
        {
    path:'',
    element: <PersonalInfo />
  },
  {
    path:'address',
    element: <AddressForm />
  },
  {
    path:'education',
    element: <EducationForm />
  },
  {
    path:'experience',
    element: <ExperienceForm />
  },
  {
    path:'hobby',
    element: <HobbyForm />
  }
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
