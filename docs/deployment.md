# Compilación y despliegue

## Preparación

```bash
bun install --frozen-lockfile
cp .env.example .env
bun run lint
bun run typecheck
bun run build
```

Las variables `NEXT_PUBLIC_*` se incorporan al JavaScript durante el build. El
entorno de compilación debe recibir las mismas variables públicas que se quieran
usar en producción.

## Salida standalone

`bun run build` ejecuta Next.js y copia automáticamente `public` y
`.next/static` dentro de `.next/standalone`. El resultado puede iniciarse con:

```bash
bun run start
```

Variables habituales de ejecución:

```env
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0
DATABASE_URL="file:./db/custom.db"
```

El proxy inverso debe terminar TLS y reenviar tráfico al puerto configurado. La
base de datos y cualquier recurso generado en ejecución deben almacenarse en un
volumen persistente.

## Verificación posterior

- La portada y una ruta de servicio/localidad responden correctamente.
- `/aviso-legal`, `/politica-privacidad` y `/politica-cookies` son accesibles.
- Los recursos de `/_next/static` y `/public` no devuelven 404.
- Umami solo aparece cuando están configuradas sus dos variables obligatorias.
- AdSense no aparece si su variable está vacía.
- Los logs no contienen variables de entorno ni datos personales.
