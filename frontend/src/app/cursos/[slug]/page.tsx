'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import apiClient from '@/lib/api-client';
import Link from 'next/link';
import { 
  FaArrowLeft, 
  FaPlay, 
  FaLock, 
  FaClock, 
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp 
} from 'react-icons/fa';
import toast from 'react-hot-toast';

interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  isFree: boolean;
  modules: Module[];
}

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
  description: string;
  duration: number;
  published: boolean;
  order: number;
}

export default function CursoDetallePage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const slug = params.slug as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadCourse();
  }, [slug]);

  const loadCourse = async () => {
    try {
      const response = await apiClient.get(`/courses/${slug}`);
      setCourse(response.data);
      // Expand first module by default
      if (response.data.modules.length > 0) {
        setExpandedModules(new Set([response.data.modules[0].id]));
      }
    } catch (error: any) {
      if (error.response?.status === 403) {
        toast.error('Necesitas una suscripción activa para acceder a este curso');
        router.push('/cursos');
      } else {
        toast.error('Error al cargar curso');
      }
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleModule = (moduleId: string) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded.has(moduleId)) {
      newExpanded.delete(moduleId);
    } else {
      newExpanded.add(moduleId);
    }
    setExpandedModules(newExpanded);
  };

  const hasAccess = () => {
    if (!course) return false;
    if (course.isFree) return true;
    if (!session) return false;
    // TODO: Check actual subscription
    return true;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Curso no encontrado</p>
          <Link href="/cursos" className="text-primary-600 hover:text-primary-700">
            ← Volver a cursos
          </Link>
        </div>
      </div>
    );
  }

  const totalVideos = course.modules.reduce(
    (sum, module) => sum + module.videos.length,
    0
  );

  const totalDuration = course.modules.reduce(
    (sum, module) =>
      sum +
      module.videos.reduce((videoSum, video) => videoSum + (video.duration || 0), 0),
    0
  );

  const hours = Math.floor(totalDuration / 3600);
  const minutes = Math.floor((totalDuration % 3600) / 60);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/cursos"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
          >
            <FaArrowLeft />
            Volver a cursos
          </Link>
        </div>
      </header>

      {/* Course Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Info */}
            <div>
              {course.isFree && (
                <span className="inline-block bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  Curso Gratuito
                </span>
              )}
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg mb-6 opacity-90">{course.description}</p>

              <div className="flex items-center gap-6 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <FaPlay />
                  <span>{totalVideos} videos</span>
                </div>
                {totalDuration > 0 && (
                  <div className="flex items-center gap-2">
                    <FaClock />
                    <span>
                      {hours > 0 ? `${hours}h ` : ''}
                      {minutes}min
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <FaCheckCircle />
                  <span>{course.modules.length} módulos</span>
                </div>
              </div>

              {!hasAccess() && (
                <Link
                  href={session ? '/suscripcion' : '/register'}
                  className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  {session ? 'Obtener Acceso' : 'Comenzar Ahora'}
                </Link>
              )}
            </div>

            {/* Thumbnail */}
            {course.thumbnail && (
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-auto"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Contenido del Curso</h2>

        <div className="space-y-4">
          {course.modules.map((module, index) => (
            <ModuleAccordion
              key={module.id}
              module={module}
              index={index}
              isExpanded={expandedModules.has(module.id)}
              onToggle={() => toggleModule(module.id)}
              hasAccess={hasAccess()}
              courseSlug={course.slug}
            />
          ))}
        </div>

        {!hasAccess() && (
          <div className="mt-12 bg-primary-50 border-2 border-primary-200 rounded-lg p-8 text-center">
            <FaLock className="text-4xl text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              Desbloquea el Contenido Completo
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Suscríbete para acceder a todos los videos, ejercicios y contenido
              exclusivo de este curso.
            </p>
            <Link
              href={session ? '/suscripcion' : '/register'}
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              {session ? 'Ver Planes' : 'Registrarse Gratis'}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

function ModuleAccordion({
  module,
  index,
  isExpanded,
  onToggle,
  hasAccess,
  courseSlug,
}: {
  module: Module;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  hasAccess: boolean;
  courseSlug: string;
}) {
  const totalDuration = module.videos.reduce(
    (sum, video) => sum + (video.duration || 0),
    0
  );
  const minutes = Math.floor(totalDuration / 60);

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Module Header */}
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-4 text-left">
          <span className="text-2xl font-bold text-gray-300">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="font-bold text-lg">{module.title}</h3>
            {module.description && (
              <p className="text-sm text-gray-600 mt-1">{module.description}</p>
            )}
            <p className="text-sm text-gray-500 mt-1">
              {module.videos.length} videos • {minutes} min
            </p>
          </div>
        </div>
        {isExpanded ? (
          <FaChevronUp className="text-gray-400" />
        ) : (
          <FaChevronDown className="text-gray-400" />
        )}
      </button>

      {/* Videos List */}
      {isExpanded && (
        <div className="border-t">
          {module.videos.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500">
              No hay videos en este módulo aún
            </div>
          ) : (
            <div className="divide-y">
              {module.videos.map((video, videoIndex) => (
                <VideoItem
                  key={video.id}
                  video={video}
                  index={videoIndex}
                  hasAccess={hasAccess}
                  courseSlug={courseSlug}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function VideoItem({
  video,
  index,
  hasAccess,
  courseSlug,
}: {
  video: Video;
  index: number;
  hasAccess: boolean;
  courseSlug: string;
}) {
  const minutes = video.duration ? Math.floor(video.duration / 60) : 0;
  const seconds = video.duration ? video.duration % 60 : 0;

  return (
    <Link
      href={hasAccess ? `/cursos/${courseSlug}/video/${video.id}` : '#'}
      className={`flex items-center gap-4 px-6 py-4 ${
        hasAccess ? 'hover:bg-gray-50 cursor-pointer' : 'cursor-not-allowed opacity-60'
      } transition`}
      onClick={(e) => {
        if (!hasAccess) {
          e.preventDefault();
          toast.error('Necesitas una suscripción para ver este video');
        }
      }}
    >
      <div className="w-8 text-center">
        {hasAccess ? (
          <FaPlay className="text-primary-600" />
        ) : (
          <FaLock className="text-gray-400" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium">{video.title}</p>
        {video.description && (
          <p className="text-sm text-gray-600 line-clamp-1 mt-1">
            {video.description}
          </p>
        )}
      </div>
      {video.duration && (
        <div className="text-sm text-gray-500">
          {minutes}:{String(seconds).padStart(2, '0')}
        </div>
      )}
    </Link>
  );
}
