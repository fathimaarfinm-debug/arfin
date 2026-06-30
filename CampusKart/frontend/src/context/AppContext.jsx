import { createContext, useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('campuskartUser');
    return stored ? JSON.parse(stored) : null;
  });
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (user) {
      localStorage.setItem('campuskartUser', JSON.stringify(user));
      if (user.token) {
        localStorage.setItem('token', user.token);
      }
    } else {
      localStorage.removeItem('campuskartUser');
      localStorage.removeItem('token');
    }
  }, [user]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/products/categories`);
        setCategories(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCategories();
  }, []);

  const authConfig = {
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  };

  const normalizeAuthUser = (data) => {
    const token = data?.token || data?.accessToken;
    return token ? { ...data, token } : data;
  };

  const login = async (credentials) => {
    const { data } = await axios.post(`${API_URL}/api/auth/login`, credentials);
    const authUser = normalizeAuthUser(data);
    setUser(authUser);
    localStorage.setItem('campuskartUser', JSON.stringify(authUser));
    localStorage.setItem('token', authUser.token || '');
    return authUser;
  };

  const register = async (payload) => {
    const { data } = await axios.post(`${API_URL}/api/auth/register`, payload);
    const authUser = normalizeAuthUser(data);
    setUser(authUser);
    localStorage.setItem('campuskartUser', JSON.stringify(authUser));
    localStorage.setItem('token', authUser.token || '');
    return authUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campuskartUser');
    localStorage.removeItem('token'); // clear token
    setCart({ items: [], total: 0 });
  };

  const fetchProducts = async (category = '', searchTerm = '') => {
    const query = [];
    if (searchTerm) query.push(`search=${encodeURIComponent(searchTerm)}`);
    if (category) query.push(`category=${encodeURIComponent(category)}`);
    const url = `${API_URL}/api/products${query.length ? `?${query.join('&')}` : ''}`;
    const { data } = await axios.get(url);
    setProducts(data);
    return data;
  };

  const fetchCart = async () => {
    if (!user) return;
    const { data } = await axios.get(`${API_URL}/api/cart`, authConfig);
    setCart(data);
    return data;
  };

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await axios.post(`${API_URL}/api/cart`, { productId, quantity }, authConfig);
    setCart(data);
    return data;
  };

  const updateCartItem = async (itemId, quantity) => {
    const { data } = await axios.put(`${API_URL}/api/cart/${itemId}`, { quantity }, authConfig);
    setCart(data);
    return data;
  };

  const removeCartItem = async (itemId) => {
    const { data } = await axios.delete(`${API_URL}/api/cart/${itemId}`, authConfig);
    setCart(data);
    return data;
  };

  const checkout = async (orderPayload) => {
    const { data } = await axios.post(`${API_URL}/api/orders`, orderPayload, authConfig);
    setCart({ items: [], total: 0 });
    return data;
  };

  const value = {
    user,
    cart,
    products,
    categories,
    search,
    setSearch,
    login,
    register,
    logout,
    fetchProducts,
    fetchCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    checkout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
