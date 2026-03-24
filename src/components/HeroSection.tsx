import React from "react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center bg-gradient-to-b from-green-900 via-green-800 to-black px-4 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/minecraft-bg.jpg')] bg-cover bg-center opacity-30 pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-green-400 drop-shadow-lg mb-4 font-minecraft">HostCraft MC</h1>
        <p className="text-lg md:text-2xl text-white mb-8 font-semibold drop-shadow-md">¡Tu servidor de Minecraft listo, optimizado y sin complicaciones!</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://discord.gg/Qd9dtH2m" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-black font-bold py-3 px-8 rounded-lg shadow-lg transition-all text-lg flex items-center justify-center">
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.369A19.791 19.791 0 0016.885 3.1a.074.074 0 00-.078.037c-.34.607-.719 1.396-.984 2.025-2.963-.447-5.926-.447-8.89 0-.266-.629-.645-1.418-.984-2.025a.077.077 0 00-.078-.037A19.736 19.736 0 003.684 4.369a.069.069 0 00-.032.027C.533 9.09-.32 13.604.099 18.057a.082.082 0 00.031.056c3.733 2.747 7.29 2.213 10.823 1.963.527-.039 1.054-.078 1.578-.078.524 0 1.051.039 1.578.078 3.533.25 7.09.784 10.823-1.963a.077.077 0 00.031-.056c.421-4.453-.434-8.967-3.553-13.661a.061.061 0 00-.031-.027zM8.02 15.331c-1.183 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.156-2.418 1.21 0 2.174 1.095 2.156 2.418 0 1.334-.946 2.419-2.156 2.419zm7.96 0c-1.183 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.156-2.418 1.21 0 2.174 1.095 2.156 2.418 0 1.334-.946 2.419-2.156 2.419z"/></svg>
            Discord
          </a>
          <a href="https://wa.me/51979668406" target="_blank" rel="noopener noreferrer" className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all text-lg flex items-center justify-center">
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M20.52 3.48A12.07 12.07 0 0012 0C5.37 0 0 5.37 0 12c0 2.12.55 4.19 1.6 6.01L0 24l6.18-1.62A12.07 12.07 0 0012 24c6.63 0 12-5.37 12-12 0-3.21-1.25-6.23-3.48-8.52zM12 22.09c-1.85 0-3.66-.5-5.23-1.44l-.37-.22-3.67.96.98-3.58-.24-.37A10.09 10.09 0 012.09 12c0-5.47 4.44-9.91 9.91-9.91 2.65 0 5.15 1.03 7.03 2.91A9.91 9.91 0 0121.91 12c0 5.47-4.44 9.91-9.91 9.91zm5.13-7.19c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.41-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.18-.29.28-.48.09-.19.05-.36-.02-.5-.07-.14-.61-1.47-.84-2.01-.22-.54-.45-.47-.61-.48-.16-.01-.35-.01-.54-.01-.19 0-.5.07-.76.34-.26.27-1 1-.97 2.43.03 1.43 1.03 2.81 1.18 3.01.15.2 2.03 3.1 4.93 4.22.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z"/></svg>
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
