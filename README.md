# 💰 Simulador de Préstamo

Aplicación web para simular préstamos bajo el sistema de **amortización francesa (cuota fija)**, con tabla de amortización completa y gráfico dual de capital vs. intereses.

Proyecto desarrollado como actividad práctica para la asignatura de **Ingeniería de Software** — Universidad Santo Tomás.

---

## 🚀 Cómo usar

Abre el archivo `index.html` directamente en tu navegador. No necesita servidor ni instalación.

---

## ✨ Funcionalidades

- Cálculo de cuota mensual, total a pagar y total de intereses
- Tabla de amortización mes a mes
- Gráfico de barras apiladas (capital vs. intereses por cuota)
- Validación de formulario con mensajes en español
- Montos formateados en pesos chilenos (CLP)
- Diseño responsive (móvil y escritorio)

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|------------|-----|
| HTML5 | Estructura |
| CSS3 | Estilos y responsive |
| JavaScript ES6+ | Lógica de cálculo |
| Chart.js 4.x | Gráfico dual apilado |

Sin frameworks. Sin npm. Sin instalación.

---

## 🧮 Fórmula

Sistema francés (cuota constante):
i = tasa_anual / 12 / 100
cuota = M × [i × (1+i)^n] / [(1+i)^n − 1]

---

## 🧪 Caso de prueba

| Parámetro | Valor |
|-----------|-------|
| Monto | $5.000.000 CLP |
| Tasa anual | 12% |
| Plazo | 24 meses |
| **Cuota esperada** | **≈ $235.367 CLP** |

---

## 👤 Autor

**Fran** — Estudiante de Ingeniería en Informática  
Universidad Santo Tomás · Ingeniería de Software
