import React from "react";

const plans = [
  {
    name: "Plan Básico – “Survival”",
    price: "S/5 mensual",
    color: "border-green-500",
    features: [
      "3GB RAM",
      "Vanilla o Fabric sin mods",
      "2–5 jugadores",
      "Instalación básica",
      "Soporte por chat",
      "Horario: 8:00am – 12:00am",
    ],
    recommended: false,
  },
  {
    name: "Plan Gamer – “Modded” (RECOMENDADO)",
    price: "S/20 mensual",
    color: "border-blue-500",
    features: [
      "6GB RAM",
      "Vanilla / Forge / Fabric con mods",
      "5–10 jugadores",
      "Instalación de mods incluida",
      "Backups automáticos",
      "Soporte prioritario",
    ],
    recommended: true,
  },
  {
    name: "Plan PRO – “Premium”",
    price: "S/30 mensual",
    color: "border-red-500",
    features: [
      "8GB RAM base",
      "Vanilla o modpacks pesados",
      "10–20 jugadores",
      "Optimización avanzada",
      "Backups + restauración",
      "Prioridad de recursos",
      "Soporte rápido",
      "Extra: +1GB RAM por S/5 (máx 12GB)",
    ],
    recommended: false,
  },
];

export default function PlansSection() {
  return (
    <section className="py-16 bg-black text-white" id="planes">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-8 text-center font-minecraft">Elige tu plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`relative border-4 ${plan.color} rounded-2xl p-8 shadow-xl flex flex-col items-center bg-gradient-to-b from-green-950 to-black ${plan.recommended ? "scale-105 z-10 border-8 border-blue-500 shadow-blue-500/50" : ""} transition-transform`}
            >
              {plan.recommended && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg animate-bounce">RECOMENDADO</span>
              )}
              <h3 className="text-xl font-bold mb-2 text-green-300 text-center font-minecraft">{plan.name}</h3>
              <div className="text-3xl font-extrabold mb-4 text-green-400">{plan.price}</div>
              <ul className="mb-6 space-y-2 text-left">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="https://wa.me/51979668406" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all text-base mt-auto">¡Lo quiero!</a>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-gray-400">
          <span className="font-bold text-green-300">Mantenimiento:</span> Todos los planes tienen mantenimiento los lunes de 8:00am a 4:00pm<br />
          <span className="font-bold text-green-300">Conexión:</span> Acceso mediante túnel seguro (tipo Playit)
        </div>
      </div>
    </section>
  );
}
