// Los 30 ejercicios de C# convertidos a funciones de JavaScript.
// Cada ejercicio define sus entradas (inputs) y una función run()
// que recibe los valores y devuelve el resultado a mostrar.
import csharp from '../csharp.json'

export const CATEGORIES = {
  condiciones: { label: 'Condiciones', icon: '🔀', color: '#ff5a2c' },
  bucles: { label: 'Bucles', icon: '🔁', color: '#7c5cff' },
  matematicas: { label: 'Matemáticas', icon: '📐', color: '#22c38e' },
  texto: { label: 'Texto', icon: '🔤', color: '#ffb020' },
  listas: { label: 'Listas y contadores', icon: '📊', color: '#2fa8ff' },
}

// Formatea números con hasta 2 decimales
export const fmt = (n, d = 2) =>
  typeof n === 'bigint'
    ? n.toLocaleString('es-DO')
    : Number(n).toLocaleString('es-DO', { maximumFractionDigits: d })

const money = (n) => '$' + fmt(n)
const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const error = (message) => ({ error: message })

const exercises = [
  {
    id: 1,
    icon: '💼',
    title: 'Salario del trabajador',
    short: 'Calcula el salario según las horas trabajadas y las horas extras.',
    statement:
      'A un trabajador le pagan según sus horas y una tarifa de pago por hora. Si la cantidad de horas trabajadas es mayor a 40, la tarifa se incrementa en un 50% para las horas extras. Calcular el salario del trabajador dadas las horas trabajadas y la tarifa.',
    category: 'condiciones',
    inputs: [
      { name: 'horas', label: 'Horas trabajadas', type: 'number', placeholder: 'Ej: 45' },
      { name: 'tarifa', label: 'Tarifa por hora', type: 'number', placeholder: 'Ej: 150' },
    ],
    run: ({ horas, tarifa }) => {
      if (horas < 0) return error('Las horas trabajadas no pueden ser negativas.')
      const normales = Math.min(horas, 40)
      const extras = Math.max(horas - 40, 0)
      const tarifaExtra = tarifa * 1.5
      const salario = normales * tarifa + extras * tarifaExtra
      return {
        main: { label: 'Salario total', value: money(salario) },
        items: [
          { label: 'Horas normales', value: normales },
          { label: 'Horas extras', value: extras },
          { label: 'Tarifa extra (+50%)', value: money(tarifaExtra) },
          { label: 'Pago por horas extras', value: money(extras * tarifaExtra) },
        ],
      }
    },
  },
  {
    id: 2,
    icon: '🧾',
    title: 'Descuento del sueldo',
    short: 'Calcula el descuento y el sueldo neto según los tramos salariales.',
    statement:
      'A un trabajador le descuentan el 10% si su sueldo es menor o igual a 1000. Por encima de 1000 y hasta 2000, el 5% del adicional, y por encima de 2000, el 3% del adicional. Calcular el descuento y el sueldo neto.',
    category: 'condiciones',
    inputs: [{ name: 'sueldo', label: 'Sueldo', type: 'number', placeholder: 'Ej: 2500' }],
    run: ({ sueldo }) => {
      if (sueldo < 0) return error('El sueldo no puede ser negativo.')
      let descuento
      if (sueldo <= 1000) descuento = sueldo * 0.1
      else if (sueldo <= 2000) descuento = (sueldo - 1000) * 0.05 + 100
      else descuento = (sueldo - 2000) * 0.03 + 50 + 100
      return {
        main: { label: 'Sueldo neto', value: money(sueldo - descuento) },
        items: [
          { label: 'Sueldo bruto', value: money(sueldo) },
          { label: 'Descuento', value: money(descuento) },
          { label: '% real descontado', value: fmt(sueldo ? (descuento / sueldo) * 100 : 0) + '%' },
        ],
      }
    },
  },
  {
    id: 3,
    icon: '🏷️',
    title: 'Descuento de un monto',
    short: 'Calcula el descuento de un monto según su valor.',
    statement:
      'Dado un monto, calcular el descuento considerando que por encima de 100 el descuento es el 10% y por debajo de 100 el descuento es el 2%.',
    category: 'condiciones',
    note: 'En el código original se usaba 0.2 (20%) para montos ≤ 100; aquí se usa 2% como dice el enunciado.',
    inputs: [{ name: 'monto', label: 'Monto', type: 'number', placeholder: 'Ej: 250' }],
    run: ({ monto }) => {
      if (monto <= 0) return error('El monto debe ser mayor que cero.')
      const pct = monto > 100 ? 10 : 2
      const descuento = (monto * pct) / 100
      return {
        main: { label: 'Descuento', value: money(descuento) },
        items: [
          { label: 'Porcentaje aplicado', value: pct + '%' },
          { label: 'Total a pagar', value: money(monto - descuento) },
        ],
      }
    },
  },
  {
    id: 4,
    icon: '⏳',
    title: 'Conversión de segundos',
    short: 'Calcula cuánto falta para completar un minuto.',
    statement:
      'Dado un tiempo en segundos, calcular los segundos restantes que le correspondan para convertirse exactamente en minutos.',
    category: 'matematicas',
    inputs: [{ name: 'seg', label: 'Tiempo en segundos', type: 'number', placeholder: 'Ej: 135' }],
    run: ({ seg }) => {
      if (seg <= 0 || !Number.isInteger(seg)) return error('Ingresa un número entero positivo.')
      const minutos = Math.floor(seg / 60)
      const sobran = seg % 60
      const faltan = sobran === 0 ? 0 : 60 - sobran
      return {
        main: { label: 'Faltan para el siguiente minuto', value: faltan + ' s' },
        items: [
          { label: 'Minutos completos', value: minutos },
          { label: 'Segundos sobrantes', value: sobran },
        ],
        progress: { value: sobran, max: 60, label: `${sobran}/60 segundos del minuto actual` },
      }
    },
  },
  {
    id: 5,
    icon: '📅',
    title: 'Minutos a días y horas',
    short: 'Convierte un tiempo en minutos a días, horas y minutos.',
    statement: 'Dado un tiempo en minutos, calcular los días, horas y minutos que le corresponden.',
    category: 'matematicas',
    inputs: [{ name: 'tiempo', label: 'Tiempo en minutos', type: 'number', placeholder: 'Ej: 3000' }],
    run: ({ tiempo }) => {
      if (tiempo < 0 || !Number.isInteger(tiempo)) return error('Ingresa un entero que no sea negativo.')
      const dias = Math.floor(tiempo / 1440)
      const horas = Math.floor((tiempo % 1440) / 60)
      const minutos = tiempo % 60
      return {
        main: { label: 'Equivale a', value: `${dias}d ${horas}h ${minutos}m` },
        items: [
          { label: 'Días', value: dias },
          { label: 'Horas', value: horas },
          { label: 'Minutos', value: minutos },
        ],
      }
    },
  },
  {
    id: 6,
    icon: '➕',
    title: 'Suma de números naturales',
    short: 'Suma los primeros N números naturales con un bucle.',
    statement: 'Calcular mediante un algoritmo repetitivo la suma de los N primeros números naturales.',
    category: 'bucles',
    inputs: [{ name: 'n', label: 'Número N', type: 'number', placeholder: 'Ej: 10' }],
    run: ({ n }) => {
      if (n < 1 || !Number.isInteger(n)) return error('N debe ser un entero mayor o igual a 1.')
      if (n > 1_000_000) return error('Usa un N de hasta 1 000 000.')
      let suma = 0
      for (let x = 1; x <= n; x++) suma += x
      return {
        main: { label: 'Suma de la serie', value: fmt(suma) },
        chips: Array.from({ length: Math.min(n, 60) }, (_, i) => i + 1),
        chipsNote: n > 60 ? `… y ${fmt(n - 60)} números más` : null,
        items: [{ label: 'Fórmula de Gauss n(n+1)/2', value: fmt((n * (n + 1)) / 2) }],
      }
    },
  },
  {
    id: 7,
    icon: '👷',
    title: 'Suma de salarios',
    short: 'Suma los salarios de todos los trabajadores.',
    statement: 'Modificar el ejercicio 1 para obtener la suma de los salarios de todos los trabajadores.',
    category: 'listas',
    note: 'Aquí se aplica también la regla de horas extras del ejercicio 1.',
    inputs: [
      {
        name: 'trabajadores',
        label: 'Trabajadores',
        type: 'rows',
        columns: [
          { name: 'horas', label: 'Horas' },
          { name: 'tarifa', label: 'Tarifa' },
        ],
        random: () => ({ horas: rand(20, 55), tarifa: rand(80, 300) }),
        defaultRows: 3,
      },
    ],
    run: ({ trabajadores }) => {
      if (!trabajadores.length) return error('Agrega al menos un trabajador.')
      let suma = 0
      const rows = trabajadores.map((t, i) => {
        const extra = Math.max(t.horas - 40, 0)
        const salario = Math.min(t.horas, 40) * t.tarifa + extra * t.tarifa * 1.5
        suma += salario
        return [`Trabajador ${i + 1}`, t.horas, money(t.tarifa), money(salario)]
      })
      return {
        main: { label: 'Suma de los salarios', value: money(suma) },
        table: { headers: ['#', 'Horas', 'Tarifa', 'Salario'], rows },
      }
    },
  },
  {
    id: 8,
    icon: '💵',
    title: 'Salario simple',
    short: 'Calcula el salario con horas trabajadas y tarifa.',
    statement: 'Dadas las horas trabajadas de una persona y la tarifa de pago, calcular su salario e imprimirlo.',
    category: 'matematicas',
    inputs: [
      { name: 'horas', label: 'Horas trabajadas', type: 'number', placeholder: 'Ej: 40' },
      { name: 'tarifa', label: 'Tarifa por hora', type: 'number', placeholder: 'Ej: 120' },
    ],
    run: ({ horas, tarifa }) => {
      if (horas < 0 || tarifa < 0) return error('Los valores no pueden ser negativos.')
      return { main: { label: 'Salario del trabajador', value: money(horas * tarifa) } }
    },
  },
  {
    id: 9,
    icon: '🎓',
    title: 'Notas del estudiante',
    short: 'Cuenta aprobados, desaprobados y calcula los promedios.',
    statement:
      'Dadas N notas de un estudiante (escala 0–20) calcular: a) cuántas notas tiene desaprobadas, b) cuántas aprobadas, c) el promedio de notas, d) el promedio de notas aprobadas y desaprobadas.',
    category: 'listas',
    inputs: [
      {
        name: 'notas',
        label: 'Notas (0 – 20)',
        type: 'list',
        random: () => rand(0, 20),
        defaultCount: 6,
      },
    ],
    run: ({ notas }) => {
      if (!notas.length) return error('Agrega al menos una nota.')
      if (notas.some((n) => n < 0 || n > 20)) return error('Todas las notas deben estar entre 0 y 20.')
      const aprob = notas.filter((n) => n > 10.5)
      const desap = notas.filter((n) => n <= 10.5)
      const avg = (a) => (a.length ? fmt(a.reduce((s, x) => s + x, 0) / a.length, 1) : '—')
      return {
        main: { label: 'Promedio general', value: avg(notas) },
        items: [
          { label: 'Aprobadas', value: aprob.length },
          { label: 'Desaprobadas', value: desap.length },
          { label: 'Promedio aprobadas', value: avg(aprob) },
          { label: 'Promedio desaprobadas', value: avg(desap) },
        ],
        bars: [
          { label: 'Aprobadas', value: aprob.length, color: '#22c38e' },
          { label: 'Desaprobadas', value: desap.length, color: '#ff4d6d' },
        ],
      }
    },
  },
  {
    id: 10,
    icon: '🔢',
    title: 'Suma de dígitos',
    short: 'Suma todos los dígitos de un número.',
    statement: 'Dado un número, determinar la suma de sus dígitos.',
    category: 'bucles',
    inputs: [{ name: 'numero', label: 'Número entero', type: 'number', placeholder: 'Ej: 98765' }],
    run: ({ numero }) => {
      if (!Number.isInteger(numero)) return error('Ingresa un número entero.')
      let n = Math.abs(numero)
      const digitos = []
      do {
        digitos.unshift(n % 10)
        n = Math.floor(n / 10)
      } while (n !== 0)
      const suma = digitos.reduce((s, d) => s + d, 0)
      return {
        main: { label: 'Suma de los dígitos', value: suma },
        items: [{ label: 'Operación', value: digitos.join(' + ') + ' = ' + suma }],
      }
    },
  },
  {
    id: 11,
    icon: '🧮',
    title: 'Factura con IVA',
    short: 'Emite una factura con IVA del 15% y descuento.',
    statement:
      'Emitir la factura de la compra de un artículo del que se adquieren una o varias unidades. El IVA es del 15% y si el precio bruto (precio de venta + IVA) es mayor de 50.00 se realiza un descuento del 5%.',
    category: 'condiciones',
    inputs: [
      { name: 'precio', label: 'Precio unitario', type: 'number', placeholder: 'Ej: 12.5' },
      { name: 'cantidad', label: 'Número de artículos', type: 'number', placeholder: 'Ej: 4' },
    ],
    run: ({ precio, cantidad }) => {
      if (precio < 0 || cantidad < 1) return error('Ingresa un precio válido y al menos 1 artículo.')
      const venta = precio * cantidad
      const iva = round(venta * 0.15)
      const bruto = venta + iva
      const desc = bruto > 50 ? round(bruto * 0.05) : 0
      return {
        main: { label: 'Total a pagar', value: money(bruto - desc) },
        table: {
          headers: ['Concepto', 'Valor'],
          rows: [
            ['Precio de venta', money(venta)],
            ['IVA (15%)', money(iva)],
            ['Precio bruto', money(bruto)],
            ['Descuento (5%)', desc ? '-' + money(desc) : 'No aplica'],
          ],
        },
      }
    },
  },
  {
    id: 12,
    icon: '⚖️',
    title: 'Pares, impares, positivos y negativos',
    short: 'Clasifica una lista de números (originalmente 50).',
    statement:
      'Realizar un algoritmo que permita pedir 50 números y determine e imprima cuántos son pares, impares, positivos y negativos.',
    category: 'listas',
    inputs: [
      { name: 'numeros', label: 'Números', type: 'list', random: () => rand(-50, 50), defaultCount: 50 },
    ],
    run: ({ numeros }) => {
      if (!numeros.length) return error('Agrega números a la lista.')
      const c = { pares: 0, impares: 0, positivos: 0, negativos: 0, ceros: 0 }
      numeros.forEach((n) => {
        if (n % 2 === 0) c.pares++
        else c.impares++
        if (n > 0) c.positivos++
        else if (n < 0) c.negativos++
        else c.ceros++
      })
      return {
        main: { label: 'Números analizados', value: numeros.length },
        bars: [
          { label: 'Pares', value: c.pares, color: '#2fa8ff' },
          { label: 'Impares', value: c.impares, color: '#7c5cff' },
          { label: 'Positivos', value: c.positivos, color: '#22c38e' },
          { label: 'Negativos', value: c.negativos, color: '#ff4d6d' },
          { label: 'Ceros', value: c.ceros, color: '#8a8f98' },
        ],
      }
    },
  },
  {
    id: 13,
    icon: '❗',
    title: 'Factorial',
    short: 'Calcula el factorial de un número (con BigInt).',
    statement: 'Desarrollar un algoritmo para calcular e imprimir el factorial de un número.',
    category: 'bucles',
    note: 'Se usa BigInt para que el resultado no se desborde con números grandes.',
    inputs: [{ name: 'n', label: 'Número', type: 'number', placeholder: 'Ej: 10' }],
    run: ({ n }) => {
      if (n < 0 || !Number.isInteger(n)) return error('Ingresa un entero no negativo.')
      if (n > 500) return error('Prueba con un número hasta 500.')
      let f = 1n
      for (let i = 1n; i <= BigInt(n); i++) f *= i
      const pasos = n <= 12 ? Array.from({ length: n }, (_, i) => i + 1).join(' × ') || '1' : null
      return {
        main: { label: `${n}!`, value: fmt(f) },
        items: [
          ...(pasos ? [{ label: 'Desarrollo', value: pasos }] : []),
          { label: 'Cantidad de dígitos', value: f.toString().length },
        ],
      }
    },
  },
  {
    id: 14,
    icon: '📈',
    title: 'Media de números',
    short: 'Calcula la media de una lista (originalmente 100 números).',
    statement: 'Calcular la media de 100 números e imprimir su resultado.',
    category: 'listas',
    inputs: [
      { name: 'numeros', label: 'Números', type: 'list', random: () => rand(1, 100), defaultCount: 100 },
    ],
    run: ({ numeros }) => {
      if (!numeros.length) return error('Agrega números a la lista.')
      const suma = numeros.reduce((s, x) => s + x, 0)
      return {
        main: { label: 'Media', value: fmt(suma / numeros.length) },
        items: [
          { label: 'Cantidad', value: numeros.length },
          { label: 'Suma', value: fmt(suma) },
          { label: 'Mínimo', value: fmt(Math.min(...numeros)) },
          { label: 'Máximo', value: fmt(Math.max(...numeros)) },
        ],
      }
    },
  },
  {
    id: 15,
    icon: '✖️',
    title: 'Suma y producto de pares',
    short: 'Suma y producto de los pares entre dos límites.',
    statement:
      'Calcular y visualizar la suma y el producto de los números pares comprendidos entre 20 y 400, ambos inclusive.',
    category: 'bucles',
    note: 'El código original usaba el rango 20–30 porque el producto no cabía en un int. Con BigInt se puede calcular 20–400 completo.',
    inputs: [
      { name: 'desde', label: 'Desde', type: 'number', default: 20 },
      { name: 'hasta', label: 'Hasta', type: 'number', default: 400 },
    ],
    run: ({ desde, hasta }) => {
      if (desde > hasta) return error('"Desde" debe ser menor o igual que "Hasta".')
      if (hasta - desde > 5000) return error('Usa un rango de máximo 5000 números.')
      let suma = 0
      let prod = 1n
      let cant = 0
      for (let x = Math.ceil(desde); x <= hasta; x++) {
        if (x % 2 === 0) {
          suma += x
          prod *= BigInt(x)
          cant++
        }
      }
      const p = prod.toString()
      return {
        main: { label: 'Suma', value: fmt(suma) },
        items: [
          { label: 'Cantidad de pares', value: cant },
          { label: 'Producto', value: p.length > 40 ? `${p.slice(0, 12)}… (${p.length} dígitos)` : fmt(prod) },
        ],
      }
    },
  },
  {
    id: 18,
    icon: '🅰️',
    title: 'Primera vocal',
    short: 'Encuentra la primera vocal escrita en el teclado.',
    statement:
      'Hacer un programa para escribir la primera vocal leída del teclado. Se supone que se leen, uno a uno, caracteres desde el teclado.',
    category: 'texto',
    inputs: [{ name: 'texto', label: 'Escribe caracteres', type: 'text', placeholder: 'Ej: xyzbrtoa' }],
    run: ({ texto }) => {
      const chars = [...texto]
      const idx = chars.findIndex((c) => 'aeiouáéíóú'.includes(c.toLowerCase()))
      if (idx === -1) return error('No escribiste ninguna vocal todavía.')
      return {
        main: { label: 'La primera vocal fue', value: `"${chars[idx]}"` },
        letters: chars.map((c, i) => ({ c, state: i < idx ? 'skip' : i === idx ? 'hit' : 'rest' })),
        items: [{ label: 'Posición', value: idx + 1 }],
      }
    },
  },
  {
    id: 19,
    icon: '🍰',
    title: 'Parte fraccionaria',
    short: 'Determina si un número tiene parte fraccionaria.',
    statement: 'Hacer un programa que determine si un número tiene o no parte fraccionaria.',
    category: 'condiciones',
    inputs: [{ name: 'numero', label: 'Número', type: 'number', placeholder: 'Ej: 3.75' }],
    run: ({ numero }) => {
      const entera = Math.trunc(numero)
      const tiene = numero !== entera
      return {
        main: { label: 'Resultado', value: tiene ? 'Tiene parte fraccionaria' : 'No tiene parte fraccionaria' },
        items: [
          { label: 'Parte entera', value: entera },
          { label: 'Parte fraccionaria', value: fmt(Math.abs(numero - entera), 6) },
        ],
      }
    },
  },
  {
    id: 20,
    icon: '📉',
    title: 'Ecuación cuadrática',
    short: 'Resuelve ax² + bx + c = 0, incluso con raíces imaginarias.',
    statement:
      'Elaborar un programa que calcule las soluciones de la ecuación cuadrática ax² + bx + c = 0, incluyendo las soluciones imaginarias.',
    category: 'matematicas',
    inputs: [
      { name: 'a', label: 'Coeficiente a', type: 'number', default: 1 },
      { name: 'b', label: 'Coeficiente b', type: 'number', default: -3 },
      { name: 'c', label: 'Coeficiente c', type: 'number', default: 2 },
    ],
    run: ({ a, b, c }) => {
      if (a === 0) return error('No es una ecuación cuadrática: "a" debe ser diferente de 0.')
      const disc = b * b - 4 * a * c
      let items
      if (disc > 0) {
        items = [
          { label: 'x₁', value: fmt((-b + Math.sqrt(disc)) / (2 * a), 4) },
          { label: 'x₂', value: fmt((-b - Math.sqrt(disc)) / (2 * a), 4) },
        ]
      } else if (disc === 0) {
        items = [{ label: 'x (raíz doble)', value: fmt(-b / (2 * a), 4) }]
      } else {
        const re = fmt(-b / (2 * a), 4)
        const im = fmt(Math.sqrt(-disc) / (2 * Math.abs(a)), 4)
        items = [
          { label: 'x₁', value: `${re} + ${im}i` },
          { label: 'x₂', value: `${re} − ${im}i` },
        ]
      }
      return {
        main: {
          label: 'Discriminante (b² − 4ac)',
          value: fmt(disc, 4) + (disc > 0 ? ' → 2 raíces reales' : disc === 0 ? ' → 1 raíz real' : ' → raíces imaginarias'),
        },
        items,
        parabola: { a, b, c },
      }
    },
  },
  {
    id: 21,
    icon: '🔟',
    title: '10 operaciones',
    short: 'Suma, resta, multiplica y divide 10 pares de números.',
    statement:
      'Ingresar 2 números y calcular la suma, resta, multiplicación y división. El proceso debe terminar cuando se hayan realizado 10 procesos (uso de contadores).',
    category: 'bucles',
    inputs: [
      {
        name: 'pares',
        label: 'Pares de números (máx. 10 procesos)',
        type: 'rows',
        max: 10,
        columns: [
          { name: 'a', label: 'Número 1' },
          { name: 'b', label: 'Número 2' },
        ],
        random: () => ({ a: rand(1, 99), b: rand(1, 20) }),
        defaultRows: 10,
      },
    ],
    run: ({ pares }) => {
      if (!pares.length) return error('Agrega al menos un proceso.')
      const rows = pares.slice(0, 10).map((p, i) => [
        `Nº ${i + 1}`,
        `${fmt(p.a)} y ${fmt(p.b)}`,
        fmt(p.a + p.b),
        fmt(p.a - p.b),
        fmt(p.a * p.b),
        p.b === 0 ? '∞' : fmt(p.a / p.b),
      ])
      return {
        main: { label: 'Procesos realizados', value: `${rows.length} de 10` },
        table: { headers: ['Proceso', 'Números', 'Suma', 'Resta', 'Mult.', 'División'], rows },
      }
    },
  },
  {
    id: 22,
    icon: '🧊',
    title: 'Cubo y raíz cuadrada',
    short: 'Proceso repetitivo que termina al ingresar 0.',
    statement:
      'Imprimir el cubo y la raíz cuadrada de un número ingresado. El proceso es repetitivo y termina cuando se ingresa el valor 0.',
    category: 'bucles',
    inputs: [
      {
        name: 'numeros',
        label: 'Números (el 0 termina el proceso)',
        type: 'list',
        random: () => rand(0, 30),
        defaultCount: 6,
      },
    ],
    run: ({ numeros }) => {
      const fin = numeros.indexOf(0)
      const usados = fin === -1 ? numeros : numeros.slice(0, fin)
      if (!usados.length) return error('El primer número es 0: el proceso terminó sin cálculos.')
      return {
        main: { label: 'Procesos realizados', value: usados.length },
        table: {
          headers: ['Número', 'Cubo', 'Raíz cuadrada'],
          rows: usados.map((n) => [fmt(n), fmt(n ** 3), n < 0 ? 'No real' : fmt(Math.sqrt(n))]),
        },
        items: fin !== -1 ? [{ label: 'Fin del proceso', value: `Se ingresó 0 en la posición ${fin + 1}` }] : [],
      }
    },
  },
  {
    id: 23,
    icon: '🛑',
    title: 'Operaciones hasta el cero',
    short: 'Calcula operaciones hasta que el primer número sea 0.',
    statement:
      'Ingresados dos números, calcular la suma, diferencia, producto y división. El proceso debe finalizar al ingresar el primer número igual a cero.',
    category: 'bucles',
    inputs: [
      {
        name: 'pares',
        label: 'Pares de números',
        type: 'rows',
        columns: [
          { name: 'a', label: 'Número 1' },
          { name: 'b', label: 'Número 2' },
        ],
        random: () => ({ a: rand(0, 50), b: rand(1, 12) }),
        defaultRows: 4,
      },
    ],
    run: ({ pares }) => {
      const fin = pares.findIndex((p) => p.a === 0)
      const usados = fin === -1 ? pares : pares.slice(0, fin)
      if (!usados.length) return error('El primer número es 0: FINAL DEL PROCESO sin cálculos.')
      return {
        main: { label: 'Procesos realizados', value: usados.length },
        table: {
          headers: ['Números', 'Suma', 'Diferencia', 'Producto', 'División'],
          rows: usados.map((p) => [
            `${fmt(p.a)} y ${fmt(p.b)}`,
            fmt(p.a + p.b),
            fmt(p.a - p.b),
            fmt(p.a * p.b),
            p.b === 0 ? '∞' : fmt(p.a / p.b),
          ]),
        },
        items: fin !== -1 ? [{ label: 'Fin del proceso', value: `Número 1 igual a 0 en la fila ${fin + 1}` }] : [],
      }
    },
  },
  {
    id: 24,
    icon: '🔺',
    title: 'Área de un triángulo',
    short: 'Área de un triángulo cualquiera con la fórmula de Herón.',
    statement:
      'Calcular el área de un triángulo cualquiera donde los valores de los lados son ingresados por el teclado.',
    category: 'matematicas',
    note: 'El código original multiplicaba "sm" varias veces dentro de la raíz; aquí se usa la fórmula de Herón correcta: √(s(s−a)(s−b)(s−c)).',
    inputs: [
      { name: 'a', label: 'Lado A', type: 'number', default: 3 },
      { name: 'b', label: 'Lado B', type: 'number', default: 4 },
      { name: 'c', label: 'Lado C', type: 'number', default: 5 },
    ],
    run: ({ a, b, c }) => {
      if (a <= 0 || b <= 0 || c <= 0) return error('Los lados deben ser positivos.')
      if (a + b <= c || a + c <= b || b + c <= a) return error('Esos lados no forman un triángulo.')
      const s = (a + b + c) / 2
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c))
      return {
        main: { label: 'Área del triángulo', value: fmt(area) + ' u²' },
        items: [
          { label: 'Semiperímetro', value: fmt(s) },
          { label: 'Perímetro', value: fmt(a + b + c) },
        ],
      }
    },
  },
  {
    id: 25,
    icon: '📏',
    title: 'Hipotenusa',
    short: 'Teorema de Pitágoras con los dos catetos.',
    statement:
      'Calcular el valor de la hipotenusa de un triángulo rectángulo, ingresando sus catetos (Teorema de Pitágoras).',
    category: 'matematicas',
    inputs: [
      { name: 'a', label: 'Cateto A', type: 'number', default: 3 },
      { name: 'b', label: 'Cateto B', type: 'number', default: 4 },
    ],
    run: ({ a, b }) => {
      if (a <= 0 || b <= 0) return error('Los catetos deben ser positivos.')
      const h = Math.hypot(a, b)
      return {
        main: { label: 'Hipotenusa', value: fmt(h) },
        items: [{ label: 'Operación', value: `√(${fmt(a)}² + ${fmt(b)}²) = √${fmt(a * a + b * b)}` }],
        triangle: { a, b },
      }
    },
  },
  {
    id: 26,
    icon: '⚪',
    title: 'Círculo y esfera',
    short: 'Longitud, área del círculo y volumen de la esfera.',
    statement:
      'Calcular la longitud de la circunferencia, el área del círculo y el volumen de la esfera para un radio ingresado.',
    category: 'matematicas',
    note: 'En C#, (4 / 3) da 1 por ser división entera; aquí se usa 4/3 real y Math.PI.',
    inputs: [{ name: 'r', label: 'Radio', type: 'number', placeholder: 'Ej: 5' }],
    run: ({ r }) => {
      if (r <= 0) return error('El radio debe ser positivo.')
      return {
        main: { label: 'Área del círculo', value: fmt(Math.PI * r * r) + ' u²' },
        items: [
          { label: 'Longitud de la circunferencia', value: fmt(2 * Math.PI * r) + ' u' },
          { label: 'Volumen de la esfera', value: fmt((4 / 3) * Math.PI * r ** 3) + ' u³' },
        ],
      }
    },
  },
  {
    id: 27,
    icon: '🍽️',
    title: 'Pagos del restaurante',
    short: 'Suma consumos con 15% de descuento si pasan de $130.',
    statement:
      'Calcular todos los pagos de un restaurante que lee 130 consumos; si el consumo ingresado excede los $130 el descuento será del 15%.',
    category: 'listas',
    inputs: [
      { name: 'consumos', label: 'Consumos', type: 'list', random: () => rand(20, 250), defaultCount: 130 },
    ],
    run: ({ consumos }) => {
      if (!consumos.length) return error('Agrega al menos un consumo.')
      let total = 0
      let descuentos = 0
      let conDesc = 0
      consumos.forEach((c) => {
        const d = c > 130 ? c * 0.15 : 0
        if (d) conDesc++
        descuentos += d
        total += c - d
      })
      return {
        main: { label: 'Total de los consumos', value: money(total) },
        items: [
          { label: 'Consumos leídos', value: consumos.length },
          { label: 'Con descuento (> $130)', value: conDesc },
          { label: 'Total descontado', value: money(descuentos) },
        ],
        bars: [
          { label: 'Con descuento', value: conDesc, color: '#22c38e' },
          { label: 'Sin descuento', value: consumos.length - conDesc, color: '#8a8f98' },
        ],
      }
    },
  },
  {
    id: 28,
    icon: '🎱',
    title: 'Serie desde el 8',
    short: 'Suma S = 8 + 9 + 10 + … + N.',
    statement: 'Calcular la suma de los números enteros desde el 8 hasta N: S = 8 + 9 + 10 + 11 + … + N.',
    category: 'bucles',
    inputs: [{ name: 'n', label: 'Número N', type: 'number', placeholder: 'Ej: 20' }],
    run: ({ n }) => {
      if (!Number.isInteger(n)) return error('N debe ser entero.')
      if (n < 8) return error('Error: el número ingresado es menor a 8.')
      if (n > 1_000_000) return error('Usa un N de hasta 1 000 000.')
      let suma = 0
      for (let x = 8; x <= n; x++) suma += x
      const serie = n - 8 < 12 ? Array.from({ length: n - 7 }, (_, i) => i + 8).join(' + ') : `8 + 9 + 10 + … + ${n}`
      return {
        main: { label: 'Suma de la serie', value: fmt(suma) },
        items: [
          { label: 'Serie', value: serie },
          { label: 'Términos', value: n - 7 },
        ],
      }
    },
  },
  {
    id: 29,
    icon: '🏦',
    title: 'Caja de la compañía',
    short: 'Registra egresos hasta ingresar -1 y muestra el saldo.',
    statement:
      'La compañía Barner empieza cada día con una caja de dinero y diariamente registra egresos. Calcular los egresos y mostrar cuánto queda en caja. El programa termina cuando se ingresa un egreso de -1.',
    category: 'listas',
    note: 'El enunciado dice $3.71 pero el código usa 371; puedes cambiar la caja inicial.',
    inputs: [
      { name: 'caja', label: 'Caja inicial', type: 'number', default: 371 },
      {
        name: 'egresos',
        label: 'Egresos (-1 termina)',
        type: 'list',
        random: () => rand(5, 60),
        defaultCount: 5,
      },
    ],
    run: ({ caja, egresos }) => {
      const fin = egresos.indexOf(-1)
      const usados = fin === -1 ? egresos : egresos.slice(0, fin)
      if (usados.some((e) => e < 0)) return error('Los egresos no pueden ser negativos (salvo -1 para terminar).')
      const total = usados.reduce((s, e) => s + e, 0)
      const resto = caja - total
      return {
        main: { label: 'Queda en caja', value: money(resto) },
        items: [
          { label: 'Egresos registrados', value: usados.length },
          { label: 'Total de egresos', value: money(total) },
          ...(resto < 0 ? [{ label: '⚠️ Atención', value: 'La caja quedó en negativo' }] : []),
        ],
        progress: { value: Math.max(Math.min(total, caja), 0), max: caja || 1, label: 'Porcentaje de la caja gastado' },
      }
    },
  },
  {
    id: 30,
    icon: '📝',
    title: 'Promedio de dos notas',
    short: 'Promedia dos notas y dice si aprobó o desaprobó.',
    statement:
      'Diseñar un formulario que permita ingresar dos notas y determine su promedio; debe mostrar un comentario si está aprobado o desaprobado (escala vigesimal 0–20).',
    category: 'condiciones',
    inputs: [
      { name: 'n1', label: 'Primera nota', type: 'number', placeholder: '0 – 20' },
      { name: 'n2', label: 'Segunda nota', type: 'number', placeholder: '0 – 20' },
    ],
    run: ({ n1, n2 }) => {
      if ([n1, n2].some((n) => n < 0 || n > 20))
        return error('Las notas ingresadas no se encuentran en la escala vigesimal (0–20).')
      const p = (n1 + n2) / 2
      const ok = p >= 10.5
      return {
        main: { label: 'Promedio', value: fmt(p) },
        badge: ok ? { text: '✅ Aprobado', tone: 'ok' } : { text: '❌ Desaprobado', tone: 'bad' },
        progress: { value: p, max: 20, label: 'Escala 0 – 20 (aprueba con 10.5)' },
      }
    },
  },
  {
    id: 31,
    icon: '🏅',
    title: 'Clasificación por deporte',
    short: 'Cuenta personas por deporte: ajedrez, fútbol, vóley y básquet.',
    statement:
      'Clasificar 400 personas según el deporte que practican. Los deportes son: ajedrez, fútbol, vóley y básquet.',
    category: 'texto',
    inputs: [
      {
        name: 'deportes',
        label: 'Deportes (ajedrez, futbol, voley, basquet)',
        type: 'list',
        itemType: 'text',
        random: () => ['ajedrez', 'futbol', 'voley', 'basquet'][rand(0, 3)],
        defaultCount: 40,
      },
    ],
    run: ({ deportes }) => {
      if (!deportes.length) return error('Agrega al menos una persona.')
      const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()
      const c = { ajedrez: 0, futbol: 0, voley: 0, basquet: 0 }
      let invalidos = 0
      deportes.forEach((d) => {
        const k = norm(String(d))
        if (k in c) c[k]++
        else invalidos++
      })
      return {
        main: { label: 'Personas clasificadas', value: deportes.length - invalidos },
        bars: [
          { label: '♟️ Ajedrez', value: c.ajedrez, color: '#ffb020' },
          { label: '⚽ Fútbol', value: c.futbol, color: '#22c38e' },
          { label: '🏐 Vóley', value: c.voley, color: '#2fa8ff' },
          { label: '🏀 Básquet', value: c.basquet, color: '#ff5a2c' },
        ],
        items: invalidos ? [{ label: 'Deportes no válidos', value: invalidos }] : [],
      }
    },
  },
  {
    id: 32,
    icon: '🎉',
    title: 'Claves de la fiesta',
    short: 'Ingresa las 5 claves correctas para entrar a la fiesta.',
    statement:
      'Una computadora controla el ingreso a una fiesta mediante 5 claves. Si se ingresa al menos una clave incorrecta imprime "TE EQUIVOCASTE DE FIESTA". Si las 5 son correctas imprime "BIENVENIDO A LA FIESTA". Pista: TIENES · QUE SER · INVITADO · PARA · INGRESAR.',
    category: 'texto',
    inputs: ['Primera', 'Segunda', 'Tercera', 'Cuarta', 'Quinta'].map((l, i) => ({
      name: 'c' + (i + 1),
      label: `${l} clave`,
      type: 'text',
      placeholder: '••••••',
    })),
    run: (v) => {
      const claves = ['tienes', 'que ser', 'invitado', 'para', 'ingresar']
      for (let i = 0; i < 5; i++) {
        if ((v['c' + (i + 1)] || '').trim().toLowerCase() !== claves[i]) {
          return {
            main: { label: `Falló la clave Nº ${i + 1}`, value: 'TE EQUIVOCASTE DE FIESTA 🚫' },
            badge: { text: 'Acceso denegado', tone: 'bad' },
          }
        }
      }
      return {
        main: { label: 'Las 5 claves son correctas', value: 'BIENVENIDO A LA FIESTA 🥳' },
        badge: { text: 'Acceso permitido', tone: 'ok' },
        confetti: true,
      }
    },
  },
]

// Número visible (01, 02 ...) y el código C# original del documento
export default exercises.map((e, i) => ({
  ...e,
  order: i + 1,
  code: csharp[e.id] || '',
}))
