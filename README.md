# ⚽ Torneo FIFA – IA First Development

Este proyecto es una aplicación web para la gestión de un torneo estilo **liga + cuadrangular + final**, desarrollada bajo un enfoque **IA First**:  
todo el diseño, la lógica y la organización del código fueron creados en colaboración con inteligencia artificial, priorizando claridad, modularidad y facilidad de extensión.  

---

## 🚀 Características principales

- **Liga ida y vuelta**:  
  Se genera un fixture con todos los equipos inscritos.  
  Cada equipo juega contra todos los demás en partidos de ida y vuelta.  

- **Tabla de posiciones dinámica**:  
  La aplicación actualiza automáticamente la tabla de posiciones tras cada fecha, calculando:
  - Puntos  
  - Goles a favor (GF)  
  - Goles en contra (GC)  
  - Diferencia de gol (DG)  

- **Clasificación al cuadrangular**:  
  Una vez terminada la liga, los **4 primeros equipos** avanzan al cuadrangular final.  

- **Cuadrangular ida y vuelta**:  
  Cada uno de los 4 equipos juega contra los otros 3 en partidos de ida y vuelta.  
  Se actualiza una tabla con la misma lógica de puntos y goles.  

- **Final ida y vuelta**:  
  Los **dos mejores equipos del cuadrangular** clasifican a la final.  
  La final se juega en dos partidos (ida y vuelta) y se define un campeón global.  

- **Valor global de la final**:  
  Se conserva un objeto global (`valorGlobalFinal`) con la información de:
  - Finalistas  
  - Resultados de ambos partidos  
  - Marcador acumulado  
  - Campeón definido  

---

## 🛠️ Estructura del proyecto

El proyecto está modularizado en diferentes scripts para mantener la lógica separada:

- `main.js` → Script principal, maneja variables globales y delega funciones.  
- `liga.js` → Lógica de la liga (creación de fixture, actualización de tabla, avance por fechas).  
- `cuadrangular.js` → Lógica del cuadrangular final.  
- `final.js` → Lógica de la final ida y vuelta y almacenamiento del valor global.  
- `index.html` → Interfaz principal de la aplicación.  
- `style.css` → Estilos básicos para la visualización.  

---

## 📌 Uso de la aplicación

1. **Agregar equipos**:  
   En el formulario inicial escribe el nombre del equipo y pulsa *Agregar equipo*.  

2. **Generar liga**:  
   Pulsa *Generar Liga* para crear el fixture ida y vuelta y empezar el torneo.  

3. **Registrar resultados**:  
   Completa los resultados de cada fecha y pulsa *Guardar Fecha*.  
   La aplicación actualiza automáticamente la tabla de posiciones.  

4. **Cuadrangular**:  
   Al finalizar la liga, pulsa *Iniciar Cuadrangular*.  
   Registra los resultados de cada fecha de cuadrangular.  

5. **Final**:  
   Los dos mejores equipos del cuadrangular juegan la final ida y vuelta.  
   Al registrar ambos resultados, la aplicación muestra al campeón y guarda la información en la variable global.  

---

## 🧠 Enfoque IA First

Este desarrollo fue realizado aplicando la filosofía **IA First**:  
- La arquitectura, modularización y documentación se diseñaron en conjunto con inteligencia artificial.  
- El flujo del torneo fue estructurado paso a paso con la asistencia de IA, manteniendo la simplicidad sin sacrificar escalabilidad.  
- Las decisiones de diseño (ejemplo: pasar de botones por partido a un único botón por fecha, modularizar la lógica en `liga.js`, `cuadrangular.js` y `final.js`) fueron guiadas por interacciones iterativas con la IA.  

---

## 🔮 Próximos pasos

- Implementar **partido por el tercer puesto**.  
- Agregar persistencia en **localStorage** o base de datos.  
- Mejorar la interfaz gráfica con estilos avanzados.  
- Extender a otros formatos de torneo (mundial, eliminatorias, etc.).  

---

## 📄 Licencia

Este proyecto es de libre uso para fines educativos y de práctica.  
