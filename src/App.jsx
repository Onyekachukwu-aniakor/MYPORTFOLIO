import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/layout/Layout'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import Contact from './components/sections/Contact'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      { path: '/', element: <Hero/> },
      { path: '/about', element: <About/> },
      { path: '/skills', element: <Skills/> },
      { path: '/projects', element: <Projects/> },
      { path: '/services', element: <Services/> },
      { path: '/contact', element: <Contact/> },
      { path: '*', element: <NotFound/> },
    ],
  },
]);

const App = () => <RouterProvider router={router}/>;

export default App;
