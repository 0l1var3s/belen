# Belén para iPhone (iOS): primeros pasos

Este paquete es el proyecto completo de la app para iOS (código, contenido, pruebas y proyecto de Xcode). Apple solo permite compilar apps de iPhone en una **Mac con Xcode**.

## En una Mac

1. Instala **Node.js 24** (nodejs.org) y **Xcode** (App Store).
2. Abre Terminal en esta carpeta y ejecuta:
   ```bash
   npm install
   npm run ios
   ```
3. Se abre Xcode. Selecciona el proyecto **App** → pestaña **Signing & Capabilities** → elige tu **Team** (sirve un Apple ID gratuito para probar en tu propio iPhone).
4. Conecta tu iPhone, elígelo arriba como destino y pulsa **Run ▶**. La primera vez, en el iPhone ve a *Ajustes → General → VPN y gestión de dispositivos* y confía en tu perfil de desarrollador.

No necesitas CocoaPods: el proyecto usa Swift Package Manager.

## Sin Mac (compilar en la nube)

Sube esta carpeta a un repositorio de GitHub. El flujo «Compilar iOS» (pestaña **Actions**) compila la app en una Mac de GitHub y deja **belen-ios-simulador** para el simulador. Para instalar en iPhones reales o publicar se necesita una cuenta de **Apple Developer** (99 USD al año) y firmar la app.

## Publicar en la App Store

En Xcode: *Product → Archive* y luego *Distribute App → App Store Connect*. Más detalles en `README.md`.
