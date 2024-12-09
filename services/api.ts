import axios from 'axios';
import { useNuxtApp } from '#app';
const nuxtApp = useNuxtApp();
const router = nuxtApp.$router;
// Import Notyf
import { Notyf } from 'notyf';
const notyf = new Notyf();
// Use the router instance

const Axios = axios.create({
  baseURL: process.env.API_URL || 'https://dev-endpointv1.sendmonee.com',
  // timeout: 10000, // Optional: Set a timeout
});

class Request {
  static Login(fd: object) {
    const Forms = JSON.stringify(fd);
    return Axios.post('/api/auth/login', Forms, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
  static Logout() {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.post('/api/auth/logout', {}, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }

  // Dashboard
  static overviewStat(Filters: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get('/api/v1/admin/overview_stat', {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static allWalletTransactions(Filters: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get('/api/v1/admin/all_wallet_transactions', {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static recentActivities() {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get('/api/v1/admin/recent_activities', {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
}

export default Request;