import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/Root/Root.jsx';
import Home from './components/Home/Home.jsx';
import Mobiles from './components/Mobiles/Mobiles.jsx';
import User from './components/User/User.jsx';
import UserDetail from './components/User/UserDetail.jsx';
import NotFound from './components/NotFound/NotFound.jsx';
import User2 from './components/User2/User2.jsx';


const usersPromise = fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'mobiles',
        Component: Mobiles
      },
      {
        path: 'user',
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: User
      },
      // {
      //   path: 'user/:id',
      //   loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`),
      //   Component: UserDetail
      // },
      {
        path: 'user/:id',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`),
        Component: UserDetail
      },
      // Suspense + use() example
      {
        path: 'user-2',
        element: <Suspense fallback={<span>Loading...</span>}>
          <User2 usersPromise={usersPromise}></User2>
        </Suspense>
      }
      
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
