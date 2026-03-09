'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { FaBook, FaUsers, FaVideo, FaCreditCard } from 'react-icons/fa';

interface Stats {
  totalCourses: number;
  totalUsers: number;
  totalVideos: number;
  activeSubscriptions: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // TODO: Create endpoint in backend for admin stats
      // For now, using mock data
      setStats({
        totalCourses: 5,
        totalUsers: 23,
        totalVideos: 45,
        activeSubscriptions: 12,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<FaBook className="text-4xl text-primary-600" />}
          title="Total Cursos"
          value={stats?.totalCourses || 0}
          color="bg-primary-50"
        />
        <StatCard
          icon={<FaVideo className="text-4xl text-blue-600" />}
          title="Total Videos"
          value={stats?.totalVideos || 0}
          color="bg-blue-50"
        />
        <StatCard
          icon={<FaUsers className="text-4xl text-green-600" />}
          title="Total Usuarios"
          value={stats?.totalUsers || 0}
          color="bg-green-50"
        />
        <StatCard
          icon={<FaCreditCard className="text-4xl text-purple-600" />}
          title="Suscripciones Activas"
          value={stats?.activeSubscriptions || 0}
          color="bg-purple-50"
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Actividad Reciente</h2>
        <div className="space-y-3">
          <ActivityItem
            text="Nuevo usuario registrado: Juan Pérez"
            time="Hace 2 horas"
          />
          <ActivityItem
            text="Curso 'Introducción al Piano' publicado"
            time="Hace 5 horas"
          />
          <ActivityItem
            text="Nueva suscripción: María González"
            time="Hace 1 día"
          />
          <ActivityItem
            text="Video 'Ejercicios básicos' agregado"
            time="Hace 2 días"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ 
  icon, 
  title, 
  value, 
  color 
}: { 
  icon: React.ReactNode; 
  title: string; 
  value: number; 
  color: string;
}) {
  return (
    <div className={`${color} rounded-lg p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-1">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div>{icon}</div>
      </div>
    </div>
  );
}

function ActivityItem({ text, time }: { text: string; time: string }) {
  return (
    <div className="flex items-start gap-3 py-2 border-b last:border-b-0">
      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
      <div className="flex-1">
        <p className="text-gray-800">{text}</p>
        <p className="text-sm text-gray-500">{time}</p>
      </div>
    </div>
  );
}
