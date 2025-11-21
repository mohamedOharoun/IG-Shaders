# Tarea: Shader Generativo - "Plasma Psicodélico"

## Autor
Mohamed O. Haroun Zarkik

**Opción escogida:** Desarrollo de un *shader* de fragmentos con patrones generativos (Tiny Code < 512 bytes).

## 1. Motivación

Para esta práctica quería intentar recrear algo parecido a las luces psicodélicas o los visualizadores de música antiguos, ese efecto de "líquido" que nunca se repite igual. Al principio no tenía muy claro por dónde empezar matemáticamente, así que me apoyé en herramientas de IA para buscar ideas sobre cómo simular fluidos sin usar físicas complejas.

Ahí fue donde descubrí una técnica que llamaban "domain warping" (deformación de dominio). La idea básica que entendí es que, si mueves las coordenadas antes de pintar, el dibujo se "derrite". Me pareció un concepto muy potente porque con pocas líneas de código se consiguen formas súper complejas. He intentado aplicar eso aquí, iterando y simplificando el código para que entrara en el reto de los 512 bytes, aprendiendo por el camino cómo las funciones trigonométricas (`sin` y `cos`) pueden usarse para mezclar colores y formas a la vez.

## 2. Desarrollo y Explicación del Código

A continuación, explico paso a paso cómo he construido el shader para lograr este efecto de plasma en movimiento.

### Configuración del espacio
Lo primero es preparar el lienzo. En lugar de usar las coordenadas tal cual, las centro y corrijo la proporción (aspect ratio). Si no hago esto, en pantallas rectangulares el efecto se vería estirado.

```glsl
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
    // Normalizo coordenadas:
    // 1. Multiplico por 2 y resto resolución para centrar el (0,0).
    // 2. Divido por el mínimo de los lados para mantener la proporción cuadrada.
    vec2 st = (gl_FragCoord.xy * 2. - u_resolution) / min(u_resolution.x, u_resolution.y);
    
    vec3 color = vec3(0.0);
    vec2 p = st; // 'p' será la coordenada que vamos a deformar
```

### Parte principal: deformación iterativa

A continuación se muestra, quizás, la parte más importante. Uso un bucle for pequeño (3 iteraciones) para ir moviendo la coordenada p.

La lógica es: "Mueve la posición X basándote en el seno de la posición Y, y viceversa". Al sumar el tiempo (u_time), todo empieza a fluir. Cada vuelta del bucle hace que la distorsión sea más fina y compleja.

```glsl
// Iteramos 3 veces para crear capas de movimiento
    for(float i = 1.0; i < 4.0; i++){
        // Modificamos p.x usando p.y (se cruzan los ejes para crear remolinos)
        p.x += 0.3 / i * sin(i * 3.0 * p.y + u_time);
        
        // Modificamos p.y usando la nueva p.x
        p.y += 0.3 / i * cos(i * 3.0 * p.x + u_time);
```

### Generación de colores
Una vez tenemos las coordenadas deformadas (p), calculo el color. En lugar de pintar un color sólido, uso coordenadas polares (ángulo y distancia) derivadas de ese punto deformado. Esto crea gradientes que parecen seguir la forma del líquido.

```glsl
// Calculamos ángulo y distancia del punto deformado
        float ang = atan(p.y, p.x);
        float dist = length(p);
        
        // Sumamos color en cada vuelta. 
        // Cada canal (R, G, B) usa una fase distinta para que salgan colores variados.
        color += vec3(
            sin(ang * 3.0 + u_time),      // Rojo basado en el ángulo
            cos(dist * 10.0 - u_time),    // Verde basado en la distancia
            sin(ang - u_time)             // Azul con otra fase
        );
    }
```

## Resultado
![Shader generado](./results/psychadelic-shader.gif)

## Referencias
- README.md de la práctica.
- Gemini Pro 3