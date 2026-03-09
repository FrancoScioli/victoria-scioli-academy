'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import toast from 'react-hot-toast';
import { FaCreditCard, FaDollarSign, FaChartLine } from 'react-icons/fa';

interface Subscription {
  id: string;
  plan: string;
  status: string;
  startDate: string;
  endDate: string | null;
  user: {
    name: string;
    email: string;
  };
}

export default function SuscripcionesPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED'>('ALL');

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const loadSubscriptions = async () => {
    try {
      // TODO: Create endpoint in backend
      // Mock data for now
      setSubscriptions([
        {
          id: '1',
          plan: 'MONTHLY',
          status: 'ACTIVE',
          startDate: new Date().toISOString(),
          endDate: null,
          user: {
            name: 'Juan Pérez',
            email: 'juan@example.com',
          },
        },
        {
          id: '2',
          plan: 'ANNUAL',
          status: 'ACTIVE',
          startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: null,
          user: {
            name: 'María García',
            email: 'maria@example.com',
          },
        },
      ]);
    } catch (error) {
      toast.error('Error al cargar suscripciones');
    } finally {
      setLoading(false);
    }
  };

  const filteredSubscriptions =
    filter === 'ALL'
      ? subscriptions
      : subscriptions.filter((sub) => sub.status === filter);

  const stats = {
    total: subscriptions.length,
    active: subscriptions.filter((s) => s.status === 'ACTIVE').length,
    monthly: subscriptions.filter((s) => s.plan === 'MONTHLY' && s.status === 'ACTIVE').length,
    annual: subscriptions.filter((s) => s.plan === 'ANNUAL' && s.status === 'ACTIVE').length,
    mrr: subscriptions
      .filter((s) => s.status === 'ACTIVE')
      .reduce((sum, s) => sum + (s.plan === 'MONTHLY' ? 12000 : 10000), 0),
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
      <h1 className="text-3xl font-bold mb-8">Gestión de Suscripciones</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<FaCreditCard className="text-3xl text-blue-600" />}
          title="Suscripciones Activas"
          value={stats.active}
          subtitle={`${stats.monthly} mensuales, ${stats.annual} anuales`}
        />
        <StatCard
          icon={<FaDollarSign className="text-3xl text-green-600" />}
          title="MRR"
          value={`$${stats.mrr.toLocaleString()}`}
          subtitle="Ingreso Mensual Recurrente"
        />
        <StatCard
          icon={<FaChartLine className="text-3xl text-purple-600" />}
          title="Total Suscripciones"
          value={stats.total}
          subtitle="Todas las suscripciones"
        />
        <StatCard
          icon={<FaDollarSign className="text-3xl text-yellow-600" />}
          title="ARR Proyectado"
          value={`$${(stats.mrr * 12).toLocaleString()}`}
          subtitle="Ingreso Anual Recurrente"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-2">
          <FilterButton
            active={filter === 'ALL'}
            onClick={() => setFilter('ALL')}
            label="Todas"
          />
          <FilterButton
            active={filter === 'ACTIVE'}
            onClick={() => setFilter('ACTIVE')}
            label="Activas"
          />
          <FilterButton
            active={filter === 'CANCELLED'}
            onClick={() => setFilter('CANCELLED')}
            label="Canceladas"
          />
          <FilterButton
            active={filter === 'EXPIRED'}
            onClick={() => setFilter('EXPIRED')}
            label="Expiradas"
          />
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Usuario
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Plan
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Inicio
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Vencimiento
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredSubscriptions.map((subscription) => (
              <tr key={subscription.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="font-medium text-gray-900">
                      {subscription.user.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {subscription.user.email}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      subscription.plan === 'ANNUAL'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {subscription.plan === 'MONTHLY' ? 'Mensual' : 'Anual'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      subscription.status === 'ACTIVE'
                        ? 'bg-green-100 text-green-800'
                        : subscription.status === 'CANCELLED'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {subscription.status === 'ACTIVE'
                      ? 'Activa'
                      : subscription.status === 'CANCELLED'
                      ? 'Cancelada'
                      : 'Expirada'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(subscription.startDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {subscription.endDate
                    ? new Date(subscription.endDate).toLocaleDateString()
                    : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredSubscriptions.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No hay suscripciones con este filtro
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  subtitle: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        {icon}
      </div>
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-3xl font-bold mb-1">{value}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
        active
          ? 'bg-primary-600 text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {label}
    </button>
  );
}
