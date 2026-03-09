'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import apiClient from '@/lib/api-client';
import Link from 'next/link';
import { FaLock, FaPlay, FaBook, FaClock, FaCheckCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  isFree: boolean;
  published: boolean;
  modules: Module[];
}

interface Module {
  id: string;
  title: string;
  videos: Video[];
}

interface Video {
  id: string;
  title: string;
  duration: number;
}

export default function CursosPage() {
  const { data: session } = useSession();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'FREE' | 'PREMIUM'>('ALL');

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

  const hasAccess = (course: Course) => {
    if (course.isFree) return true;
    if (!session) return false;
    
    // TODO: Check actual subscription status from user
    // For now, assume logged users have access
    return true;
  };

  const filteredCourses = courses.filter((course) => {
    if (filter === 'FREE') return course.isFree;
    if (filter === 'PREMIUM') return !course.isFree;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Victoria Scioli Academy
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/cursos" className="text-gray-700 hover:text-primary-600 font-medium">
              Cursos
            </Link>
            {session ? (
              <>
                <Link href="/mi-progreso" className="text-gray-700 hover:text-primary-600">
                  Mi Progreso
                </Link>
                <Link href="/perfil" className="text-gray-700 hover:text-primary-600">
                  Perfil
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
                  >
                    Admin
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-primary-600">
                  Iniciar Sesión
                </Link>
                <Link
                  href="/register"
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
                >
                  Registrarse
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Cursos de Piano Online
          </h1>
          <p className="text-xl mb-6 max-w-2xl">
            Aprende piano a tu ritmo con nuestros cursos estructurados y
            contenido de alta calidad.
          </p>
          {!session && (
            <Link
              href="/register"
              className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Comenzar Gratis
            </Link>
          )}
        </div>
      </section>

      {/* Filters */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8">
          <FilterButton
            active={filter === 'ALL'}
            onClick={() => setFilter('ALL')}
            label="Todos los Cursos"
          />
          <FilterButton
            active={filter === 'FREE'}
            onClick={() => setFilter('FREE')}
            label="Cursos Gratuitos"
          />
          <FilterButton
            active={filter === 'PREMIUM'}
            onClick={() => setFilter('PREMIUM')}
            label="Cursos Premium"
          />
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg mb-4">
              No hay cursos disponibles en esta categoría
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                hasAccess={hasAccess(course)}
                isLoggedIn={!!session}
              />
            ))}
          </div>
        )}
      </div>

      {/* CTA Section */}
      {!session && (
        <section className="bg-primary-50 py-16 mt-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              ¿Listo para comenzar tu viaje musical?
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Únete a nuestra comunidad y accede a cursos profesionales de piano
              desde la comodidad de tu hogar.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/register"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
              >
                Comenzar Gratis
              </Link>
              <Link
                href="/#pricing"
                className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition"
              >
                Ver Planes
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Victoria Scioli Academy. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

function CourseCard({
  course,
  hasAccess,
  isLoggedIn,
}: {
  course: Course;
  hasAccess: boolean;
  isLoggedIn: boolean;
}) {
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
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition group">
      {/* Thumbnail */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FaBook className="text-6xl text-gray-400" />
          </div>
        )}

        {/* Badge */}
        <div className="absolute top-3 right-3">
          {course.isFree ? (
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Gratis
            </span>
          ) : (
            <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Premium
            </span>
          )}
        </div>

        {/* Lock Overlay */}
        {!hasAccess && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <FaLock className="text-white text-4xl" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 line-clamp-2">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {course.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <FaPlay className="text-primary-600" />
            <span>{totalVideos} videos</span>
          </div>
          {totalDuration > 0 && (
            <div className="flex items-center gap-1">
              <FaClock className="text-primary-600" />
              <span>
                {hours > 0 ? `${hours}h ` : ''}
                {minutes}min
              </span>
            </div>
          )}
        </div>

        {/* Modules Preview */}
        {course.modules.length > 0 && (
          <div className="mb-4 text-sm text-gray-600">
            <p className="font-medium mb-1">{course.modules.length} módulos:</p>
            <ul className="space-y-1">
              {course.modules.slice(0, 3).map((module) => (
                <li key={module.id} className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-1">{module.title}</span>
                </li>
              ))}
              {course.modules.length > 3 && (
                <li className="text-gray-400">
                  + {course.modules.length - 3} módulos más
                </li>
              )}
            </ul>
          </div>
        )}

        {/* CTA Button */}
        {hasAccess ? (
          <Link
            href={`/cursos/${course.slug}`}
            className="block w-full bg-primary-600 text-white text-center px-4 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            Ver Curso
          </Link>
        ) : (
          <Link
            href={isLoggedIn ? '/suscripcion' : '/register'}
            className="block w-full bg-gray-200 text-gray-700 text-center px-4 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            {isLoggedIn ? 'Suscribirse para acceder' : 'Registrarse'}
          </Link>
        )}
      </div>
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
      className={`px-6 py-2 rounded-lg font-medium transition ${
        active
          ? 'bg-primary-600 text-white'
          : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
      }`}
    >
      {label}
    </button>
  );
}
