import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import logo from '/logoipsum-288.svg'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <>
            <div className="d-flex flex-row-reverse px-5 gap-3 py-2 bg-primary">
                <a href="#" className="link-light link-underline link-underline-opacity-0 link-underline-opacity-75-hover">
                    <FontAwesomeIcon icon="fa-solid fa-flag" className='mx-1'/>
                    Report
                </a>
                <a href="#" className="link-light link-underline link-underline-opacity-0 link-underline-opacity-75-hover">
                    <FontAwesomeIcon icon="fa-brands fa-github" className='mx-1'/>
                    Github
                </a>
                <select class="form-select form-select-sm w-auto" aria-label="Small select example">
                  <option selected>Select option</option>
                  <option value="1">Option 1</option>
                  <option value="2">Option 2</option>
                  <option value="3">Option 3</option>
                </select>
                <select class="form-select form-select-sm w-auto" aria-label="Small select example">
                  <option selected>Select option</option>
                  <option value="1">Option 1</option>
                  <option value="2">Option 2</option>
                  <option value="3">Option 3</option>
                </select>
            </div>
            <nav className="navbar navbar-expand-lg sticky-top shadow bg-light py-4" data-bs-theme="light">
                <div className="container-fluid mx-5">
                    <Link to="/" className='narbar-brand'>
                        <img src={logo} alt="" style={{height: 40}}/>
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarText">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
                        <li className="nav-item">
                            <Link className="nav-link" aria-current="page" to="/">
                                Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" aria-current="page" to="/course">
                                Find course
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" aria-current="page" to="/">
                                Plan schedule
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" aria-current="page" to="/">
                                About
                            </Link>
                        </li>
                    </ul>
                    <Link to="/login" className="btn btn-outline-primary">
                        <FontAwesomeIcon icon="fa-regular fa-circle-user" className='mx-1'/>
                        Login
                    </Link>
                </div>
              </div>
            </nav>
        </>
    )
}