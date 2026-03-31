import axios from 'axios';

// Create separate instances for each service since they might run on different ports
export const orderApi = axios.create({ baseURL: 'http://localhost:8081/api', headers: { 'Content-Type': 'application/json' }});
export const inventoryApi = axios.create({ baseURL: 'http://localhost:8082/api', headers: { 'Content-Type': 'application/json' }});
export const paymentApi = axios.create({ baseURL: 'http://localhost:8083/api', headers: { 'Content-Type': 'application/json' }});
export const notificationApi = axios.create({ baseURL: 'http://localhost:8084/api', headers: { 'Content-Type': 'application/json' }});
