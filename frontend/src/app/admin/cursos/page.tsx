'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import toast from 'react-hot-toast';
import { FaPlus, FaEdit, FaTrash, FaEye, FaEyeSlash } from 'react-icons/fa';
import Link from 'next/link';

interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  isFree: boolean;
  published: boolean;
  order: number;
  modules: Module[];
  createdAt: string;
}

interface Module {
  id: string;
  title: string;
  videos: Video[];
}

interface Video {
  id: string;
  title: string;
}

export default function CursosAdminPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const response = await apiClient.get('/courses');
      setCourses(response.data);
    } catch (error) {
      toast.error('Error al cargar cursos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`¿Estás seguro de eliminar el curso "${title}"?`)) {
      return;
    }

    try {
      await apiClient.delete(`/courses/${id}`);
      toast.success('Curso eliminado');
      loadCourses();
    } catch (error) {
      toast.error('Error al eliminar curso');
      console.error(error);
    }
  };

  const togglePublished = async (course: Course) => {
    try {
      await apiClient.put(`/courses/${course.id}`, {
        published: !course.published,
      });
      toast.success(course.published ? 'Curso despublicado' : 'Curso publicado');
      loadCourses();
    } catch (error) {
      toast.error('Error al actualizar curso');
      console.error(error);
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Gestión de Cursos</h1>
        <Link
          href="/admin/cursos/nuevo"
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
        >
          <FaPlus />
          Nuevo Curso
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">No hay cursos creados aún</p>
          <Link
            href="/admin/cursos/nuevo"
            className="text-primary-600 hover:text-primary-700"
          >
            Crear primer curso →
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onDelete={handleDelete}
              onTogglePublished={togglePublished}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CourseCard({
  course,
  onDelete,
  onTogglePublished,
}: {
  course: Course;
  onDelete: (id: string, title: string) => void;
  onTogglePublished: (course: Course) => void;
}) {
  const router = useRouter();

  const totalVideos = course.modules.reduce(
    (sum, module) => sum + module.videos.length,
    0
  );

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold">{course.title}</h3>
            {course.isFree && (
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                Gratis
              </span>
            )}
            {course.published ? (
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                Publicado
              </span>
            ) : (
              <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                Borrador
              </span>
            )}
          </div>
          <p className="text-gray-600 text-sm mb-3">{course.description}</p>
          <div className="flex gap-4 text-sm text-gray-500">
            <span>{course.modules.length} módulos</span>
            <span>{totalVideos} videos</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onTogglePublished(course)}
            className="p-2 hover:bg-gray-100 rounded transition"
            title={course.published ? 'Despublicar' : 'Publicar'}
          >
            {course.published ? (
              <FaEyeSlash className="text-gray-600" />
            ) : (
              <FaEye className="text-gray-600" />
            )}
          </button>

          <button
            onClick={() => router.push(`/admin/cursos/${course.id}/editar`)}
            className="p-2 hover:bg-gray-100 rounded transition"
            title="Editar"
          >
            <FaEdit className="text-blue-600" />
          </button>

          <button
            onClick={() => onDelete(course.id, course.title)}
            className="p-2 hover:bg-gray-100 rounded transition"
            title="Eliminar"
          >
            <FaTrash className="text-red-600" />
          </button>
        </div>
      </div>

      {/* Modules list */}
      {course.modules.length > 0 && (
        <div className="border-t pt-4 mt-4">
          <h4 className="font-semibold mb-2">Módulos:</h4>
          <div className="space-y-2">
            {course.modules.map((module) => (
              <div
                key={module.id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded"
              >
                <span className="text-sm">{module.title}</span>
                <span className="text-xs text-gray-500">
                  {module.videos.length} videos
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t">
        <Link
          href={`/admin/cursos/${course.id}/modulos`}
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          Gestionar módulos y videos →
        </Link>
      </div>
    </div>
  );
}
