import React,{useState} from "react";
import {useForm} from 'react-hook-form';
import axios from 'axios';
import {Button,Form} from 'react-bootstrap';
import Card from 'react-bootstrap/Card';

const App=()=>{
  const {register,handleSubmit,reset}=useForm();
  const [data, setData]=useState(null);
  const [msg,setMsg]=useState(null);

    const fetchdata=async(data)=>{
        try{
            const response=await axios.get(`http://localhost:5000/users/${data.id}`);
            alert('fetched');
            setData([response.data]);
           console.log('data received :',response.data); 
           reset();
        }catch(error){
            console.error('error fetching:',error);
        }
    };

    const creatUser=async(data)=>{
        try{
            const response=await axios.post(`http://localhost:5000/users`,data);
            console.log(response.data);
            alert('created user');
            setMsg(response.data);
            console.log('data received:',response.data);
            reset();
        }catch(error){
            console.error('error:',error);
        }
    };

    const removeUser=async(data)=>{
        try{
            const response=await axios.delete(`http://localhost:5000/users/${data.id}`);
            alert('removed');
            setMsg(response.data);
            reset();
        }catch(error){
            console.log('error:',error);
        }
    };
    
    const updateUser=async(data)=>{
        try{
            const response=await axios.put(`http://localhost:5000/users/${data.id}`,{name:data.name});
            alert('Updated');
            setMsg(response.data);
            reset();
        }catch(error){
            console.error('error:',error);
        }
    }
    const handleReset=()=>{
      reset({id:"",name:"",email:""});
    }
    return(
        <div>
            <Form onSubmit={handleSubmit(creatUser)}>
              <Form.Group controlId="">
                <Form.Label className="text-primary">ID</Form.Label>
                <Form.Control type="number" placeholder="id:1" {...register('id')}/>
                <Form.Label className="text-primary">Name</Form.Label>
                <Form.Control type="text" placeholder="name" {...register('name')}/>
                <Form.Label className="text-primary">Email</Form.Label>
                <Form.Control type="email" placeholder="keerthi@gmail.com" {...register('email')}/>
                <Form.Text>your email is secured</Form.Text><br/>
                <Button className="me-2" variant="outline-primary" onClick={handleSubmit(creatUser)}>Create</Button> 
                <Button className="me-2" variant="outline-primary" onClick={handleSubmit(fetchdata)}>Fetch</Button>
                <Button className="me-2" variant="outline-primary" onClick={handleSubmit(updateUser)}>Update</Button>
                <Button className="me-2" variant="outline-primary"  onClick={handleSubmit(removeUser)}>Delete</Button>
                <Button className="me-2" variant="outline-primary" onClick={handleSubmit(handleReset)}>Reset</Button>
                {data===null?(
                  <p></p>
                ):data.length===0?
                (<p>No data found</p>
                ):(
                  <ul>{
                    data.map((user)=>(
                      <li key={user.id}>
                        <Card>
                          <Card.Title>User Details</Card.Title>
                          <Card.Text>
                            <strong>ID:</strong>{user.id}<br/>
                            <strong>Name:</strong>{user.name}<br/>
                            <strong>Email:</strong>{user.email}<br/>
                          </Card.Text>
                        </Card>
                      </li>
                    ))}
                  </ul>
                )
                }
                {msg && <p><strong>{msg.message}</strong></p>}
                </Form.Group>    
            </Form>
          </div>
          
    );
};
export default App;

            
