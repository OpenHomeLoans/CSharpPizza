import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../api';
import './AdminDashboard.css';

export const AdminDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [stats, setStats] = useState({ total: 0, pending: 0 });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => adminApi.getOrders(),
  });

  const { data: pizzas, isLoading: pizzasLoading } = useQuery({
    queryKey: ['admin-pizzas'],
    queryFn: () => adminApi.getAllPizzas(),
  });

  const { data: toppings, isLoading: toppingsLoading } = useQuery({
    queryKey: ['admin-toppings'],
    queryFn: () => adminApi.getAllToppings(),
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
  }, []);

  useEffect(() => {
    if (orders) {
      console.log('Orders updated:', orders);
      setStats({
        total: orders.length,
        pending: orders.filter(o => o.status === 'Pending').length
      });
    }
  }, []);

  const totalOrders = orders?.length || 0;
  const pendingOrders = orders?.filter(o => o.status === 'Pending').length || 0;
  const totalPizzas = pizzas?.length || 0;
  const totalToppings = toppings?.length || 0;

  const isLoading = ordersLoading || pizzasLoading || toppingsLoading;

  console.log('Dashboard rendering at:', currentTime);

  if (isLoading) {
    return (
      <div className="admin-dashboard">
        <h2>Dashboard</h2>
        <div className="loading">Loading statistics...</div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <h2>Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card" style={{ backgroundColor: '#fff' }}>
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Orders</h3>
            <p className="stat-value">{totalOrders}</p>
            <small>Last updated: {currentTime.toLocaleTimeString()}</small>
          </div>
        </div>
        <div className="stat-card pending" style={{ backgroundColor: '#fff' }}>
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending Orders</h3>
            <p className="stat-value">{pendingOrders}</p>
            <small>From state: {stats.pending}</small>
          </div>
        </div>
        <div className="stat-card" style={{ backgroundColor: '#fff' }}>
          <div className="stat-icon">🍕</div>
          <div className="stat-content">
            <h3>Total Pizzas</h3>
            <p className="stat-value">{totalPizzas}</p>
          </div>
        </div>
        <div className="stat-card" style={{ backgroundColor: '#fff' }}>
          <div className="stat-icon">🧀</div>
          <div className="stat-content">
            <h3>Total Toppings</h3>
            <p className="stat-value">{totalToppings}</p>
          </div>
        </div>
      </div>
    </div>
  );
};