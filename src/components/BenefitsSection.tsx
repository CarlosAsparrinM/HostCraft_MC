import React from "react";

const benefits = [
  {
    icon: "🛠️",
    title: "Instalación de mods",
    desc: "Nos encargamos de instalar y configurar los mods que quieras."
  },
  {
    icon: "⚡",
    title: "Optimización",
    desc: "Servidores rápidos y estables, sin lag ni caídas."
  },
  {
    icon: "💬",
    title: "Soporte rápido",
    desc: "Resolvemos tus dudas y problemas en minutos."
  },
  {
    icon: "🎮",
    title: "Sin complicaciones técnicas",
    desc: "Tú solo juegas, nosotros nos encargamos del resto."
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-16 bg-green-950 text-white" id="beneficios">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-8 text-center font-minecraft">¿Por qué elegir HostCraft MC?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {benefits.map((b) => (
            <div key={b.title} className="flex flex-col items-center bg-green-900/60 rounded-xl p-6 shadow-lg">
              <div className="text-4xl mb-2">{b.icon}</div>
              <div className="font-bold text-green-300 mb-1 text-center">{b.title}</div>
              <div className="text-sm text-gray-200 text-center">{b.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
