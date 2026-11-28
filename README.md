# NEONDROP

Trabajo final de React. Es un e-commerce de productos gamer (items, skins y merch),
con un panel de administracion para cargar y manejar los productos y ver las ordenes
de compra.

La idea era hacer una tienda completa: que se puedan ver los productos, filtrarlos por
categoria, agregarlos al carrito y terminar la compra. Y que desde el panel se pueda
administrar todo eso sin tocar la base de datos a mano.

## Tecnologias que use

- React 19
- Vite
- React Router v7 para las rutas
- Firebase (Firestore para los datos y Auth para el login del admin)
- react-toastify para los avisos
- react-helmet-async para los titulos de cada pagina
- react-icons para los iconos
- CSS a mano, sin frameworks de estilos

## Como levantarlo

```bash
npm install
npm run dev
```

Otros comandos:

- `npm run build` para generar la version de produccion
- `npm run preview` para ver el build ya generado
- `npm run lint` para pasar eslint

## Rutas

### Publicas

| Ruta | Que hace |
|---|---|
| `/` | Home con el hero y el listado de productos |
| `/category/:category` | El mismo listado pero filtrado por categoria |
| `/product/:id` | Detalle de un producto |
| `/cart` | Carrito y checkout |
| `*` | Pagina 404 |

### Admin

Todas estas estan protegidas, si no estas logueado te manda al login.

| Ruta | Que hace |
|---|---|
| `/admin/login` | Login del admin |
| `/admin/dashboard` | Resumen con las metricas y las ultimas ordenes |
| `/admin/products` | Listado de productos con editar y eliminar |
| `/admin/products/new` | Formulario para crear un producto |
| `/admin/products/edit/:id` | El mismo formulario pero en modo edicion |
| `/admin/products/success/:id` | Confirmacion despues de guardar |
| `/admin/orders` | Listado de ordenes, con opcion de cancelar |

## Estructura

```
src/
├── components/          componentes de la parte publica
│   └── adminComponents/ componentes del panel
├── context/             CartContext y AuthContext
├── firebase/            configuracion de firebase
├── hooks/               useCategories
├── layouts/             PublicLayout y AdminLayout
├── services/            todo lo que habla con firestore
├── styles/              estilos globales y variables de color
└── utils/               funciones chicas que se reusan
```

Separe los componentes en container y presentacional. El container se encarga de
traer los datos y manejar los estados, y el de UI solo recibe props y dibuja. Me
costo entenderlo al principio pero despues se nota mucho cuando tenes que cambiar algo.

## Firestore

Uso dos colecciones:

- `products`: los productos de la tienda (name, description, price, image, category)
- `orders`: las ordenes de compra, con los items, el total, el status y la fecha

## Cosas que resolvi y me parecen importantes

**Las categorias no estan hardcodeadas.** Al principio las tenia escritas a mano en un
archivo, y cuando cambiaban los productos de la base el menu quedaba mostrando filtros
que no existian y no traian nada. Ahora las saco de los productos que realmente hay en
Firestore con `getCategories()`, asi que el menu siempre coincide con los datos.

**El total del carrito lo calculo en centavos.** Sumando los precios con decimales
directo me daban totales raros tipo 1250.0000000002, porque JavaScript maneja mal los
decimales. Paso todo a centavos, sumo, y al final divido. Ahi anda bien.

**Las categorias se piden una sola vez.** El hook lo usan el menu, el footer y el
carrito, asi que al principio hacia tres consultas a Firestore por cada pagina. Le puse
un cache para que se pida una vez y se comparta.

**El contraste de los colores.** El diseño es oscuro con neon, y eso se ve lindo pero se
puede volver ilegible. Revise que los textos cumplan el contraste minimo, y que los
estados no se distingan solo por color (los avisos tienen un prefijo de texto tipo
`[ok]` o `[!]`).

## Cosas que quedaron pendientes

- El bundle pesa bastante porque Firebase viene completo. Se podria separar en chunks
  con imports dinamicos.
- El carrito no maneja cantidades, cada producto se agrega una sola vez.
- No hice tests.
- Los links de WhatsApp e Instagram del footer estan puestos como placeholder.

## Lo que aprendi

Lo que mas me costo fue entender que los componentes no tienen que hacer todo. Al
principio metia el fetch, el estado y el HTML todo en el mismo archivo y despues no
entendia nada. Separar en context, services y hooks hizo que cada cosa tenga un solo
laburo, y cuando algo se rompe ya se mas o menos donde mirar.

Lo otro fue dejar de hardcodear. Varias veces escribi datos a mano para que ande rapido
y despues me explotaron cuando cambiaron los datos de verdad.
