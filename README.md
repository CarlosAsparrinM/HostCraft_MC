
# HostCraft MC – Landing Page

Landing page moderna y optimizada para conversión, para el servicio de hosting de servidores de Minecraft "HostCraft MC".

## Estructura del proyecto

- **Next.js (App Router)**
- **TailwindCSS**
- Componentes reutilizables en `src/components/`
- Imágenes y fuentes en `public/`

## Componentes principales

- `HeroSection`: Hero con fondo Minecraft y CTA
- `PlansSection`: Cards de planes
- `BenefitsSection`: Beneficios destacados
- `HowItWorksSection`: Pasos del proceso
- `FinalCTASection`: Llamado final a la acción

## Instrucciones paso a paso

### 1. Crear el proyecto (si parte de cero)

```bash
npx create-next-app@latest hostcraft_mc --ts --app --tailwind --eslint
cd hostcraft_mc
```

### 2. Instalar dependencias (si es necesario)

```bash
npm install
```

### 3. Ejecutar en local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver la landing.

### 4. Subir a GitHub

```bash
git init
git add .
git commit -m "Landing HostCraft MC"
git branch -M main
git remote add origin https://github.com/tu-usuario/hostcraft_mc.git
git push -u origin main
```

### 5. Desplegar en Vercel

1. Ve a [https://vercel.com/import](https://vercel.com/import)
2. Importa tu repo de GitHub
3. Sigue los pasos de Vercel (Next.js es detectado automáticamente)
4. ¡Listo! Tu landing estará online.

---

### Extras

- Personaliza los links de Discord y WhatsApp en los componentes.
- Puedes cambiar imágenes y fuentes en la carpeta `public/`.

---

**¡Listo para convertir visitas en clientes!**

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
