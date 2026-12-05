# Belén para Android: primeros pasos

Este paquete es el proyecto completo de la app para Android (código, contenido, pruebas y proyecto de Android Studio).

## Opción A: con Android Studio (recomendada)

1. Instala **Node.js 24** (nodejs.org) y **Android Studio**.
2. Abre una terminal en esta carpeta y ejecuta:
   ```bash
   npm install
   npm run android
   ```
3. Se abre Android Studio. Conecta tu teléfono (con «Depuración USB» activada) o crea un emulador y pulsa **Run ▶**.

Para obtener un APK que puedas pasar a cualquier teléfono:
```bash
npm run android:apk
```
El archivo queda en `android/app/build/outputs/apk/debug/app-debug.apk`. En el teléfono, permite «instalar apps de origen desconocido» para abrirlo.

## Opción B: sin instalar nada (compilar en la nube)

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta.
2. Ve a la pestaña **Actions**: el flujo «Compilar Android» se ejecuta solo.
3. Al terminar (unos 10 minutos), descarga **belen-android-apk**.

## Publicar en Google Play

Sigue la sección «Publicar» del `README.md` (firma con `android/keystore.properties` y `./gradlew bundleRelease`).
