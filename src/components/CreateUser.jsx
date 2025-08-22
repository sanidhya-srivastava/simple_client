import React, {useState} from 'react';
import axios from "axios";
import {Col, Row, Card, Container, Form, Button} from "react-bootstrap";
import 'react-toastify/dist/ReactToastify.css';
import {toast} from "react-toastify";

const CreateUser = () => {
    const CreateUserEndpoint = 'http://localhost:4000/v1/user/add';

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");


    const submitForm = async (event) => {
        event.preventDefault();

        const payload = {
            name,
            email,
            city,
            country,
        };




        try{
            const res= await axios.post(`${CreateUserEndpoint}`, payload);
            //?is optional chaning
            if(res.data?.status ){
                toast.success('user successfully created')
               //OK is sucess
                setName("");
                setEmail("");
                setCity("");
                setCountry("");
            }else{
                toast.warn('an error occured');

            }
        }catch(error){
            const{
                data: {
                    errors: {body},
                },
            }= error.response;
            const message = body[0]?.message;
            toast.error(message[0].toUpperCase() + message.substring(1));

        }
    };

    return (
        <Container classname="mb-5">
            <Row className="justify-content-center">
                <Col lg={6}>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label className="text-white">Name</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Name"
                                onChange={(elName)=> setName(elName.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="text-white">Email</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Email"
                                onChange={(elEmail)=> setEmail(elEmail.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="text-white">City</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="City"
                                onChange={(elCity)=> setCity(elCity.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="text-white">Country</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Country"
                                onChange={(elCountry)=> setCountry(elCountry.target.value)}
                            />
                        </Form.Group>

                        <Button variant="primary" type="submit" onClick={submitForm}>
                            Add User
                        </Button>
                    </Form>
                </Col>
            </Row>
        </Container>

    )


};





export default CreateUser;
