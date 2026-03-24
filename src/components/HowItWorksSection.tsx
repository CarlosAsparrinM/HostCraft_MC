import React from "react";

const steps = [
  {
    step: 1,
    title: "Nos contactas",
    desc: "Escríbenos por Discord o WhatsApp para contarnos qué servidor quieres."
  },
  {
    step: 2,
    title: "Configuramos tu servidor",
    desc: "Preparamos todo según tus necesidades y preferencias."
  },
  {
    step: 3,
    title: "Te lo entregamos listo",
    desc: "Recibe tu servidor funcionando y listo para jugar."
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 bg-black text-white" id="como-funciona">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-8 text-center font-minecraft">¿Cómo funciona?</h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          {steps.map((s) => (
            <div key={s.step} className="flex flex-col items-center bg-green-900/60 rounded-xl p-8 shadow-lg w-full md:w-1/3">
              <div className="text-3xl font-extrabold text-green-400 mb-2">Paso {s.step}</div>
              <div className="font-bold text-green-300 mb-1 text-center">{s.title}</div>
              <div className="text-sm text-gray-200 text-center">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
