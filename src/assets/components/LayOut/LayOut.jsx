import { Outlet } from 'react-router';
import NavBar from './../NavBar/NavBar';

export default function LayOut() {
  return (
    <>
    <NavBar/>
    <Outlet/>
    </>
  )
}
