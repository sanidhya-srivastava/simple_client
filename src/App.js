import{BrowserRouter, Routes, Route, Link} from "react-router-dom";
import {Container} from 'react-bootstrap';
import {createGlobalStyle} from 'styled-components';
import {ToastContainer} from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.css';

import UsersList from './components/UsersList.jsx';
import CreateUser from './components/CreateUser.jsx';


const BackgroundColor = createGlobalStyle`
    body{
        background-color: ${(props) => (props?.light ? '#f2f2f2':'#2c2b2b')} ;
    }
`;



const App = () => {
    return (
        <>
            <BackgroundColor dark/>
            <Container fluid className='mt-4 mt-3'>
                <ToastContainer />
                <BrowserRouter>
                    <Routes>
                        <Route path="/all" element={<UsersList />} />
                        <Route path="/add" element={<CreateUser />} />
                    </Routes>
                </BrowserRouter>
            </Container>
        </>
    );
}

export default App;