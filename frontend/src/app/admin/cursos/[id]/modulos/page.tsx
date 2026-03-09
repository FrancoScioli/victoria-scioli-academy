'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import apiClient from '@/lib/api-client';
import toast from 'react-hot-toast';
import { FaPlus, FaEdit, FaTrash, FaArrowLeft, FaVideo } from 'react-icons/fa';

interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  videos: Video[];
}

interface Video {
  id: string;
  title: string;
  duration: number;
  published: boolean;
}

interface Course {
  id: string;
  title: string;
}

export default function ModulosPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModuleForm, setShowModuleForm] = useState(false);
  const [editingModule, setEditingModule] = useState<Module | null>(null);

  useEffect(() => {
    loadCourse();
  }, []);

  const loadCourse = async () => {
    try {
      const response = await apiClient.get(`/courses/${courseId}`);
      setCourse(response.data);
      setModules(response.data.modules || []);
    } catch (error) {
      toast.error('Error al cargar curso');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteModule = async (moduleId: string, title: string) => {
    if (!confirm(`¿Eliminar módulo "${title}"?`)) return;

    try {
      await apiClient.delete(`/courses/modules/${moduleId}`);
      toast.success('Módulo eliminado');
      loadCourse();
    } catch (error) {
      toast.error('Error al eliminar módulo');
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
      <button
        onClick={() => router.push('/admin/cursos')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <FaArrowLeft />
        Volver a cursos
      </button>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Módulos</h1>
          <p className="text-gray-600 mt-1">{course?.title}</p>
        </div>
        <button
          onClick={() => {
            setEditingModule(null);
            setShowModuleForm(true);
          }}
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
        >
          <FaPlus />
          Nuevo Módulo
        </button>
      </div>

      {modules.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">No hay módulos en este curso</p>
          <button
            onClick={() => setShowModuleForm(true)}
            className="text-primary-600 hover:text-primary-700"
          >
            Crear primer módulo →
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {modules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              courseId={courseId}
              onDelete={handleDeleteModule}
              onEdit={(mod) => {
                setEditingModule(mod);
                setShowModuleForm(true);
              }}
            />
          ))}
        </div>
      )}

      {/* Module Form Modal */}
      {showModuleForm && (
        <ModuleFormModal
          courseId={courseId}
          module={editingModule}
          onClose={() => {
            setShowModuleForm(false);
            setEditingModule(null);
          }}
          onSave={() => {
            setShowModuleForm(false);
            setEditingModule(null);
            loadCourse();
          }}
        />
      )}
    </div>
  );
}

function ModuleCard({
  module,
  courseId,
  onDelete,
  onEdit,
}: {
  module: Module;
  courseId: string;
  onDelete: (id: string, title: string) => void;
  onEdit: (module: Module) => void;
}) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2">{module.title}</h3>
          {module.description && (
            <p className="text-gray-600 text-sm mb-3">{module.description}</p>
          )}
          <div className="flex gap-4 text-sm text-gray-500">
            <span>{module.videos.length} videos</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(module)}
            className="p-2 hover:bg-gray-100 rounded transition"
            title="Editar"
          >
            <FaEdit className="text-blue-600" />
          </button>

          <button
            onClick={() => onDelete(module.id, module.title)}
            className="p-2 hover:bg-gray-100 rounded transition"
            title="Eliminar"
          >
            <FaTrash className="text-red-600" />
          </button>
        </div>
      </div>

      {/* Videos */}
      {module.videos.length > 0 && (
        <div className="border-t pt-4 mt-4 space-y-2">
          {module.videos.map((video) => (
            <div
              key={video.id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded"
            >
              <div className="flex items-center gap-3">
                <FaVideo className="text-gray-400" />
                <span className="text-sm">{video.title}</span>
                {!video.published && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                    Borrador
                  </span>
                )}
              </div>
              {video.duration && (
                <span className="text-xs text-gray-500">
                  {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 pt-4 border-t">
        <button
          onClick={() => router.push(`/admin/cursos/${courseId}/modulos/${module.id}/videos`)}
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          Gestionar videos →
        </button>
      </div>
    </div>
  );
}

function ModuleFormModal({
  courseId,
  module,
  onClose,
  onSave,
}: {
  courseId: string;
  module: Module | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: module?.title || '',
    description: module?.description || '',
    order: module?.order || 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (module) {
        await apiClient.put(`/courses/modules/${module.id}`, formData);
        toast.success('Módulo actualizado');
      } else {
        await apiClient.post(`/courses/${courseId}/modules`, formData);
        toast.success('Módulo creado');
      }
      onSave();
    } catch (error) {
      toast.error('Error al guardar módulo');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold mb-4">
          {module ? 'Editar Módulo' : 'Nuevo Módulo'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Ej: Introducción"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Orden
            </label>
            <input
              type="number"
              min="0"
              value={formData.order}
              onChange={(e) =>
                setFormData({ ...formData, order: parseInt(e.target.value) })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50"
            >
              {saving ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
