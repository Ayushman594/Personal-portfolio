import axios from "axios";

const api="http://localhost:8080";

const services={
    sendData:async(endpoint,data)=>{
       const response= await axios.post(`${api}/${endpoint}`,data);
       return response.data;
    },
    getData:async(endpoint)=>{
        const response=await axios.get(`${api}/${endpoint}`);
        return response.data;
    }
}

export default services;