# 🌿 Parque Omar — App Móvil Android
## Guía de Instalación Completa

---

## ¿Qué necesitas antes de empezar?

| Herramienta | Versión mínima | Descarga |
|---|---|---|
| Node.js | v18 o superior | https://nodejs.org |
| npm | v9 o superior | (viene con Node.js) |
| Expo Go (app Android) | última versión | Google Play Store |

> ✅ **No necesitas Android Studio ni compilar el APK** para probarlo.
> Solo instala Expo Go en tu teléfono y listo.

---

## OPCIÓN A — Probar en tu teléfono Android (más fácil, recomendado)

### Paso 1: Instala Node.js en tu computadora
1. Ve a https://nodejs.org
2. Descarga la versión **LTS** (la verde)
3. Instálala con todas las opciones por defecto

### Paso 2: Instala Expo Go en tu teléfono Android
1. Abre Google Play Store en tu teléfono
2. Busca **"Expo Go"**
3. Instala la app (es gratis, de Expo)

### Paso 3: Descomprime esta carpeta
Descomprime `parque_omar_app.zip` en cualquier lugar de tu computadora, por ejemplo:
```
C:\Users\TuNombre\Desktop\parque_omar_app\
```

### Paso 4: Abre una terminal en esa carpeta
- **Windows**: Click derecho dentro de la carpeta → "Abrir en Terminal" (o busca "cmd")
- **Mac/Linux**: Terminal → `cd ruta/a/parque_omar_app`

### Paso 5: Instala las dependencias
Escribe este comando y presiona Enter:
```bash
npm install
```
⏳ Espera unos minutos mientras descarga todo (solo la primera vez).

### Paso 6: Inicia el servidor
```bash
npx expo start
```
Aparecerá un **código QR** en la terminal.

### Paso 7: Abre la app en tu teléfono
1. Asegúrate de que tu teléfono y computadora estén en la **misma red WiFi**
2. Abre **Expo Go** en tu teléfono Android
3. Toca **"Scan QR Code"**
4. Apunta la cámara al código QR de la terminal
5. ¡La app carga en tu teléfono! 🎉

---

## OPCIÓN B — Generar un APK para instalar sin computadora

### Requisitos adicionales
- Cuenta gratuita en https://expo.dev (regístrate)
- EAS CLI instalado

### Comandos
```bash
# 1. Instala EAS CLI
npm install -g eas-cli

# 2. Inicia sesión en Expo
eas login

# 3. Configura el proyecto (solo la primera vez)
eas build:configure

# 4. Construye el APK para Android
eas build --platform android --profile preview
```

Cuando termine (10–20 minutos), recibirás un enlace para descargar el **APK**.

Luego en tu teléfono Android:
1. Descarga el APK desde el enlace
2. Ve a **Ajustes → Seguridad → Fuentes desconocidas** → Activa
3. Abre el APK descargado e instala

---

## Estructura del proyecto

```
parque_omar_app/
├── App.js              ← Punto de entrada principal
├── app.json            ← Configuración de la app (nombre, ícono, etc.)
├── package.json        ← Dependencias del proyecto
├── babel.config.js     ← Configuración del compilador
└── src/
    ├── data.js         ← Toda la base de datos botánica
    ├── Icons.js        ← Iconos SVG (palma, pino, hoja, flor)
    ├── WheelMenu.js    ← Componente de la rueda de navegación
    └── SpeciesDetail.js ← Pantalla de detalle de especie
```

---

## Personalización rápida

### Cambiar el nombre de la app
Edita `app.json`:
```json
"name": "Parque Omar",
"slug": "parque-omar"
```

### Agregar nuevas especies
Edita `src/data.js` siguiendo la estructura existente:
```javascript
{ 
  id: "s_nuevo", 
  name: "Nombre científico", 
  common: "Nombre común", 
  type: "Descripción del árbol", 
  hoja: "Descripción de las hojas.", 
  flor: "Descripción de flores y frutos." 
}
```

---

## Solución de problemas comunes

| Problema | Solución |
|---|---|
| `npm install` falla | Asegúrate de tener Node.js v18+ instalado |
| QR no conecta | Verifica que PC y teléfono estén en el mismo WiFi |
| App muy lenta al cargar | Normal la primera vez; las siguientes son más rápidas |
| Error "metro bundler" | Cierra y vuelve a correr `npx expo start` |

---

## Soporte

Desarrollado con **Expo SDK 51** + **React Native 0.74**
Compatible con Android 6.0 (API 23) o superior.
