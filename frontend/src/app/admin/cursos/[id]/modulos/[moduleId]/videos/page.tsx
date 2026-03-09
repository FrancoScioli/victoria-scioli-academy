'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import apiClient from '@/lib/api-client';
import toast from 'react-hot-toast';
import { FaPlus, FaEdit, FaTrash, FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';

interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  duration: number | null;
  thumbnail: string;
  order: number;
  published: boolean;
}

interface Module {
  id: string;
  title: string;
  course: {
    id: string;
    title: string;
  };
}

export default function VideosPage() {
  const router = useRouter();
  const params = useParams();
  const moduleId = params.moduleId as string;
  const courseId = params.id as string;

  const [module, setModule] = useState<Module | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [showVideoForm, setShowVideoForm] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);

  useEffect(() => {
    loadModule();
  }, []);

  const loadModule = async () => {
    try {
      // TODO: Create endpoint to get module with videos
      // For now, we'll get the course and find the module
      const response = await apiClient.get(`/courses/${courseId}`);
      const foundModule = response.data.modules.find((m: any) => m.id === moduleId);
      
      if (foundModule) {
        setModule({
          id: foundModule.id,
          title: foundModule.title,
          course: {
            id: response.data.id,
            title: response.data.title,
          },
        });
        setVideos(foundModule.videos || []);
      }
    } catch (error) {
      toast.error('Error al cargar módulo');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVideo = async (videoId: string, title: string) => {
    if (!confirm(`¿Eliminar video "${title}"?`)) return;

    try {
      await apiClient.delete(`/courses/videos/${videoId}`);
      toast.success('Video eliminado');
      loadModule();
    } catch (error) {
      toast.error('Error al eliminar video');
    }
  };

  const togglePublished = async (video: Video) => {
    try {
      await apiClient.put(`/courses/videos/${video.id}`, {
        published: !video.published,
      });
      toast.success(video.published ? 'Video despublicado' : 'Video publicado');
      loadModule();
    } catch (error) {
      toast.error('Error al actualizar video');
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
        onClick={() => router.push(`/admin/cursos/${courseId}/modulos`)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <FaArrowLeft />
        Volver a módulos
      </button>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Videos</h1>
          <p className="text-gray-600 mt-1">{module?.title}</p>
          <p className="text-sm text-gray-500">{module?.course.title}</p>
        </div>
        <button
          onClick={() => {
            setEditingVideo(null);
            setShowVideoForm(true);
          }}
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
        >
          <FaPlus />
          Nuevo Video
        </button>
      </div>

      {videos.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">No hay videos en este módulo</p>
          <button
            onClick={() => setShowVideoForm(true)}
            className="text-primary-600 hover:text-primary-700"
          >
            Agregar primer video →
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onDelete={handleDeleteVideo}
              onEdit={(vid) => {
                setEditingVideo(vid);
                setShowVideoForm(true);
              }}
              onTogglePublished={togglePublished}
            />
          ))}
        </div>
      )}

      {/* Video Form Modal */}
      {showVideoForm && (
        <VideoFormModal
          moduleId={moduleId}
          video={editingVideo}
          onClose={() => {
            setShowVideoForm(false);
            setEditingVideo(null);
          }}
          onSave={() => {
            setShowVideoForm(false);
            setEditingVideo(null);
            loadModule();
          }}
        />
      )}
    </div>
  );
}

function VideoCard({
  video,
  onDelete,
  onEdit,
  onTogglePublished,
}: {
  video: Video;
  onDelete: (id: string, title: string) => void;
  onEdit: (video: Video) => void;
  onTogglePublished: (video: Video) => void;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex gap-4">
      {/* Thumbnail */}
      <div className="w-32 h-20 bg-gray-200 rounded overflow-hidden flex-shrink-0">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Sin imagen
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold">{video.title}</h3>
            {video.description && (
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {video.description}
              </p>
            )}
          </div>
          <div className="flex gap-2 ml-4">
            {video.published ? (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                Publicado
              </span>
            ) : (
              <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                Borrador
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex gap-4 text-xs text-gray-500">
            {video.duration && (
              <span>
                {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')} min
              </span>
            )}
            <span className="truncate max-w-xs">{video.url}</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onTogglePublished(video)}
              className="p-2 hover:bg-gray-100 rounded transition text-sm"
              title={video.published ? 'Despublicar' : 'Publicar'}
            >
              {video.published ? <FaEyeSlash /> : <FaEye />}
            </button>

            <button
              onClick={() => onEdit(video)}
              className="p-2 hover:bg-gray-100 rounded transition text-sm"
              title="Editar"
            >
              <FaEdit className="text-blue-600" />
            </button>

            <button
              onClick={() => onDelete(video.id, video.title)}
              className="p-2 hover:bg-gray-100 rounded transition text-sm"
              title="Eliminar"
            >
              <FaTrash className="text-red-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function VideoFormModal({
  moduleId,
  video,
  onClose,
  onSave,
}: {
  moduleId: string;
  video: Video | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: video?.title || '',
    description: video?.description || '',
    url: video?.url || '',
    duration: video?.duration || 0,
    thumbnail: video?.thumbnail || '',
    order: video?.order || 0,
    published: video?.published || false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (video) {
        await apiClient.put(`/courses/videos/${video.id}`, formData);
        toast.success('Video actualizado');
      } else {
        await apiClient.post(`/courses/modules/${moduleId}/videos`, formData);
        toast.success('Video creado');
      }
      onSave();
    } catch (error) {
      toast.error('Error al guardar video');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 my-8">
        <h2 className="text-2xl font-bold mb-4">
          {video ? 'Editar Video' : 'Nuevo Video'}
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

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL del Video *
            </label>
            <input
              type="url"
              required
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="https://vimeo.com/123456789 o https://youtube.com/watch?v=..."
            />
            <p className="text-xs text-gray-500 mt-1">
              Soporta: Vimeo, YouTube, URLs directas (.mp4)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duración (segundos)
              </label>
              <input
                type="number"
                min="0"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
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
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL de Miniatura
            </label>
            <input
              type="url"
              value={formData.thumbnail}
              onChange={(e) =>
                setFormData({ ...formData, thumbnail: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) =>
                  setFormData({ ...formData, published: e.target.checked })
                }
                className="w-4 h-4 text-primary-600 border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700">Publicar video</span>
            </label>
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
