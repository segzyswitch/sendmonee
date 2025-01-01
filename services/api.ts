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
  static recentActivities(Filters: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get('/api/v1/admin/recent_activities', {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }

  // User Management
  static userOverviewStat(Filters: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get('/api/v1/admin/user/overview_stat', {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static allUsers(Filters: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get('/api/v1/admin/user/get_all_users', {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static singleUser(sendmoneeTag: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/single_user_details/${sendmoneeTag}`, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static userWallets(sendmoneeTag: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/get_user_wallets/${sendmoneeTag}`, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static userRecentActivities(sendmoneeTag: any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/recent_activities/${sendmoneeTag}`, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static userTransactionStat(Filters:any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/transaction_stat`, {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static userTransactionHistory(Filters:any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/transaction_history`, {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static userDemographics() {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/demographics`, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static userDemographicsMonthly() {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/demographics_monthly`, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static userWalletListing(Filters:any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.get(`/api/v1/admin/user/wallet_listing`, {
      params: Filters,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
  static delistWallet(userId:any, listingId:any) {
    const ACCESS_TOKEN = sessionStorage.getItem('access_token');
    return Axios.patch(`/api/v1/admin/user/delist_wallet/${userId}/${listingId}`, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });
  }
}

export default Request;