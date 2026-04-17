import React from 'react'
import { Link, Outlet } from 'react-router'

export default function Projecto() {
  return (
    <>
    <div className="text-center fs-1 fw-bold">Projecto</div>

    <div className="container">
        <div className="row vh-100 ">   
            <div className="col-3 bg-danger-subtle">
                <Link to="react"><h1>React</h1></Link>
                <Link to="angular"><h1>Angular</h1></Link>
                <Link to="desktop"><h1>Desktop</h1></Link>
            </div>
            <div className="col-8 ms-5 bg-dark text-white">
                <Outlet/>
            </div>
        </div>
    </div>
    </>
  )
}
