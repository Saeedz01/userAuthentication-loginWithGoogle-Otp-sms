'use client'

import { useEffect, useState } from "react";
import axios from "axios";

export default function useAuth(refresh) {
const [auth, setAuth] = useState({ loading:true,loggedIn: false,});

  useEffect(() => {
    axios.get("http://localhost:5000/user/check-login", { withCredentials: true })
      .then(res => {
        setAuth({
          loading:false,
          loggedIn: res.data.loggedIn,
        });
      })
      .catch(() => {
        setAuth({ loading: false,loggedIn: false });
      });
  }, [refresh]);

  return auth; 
}