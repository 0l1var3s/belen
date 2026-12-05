# Belén: Navidad católica para jóvenes

App para Android e iOS con juegos, dinámicas entre amigos y enseñanzas para vivir el Adviento y la Navidad. Funciona sin internet, sin registro, y guarda el progreso en el teléfono.

## Qué incluye

**Juegos individuales**
1. **¿Quién soy en el pesebre?** 18 personajes con 4 pistas progresivas, puntuación según pistas usadas, dificultad creciente y explicación bíblica.
2. **Trivia navideña.** 96 preguntas en 7 temas (nacimiento, Mateo y Lucas, Adviento, Sagrada Familia, tradiciones, liturgia, significado), 3 dificultades más modo mixto, temporizador opcional, rachas y explicación con fuente.
3. **Ordena la historia.** 4 niveles con arrastrar y soltar (y flechas accesibles). Al final, cronología que distingue Mateo y Lucas.
4. **Completa la cita.** 24 versículos literales con referencia, opciones, validación, explicación y 3 dificultades.

**Juegos para grupos (3 a 5 personas, un solo teléfono, sin internet)**
- **Misión Belén.** Turnos automáticos con 5 tipos de reto (pregunta bíblica, mímica, adivinanza, memoria y creativo), 62 retos más el banco de preguntas, puntuación individual, tabla de posiciones y victoria configurable (por rondas o por puntos). Cualquiera puede pasar un reto sin penalización.
- **¿Quién conoce más la Navidad?** Rondas rápidas con temporizador, categorías bíblica, litúrgica e histórica, dificultad que sube por ronda, desempate a muerte súbita, pantalla final y revancha con el mismo grupo.

**Aprende:** 12 enseñanzas con título, introducción, explicación doctrinal, citas bíblicas, enseñanza práctica, pregunta para reflexionar (con nota privada), reto espiritual y oración.

**Progreso:** puntos, 16 logros, estadísticas por juego, días de uso. **Ajustes:** nombre, tamaño de texto, reducir animaciones, vibración, temporizador, borrar progreso.

**Inicio:** saludo, día litúrgico real (p. ej. «Sábado de la 1.ª semana de Adviento»), corona de Adviento que se enciende por semanas, frase bíblica del día y accesos a todo.

## Arquitectura

```
src/
  content/      Todo el contenido (personajes, preguntas, historias, citas, retos, enseñanzas, versículos)
  domain/       Lógica pura y probada: cada juego, puntuación, logros, calendario litúrgico, progreso
  state/        Estado global y guardado en el teléfono (con migración y recuperación de datos dañados)
  platform/     Adaptadores nativos: almacenamiento, vibración, botón atrás, pantalla de inicio, barras del sistema
  app/          Router con soporte del botón «atrás» y confirmación al salir de una partida
  ui/           Componentes reutilizables (botones, opciones, temporizador, diálogos, avisos, corona de Adviento)
  screens/      Pantallas: inicio, juegos, grupos, enseñanzas, progreso, ajustes
tests/          Pruebas de mecánicas, contenido, progreso y calendario (Vitest)
android/        Proyecto de Android Studio (Capacitor)
ios/            Proyecto de Xcode (Capacitor, Swift Package Manager)
assets/         Ícono y pantalla de inicio en alta resolución
```

Tecnología: React 19 + TypeScript + Vite, empaquetado con **Capacitor 9** para Android e iOS desde una sola base de código. Las pantallas de juego se cargan bajo demanda. Las fuentes (Newsreader y Figtree) van incluidas, así que nada depende de internet.

## Requisitos

- **Node.js 24 o superior** (lo exige Capacitor 9).
- Android: **Android Studio** reciente (incluye el JDK).
- iOS: una **Mac con Xcode** reciente. Para instalar en un iPhone real o publicar, una cuenta de **Apple Developer**.

## Ejecutar

```bash
npm install
npm test          # 50 pruebas de mecánicas y contenido
npm run dev       # versión web en el navegador para desarrollar
```

### Android

```bash
npm run android   # compila, sincroniza y abre Android Studio
```

En Android Studio pulsa **Run** con un teléfono conectado (con depuración USB) o un emulador. Para generar un APK instalable sin abrir Android Studio:

```bash
npm run android:apk
# APK en android/app/build/outputs/apk/debug/app-debug.apk
```

### iOS

En una Mac:

```bash
npm install
npm run ios       # compila, sincroniza y abre Xcode
```

En Xcode, selecciona el target **App** → *Signing & Capabilities* → elige tu equipo (Team). Conecta el iPhone y pulsa **Run**. El proyecto usa Swift Package Manager, así que no necesitas CocoaPods.

### Compilar en la nube (sin instalar nada)

Este repositorio compila las apps en GitHub Actions (pestaña **Actions**):

- **Compilar Android** se ejecuta solo con cada cambio en `main` y deja el artefacto `belen-android-apk`: el APK para instalar en Android.
- **Compilar iOS** se ejecuta a mano (botón *Run workflow*) y deja `belen-ios-simulador`, la app para el simulador de iPhone.

### Versión web (Netlify) para iPhone y cualquier navegador

El archivo `netlify.toml` deja todo configurado. En Netlify: *Add new project → Import an existing project → GitHub → belen → Deploy*. Cada cambio en `main` se publica solo.

En el iPhone, abre el enlace de Netlify en **Safari → Compartir → Agregar a pantalla de inicio**: Belén se abre como una app, a pantalla completa, y funciona sin conexión después de la primera visita.

## Publicar

**Google Play**
1. Crea una llave (una sola vez y guárdala bien):
   `keytool -genkey -v -keystore android/belen-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias belen`
2. Copia `android/keystore.properties.example` como `android/keystore.properties` y completa los datos.
3. `npm run build && npx cap sync android && cd android && ./gradlew bundleRelease`
4. Sube `android/app/build/outputs/bundle/release/app-release.aab` a Google Play Console.

**App Store**
1. En Xcode: *Product → Archive*.
2. En el Organizer: *Distribute App → App Store Connect*.

Identificador de la app en ambas plataformas: `com.navidadcatolica.belen` (puedes cambiarlo en `capacitor.config.ts`, `android/app/build.gradle` y en Xcode antes de publicar).

## Contenido y fuentes

- **Biblia:** texto literal de la traducción católica de **Félix Torres Amat** (1823-1825, dominio público), tomado del corpus abierto del Grupo de Ingeniería Lingüística de la UNAM. Las 93 citas de la app se verificaron automáticamente palabra por palabra contra ese texto; solo se normalizaron mayúsculas de énfasis y dos erratas de digitalización («Girino» → «Cirino», «v» → «y»).
- **Doctrina:** Catecismo de la Iglesia Católica (números de párrafo), Concilio Vaticano II, documentos pontificios (*Admirabile signum*, *Patris corde*, *Redemptoris custos*, *Marialis cultus*), Normas universales sobre el año litúrgico, Ordenación General del Misal Romano y Directorio sobre la piedad popular y la liturgia.
- Las explicaciones están escritas con palabras propias y citan su fuente. Las oraciones breves son originales, salvo el Ave María tradicional.
- Recomendación: antes de distribuirla en una parroquia o diócesis, pide a un sacerdote o catequista que revise el contenido.

Para agregar o cambiar contenido, edita los archivos de `src/content/`. Las pruebas de `tests/content.test.ts` avisan si falta algún dato (por ejemplo, una pregunta sin explicación o una cita sin hueco).

## Privacidad

La app no pide permisos especiales, no recoge datos y no necesita conexión. Todo se guarda en el teléfono (Capacitor Preferences en Android/iOS; almacenamiento local en la versión web).
