'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { FaPlay, FaBook, FaCheckCircle, FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Navbar from '@/components/Navbar';
import { useState } from 'react';

export default function Home() {
  const { data: session } = useSession();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'María González',
      role: 'Estudiante',
      image: 'https://i.pravatar.cc/150?img=1',
      text: 'Victoria es una profesora increíble. En 3 meses logré tocar mis primeras canciones. ¡Altamente recomendado!',
      rating: 5,
    },
    {
      name: 'Juan Pérez',
      role: 'Profesional',
      image: 'https://i.pravatar.cc/150?img=3',
      text: 'Los cursos están muy bien estructurados. Perfecto para aprender a tu propio ritmo.',
      rating: 5,
    },
    {
      name: 'Laura Martínez',
      role: 'Principiante',
      image: 'https://i.pravatar.cc/150?img=5',
      text: 'Siempre quise aprender piano y con Victoria lo logré. Las clases son claras y fáciles de seguir.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section with Video Background */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-warm-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Aprende Piano con
              <span className="text-primary-400"> Victoria Scioli</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Cursos profesionales de piano online. Desde principiantes hasta avanzados.
              Aprende a tu ritmo, desde la comodidad de tu hogar.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {!session ? (
                <>
                  <Link
                    href="/register"
                    className="bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Empieza tu Primera Clase Gratis
                  </Link>
                  <Link
                    href="/cursos"
                    className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-secondary-900 transition"
                  >
                    Ver Cursos
                  </Link>
                </>
              ) : (
                <Link
                  href="/cursos"
                  className="bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition transform hover:scale-105 shadow-lg"
                >
                  Explorar Cursos
                </Link>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-accent-400" />
                <span>Más de 500 estudiantes</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-accent-400" />
                <span>Contenido actualizado</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-accent-400" />
                <span>Aprende a tu ritmo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-warm-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              ¿Cómo Funciona?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tres simples pasos para comenzar tu viaje musical
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <StepCard
              number="1"
              title="Regístrate Gratis"
              description="Crea tu cuenta en menos de un minuto y accede al curso básico sin costo."
              icon="📝"
            />
            <StepCard
              number="2"
              title="Elige tu Curso"
              description="Explora nuestra biblioteca de cursos y elige el que se adapte a tu nivel."
              icon="🎹"
            />
            <StepCard
              number="3"
              title="Aprende y Practica"
              description="Sigue las lecciones paso a paso y practica a tu propio ritmo."
              icon="⭐"
            />
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              Cursos Destacados
            </h2>
            <p className="text-xl text-gray-600">
              Comienza con nuestros cursos más populares
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <CoursePreviewCard
              title="Fundamentos del Piano"
              description="Aprende las bases del piano desde cero"
              level="Principiante"
              duration="8 semanas"
              isFree={true}
            />
            <CoursePreviewCard
              title="Técnica Avanzada"
              description="Perfecciona tu técnica con ejercicios profesionales"
              level="Avanzado"
              duration="12 semanas"
              isFree={false}
            />
            <CoursePreviewCard
              title="Repertorio Clásico"
              description="Domina las piezas más icónicas del piano"
              level="Intermedio"
              duration="10 semanas"
              isFree={false}
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/cursos"
              className="inline-block bg-secondary-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-secondary-800 transition"
            >
              Ver Todos los Cursos
            </Link>
          </div>
        </div>
      </section>

      {/* About Victoria Section */}
      <section className="py-20 bg-gradient-to-br from-warm-50 to-primary-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg opacity-20 blur-lg"></div>
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=800&fit=crop"
                  alt="Victoria Scioli"
                  className="relative rounded-lg shadow-2xl w-full"
                />
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-secondary-900 mb-6">
                Sobre Victoria Scioli
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Pianista profesional con más de 15 años de experiencia en la enseñanza.
                Graduada del Conservatorio Nacional, Victoria ha ayudado a cientos de
                estudiantes a alcanzar sus metas musicales.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Su método único combina técnica clásica con pedagogía moderna,
                haciendo que el aprendizaje sea efectivo y divertido para todas las edades.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-4 rounded-lg shadow">
                  <p className="text-3xl font-bold text-primary-500">15+</p>
                  <p className="text-gray-600">Años de Experiencia</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                  <p className="text-3xl font-bold text-primary-500">500+</p>
                  <p className="text-gray-600">Estudiantes</p>
                </div>
              </div>

              <Link
                href="/sobre-victoria"
                className="inline-block border-2 border-secondary-900 text-secondary-900 px-6 py-3 rounded-full font-semibold hover:bg-secondary-900 hover:text-white transition"
              >
                Conoce más sobre Victoria
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 bg-secondary-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Lo que Dicen Nuestros Estudiantes
            </h2>
            <p className="text-xl text-gray-300">
              Testimonios reales de personas que transformaron su vida con la música
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="bg-white text-gray-900 rounded-2xl shadow-2xl p-8 md:p-12">
              <FaQuoteLeft className="text-4xl text-primary-500 mb-6" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <FaStar key={i} className="text-warm-400 text-xl" />
                ))}
              </div>

              <p className="text-xl mb-8 leading-relaxed italic">
                "{testimonials[currentTestimonial].text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <p className="font-bold text-lg">{testimonials[currentTestimonial].name}</p>
                  <p className="text-gray-600">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white text-secondary-900 p-4 rounded-full shadow-lg hover:bg-gray-100 transition"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white text-secondary-900 p-4 rounded-full shadow-lg hover:bg-gray-100 transition"
            >
              <FaChevronRight />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    index === currentTestimonial ? 'bg-primary-500 w-8' : 'bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-warm-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              Planes y Precios
            </h2>
            <p className="text-xl text-gray-600">
              Elige el plan que mejor se adapte a tus necesidades
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <PricingCard
              name="Gratuito"
              price="$0"
              period="siempre"
              features={[
                'Curso básico completo',
                'Acceso a recursos gratuitos',
                'Comunidad de estudiantes',
                'Soporte por email',
              ]}
              cta="Comenzar Gratis"
              ctaLink="/register"
              highlighted={false}
            />

            {/* Monthly Plan */}
            <PricingCard
              name="Mensual"
              price="$2,500"
              period="mes"
              features={[
                'Acceso a todos los cursos',
                'Contenido nuevo cada mes',
                'Soporte prioritario',
                'Certificados de finalización',
                'Sin permanencia',
              ]}
              cta="Suscribirse"
              ctaLink="/register"
              highlighted={true}
              badge="Más Popular"
            />

            {/* Annual Plan */}
            <PricingCard
              name="Anual"
              price="$25,000"
              period="año"
              features={[
                'Todos los beneficios mensuales',
                'Ahorra $5,000 al año',
                'Acceso de por vida a cursos',
                'Clases en vivo mensuales',
                'Material descargable',
              ]}
              cta="Suscribirse"
              ctaLink="/register"
              highlighted={false}
              badge="Mejor Valor"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            <FAQItem
              question="¿Necesito tener un piano para empezar?"
              answer="Idealmente sí, pero puedes comenzar con un teclado electrónico de 61 teclas. Te recomendaremos opciones según tu presupuesto."
            />
            <FAQItem
              question="¿Los cursos son en vivo o grabados?"
              answer="Los cursos son grabados para que puedas verlos a tu ritmo. Los suscriptores premium tienen acceso a clases en vivo mensuales."
            />
            <FAQItem
              question="¿Puedo cancelar mi suscripción en cualquier momento?"
              answer="Sí, puedes cancelar cuando quieras sin penalizaciones. Tendrás acceso hasta el final de tu período de facturación."
            />
            <FAQItem
              question="¿Hay límite de edad para aprender?"
              answer="¡Para nada! Nuestros estudiantes van desde los 8 hasta los 70 años. Nunca es tarde para aprender piano."
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      {!session && (
        <section className="py-20 bg-gradient-to-r from-secondary-900 to-primary-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              ¿Listo para Comenzar tu Viaje Musical?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Únete a cientos de estudiantes que ya están aprendiendo piano con Victoria
            </p>
            <Link
              href="/register"
              className="inline-block bg-primary-500 text-white px-12 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition transform hover:scale-105 shadow-lg"
            >
              Empieza Gratis Hoy
            </Link>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-secondary-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Victoria Scioli Academy</h3>
              <p className="text-gray-400">
                Aprende piano con una profesional. Cursos online para todos los niveles.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Cursos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/cursos" className="hover:text-primary-400">Todos los Cursos</Link></li>
                <li><Link href="/cursos?filter=FREE" className="hover:text-primary-400">Cursos Gratuitos</Link></li>
                <li><Link href="/cursos?filter=PREMIUM" className="hover:text-primary-400">Cursos Premium</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/contacto" className="hover:text-primary-400">Contacto</Link></li>
                <li><Link href="/faq" className="hover:text-primary-400">FAQ</Link></li>
                <li><Link href="/terminos" className="hover:text-primary-400">Términos</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-primary-400">Instagram</a>
                <a href="#" className="hover:text-primary-400">YouTube</a>
                <a href="#" className="hover:text-primary-400">Facebook</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Victoria Scioli Academy. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

function StepCard({ number, title, description, icon }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition transform hover:-translate-y-2">
      <div className="text-6xl mb-4">{icon}</div>
      <div className="inline-block bg-primary-100 text-primary-600 font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto">
        {number}
      </div>
      <h3 className="text-xl font-bold text-secondary-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function CoursePreviewCard({ title, description, level, duration, isFree }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2">
      <div className="h-48 bg-gradient-to-br from-primary-500 to-accent-500 relative">
        {isFree && (
          <span className="absolute top-4 right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Gratis
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-secondary-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex justify-between text-sm text-gray-500 mb-4">
          <span>📚 {level}</span>
          <span>⏱️ {duration}</span>
        </div>
        <Link
          href="/cursos"
          className="block text-center bg-secondary-900 text-white py-2 rounded-lg hover:bg-secondary-800 transition"
        >
          Ver Curso
        </Link>
      </div>
    </div>
  );
}

function PricingCard({ name, price, period, features, cta, ctaLink, highlighted, badge }: any) {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-8 relative ${
      highlighted ? 'border-4 border-primary-500 transform scale-105' : ''
    }`}>
      {badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
          {badge}
        </div>
      )}
      <h3 className="text-2xl font-bold text-secondary-900 mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-secondary-900">{price}</span>
        <span className="text-gray-600">/{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature: string, index: number) => (
          <li key={index} className="flex items-start gap-2">
            <FaCheckCircle className="text-accent-500 mt-1 flex-shrink-0" />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        href={ctaLink}
        className={`block text-center py-3 rounded-lg font-semibold transition ${
          highlighted
            ? 'bg-primary-500 text-white hover:bg-primary-600'
            : 'bg-gray-200 text-secondary-900 hover:bg-gray-300'
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
      >
        <span className="font-semibold text-secondary-900">{question}</span>
        <span className="text-2xl text-primary-500">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="px-6 pb-4 text-gray-700">
          {answer}
        </div>
      )}
    </div>
  );
}
