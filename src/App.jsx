// src/App.jsx
import { useState } from 'react'
import './index.css' // Tailwind import

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    mensaje: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Gracias ${formData.nombre}, tu mensaje fue enviado.`)
    setFormData({ nombre: '', correo: '', mensaje: '' })
  }

  return (
    <div className="font-sans text-gray-800">
      {/* Hero */}
      <header className="bg-gradient-to-r from-green-500 to-green-700 text-white">
        <nav className="container mx-auto flex justify-between items-center py-6 px-4">
          <h1 className="text-2xl font-bold">SENA</h1>
          <ul className="flex gap-6">
            <li><a href="#inicio" className="hover:text-green-200">Inicio</a></li>
            <li><a href="#empresa" className="hover:text-green-200">Empresa</a></li>
            <li><a href="#contacto" className="hover:text-green-200">Contacto</a></li>
          </ul>
        </nav>
        <div id="inicio" className="text-center py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Servicio Nacional de Aprendizaje</h2>
          <p className="text-xl md:text-2xl mb-6">FORMACIÓN PARA EL TRABAJO</p>
          <a 
            href="#programas"
            className="px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white font-bold rounded-lg hover:from-green-500 hover:to-green-700 transition"
          >
            CONOCER MÁS
          </a>
        </div>
      </header>

      {/* Programas de Formación */}
      <section id="programas" className="py-20 bg-gray-100">
        <div className="container mx-auto text-center px-4">
          <h3 className="text-3xl font-bold mb-12">PROGRAMAS DE FORMACIÓN</h3>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transform transition">
              <h4 className="text-xl font-semibold mb-4">ADSO</h4>
              <p>Aprende desarrollo de software y metodologías modernas.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transform transition">
              <h4 className="text-xl font-semibold mb-4">ANIMACIÓN 3D</h4>
              <p>Diseña personajes, animaciones y mundos en 3D.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transform transition">
              <h4 className="text-xl font-semibold mb-4">REDES DE DATOS</h4>
              <p>Configura, administra y asegura redes de datos modernas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20">
        <div className="container mx-auto px-4 max-w-xl">
          <h3 className="text-3xl font-bold text-center mb-8">CONTACTO</h3>
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow flex flex-col gap-4">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <input
              type="email"
              name="correo"
              placeholder="Correo"
              value={formData.correo}
              onChange={handleChange}
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <textarea
              name="mensaje"
              placeholder="Mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              rows="4"
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            ></textarea>
            <button 
              type="submit"
              className="bg-gradient-to-r from-green-500 to-green-700 text-white font-bold py-2 px-4 rounded-lg hover:from-green-600 hover:to-green-800 transition"
            >
              Contactar
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-green-700 text-white py-6 text-center">
        &copy; {new Date().getFullYear()} Servicio Nacional de Aprendizaje
      </footer>
    </div>
  )
}

export default App
