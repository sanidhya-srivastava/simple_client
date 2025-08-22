import {useEffect, useState} from 'react';
import axios from "axios";
import {Col, Row, Card, Container} from "react-bootstrap";

const UsersList = () => {
    const GetAllUsersUrl = 'http://localhost:4000/v1/user/all';
    const [users, setUsers] = useState({});
    const fetchUsers = async () => {

        const res = await axios.get(`${GetAllUsersUrl}`)
        console.log(res.data);

        setUsers(res.data);
    }


    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <Container className='mt-5 mb-5'>
            <h3 className='text-center mb-3'>
                Users
            </h3>
            {Object.values(users).map(user =>(
                <Row className="justify-content-center">
                    <Col lg={4}>
                        <Card>
                            <Card.Body>
                                <h4>{user.name}</h4>
                                <p>{user.email}</p>
                                {user.city && user.country &&(
                                    <p>{user.city} - {user.country}</p>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            ))}
        </Container>
    )
}
export default UsersList;