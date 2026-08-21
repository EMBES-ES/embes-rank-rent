# Analítica, privacidad y publicidad

## Umami

EMBES utiliza Umami para medir uso y rendimiento de forma agregada. La
integración se carga una sola vez desde el layout raíz y Umami detecta las
navegaciones del App Router automáticamente.

La configuración requiere estas variables públicas durante el build:

```env
NEXT_PUBLIC_UMAMI_SCRIPT_URL="https://analytics.wupp.dev/script.js"
NEXT_PUBLIC_UMAMI_WEBSITE_ID="e1815c1e-cfcc-448f-9641-35f7bed0e893"
NEXT_PUBLIC_UMAMI_DOMAINS="embes.es,www.embes.es"
```

Si falta la URL o el identificador, el script no se renderiza. Para comprobar la
integración:

1. Compila con las variables configuradas.
2. Abre la web y busca `umami-analytics` en el HTML o en el panel de elementos.
3. Comprueba en la pestaña de red que se carga el script y se envía una vista.
4. Navega a otra ruta y confirma que solo se registra una vista adicional.

No se deben enviar datos personales en eventos. Para interacciones concretas se
puede usar `data-umami-event="nombre-estable"`, con nombres técnicos y sin texto
introducido por usuarios.

Umami no utiliza cookies, fingerprinting, identificadores persistentes ni
seguimiento entre sitios. La dirección IP puede intervenir en el procesamiento de
la solicitud y en la estimación geográfica, pero no se almacena. Si esa
configuración cambia, habrá que revisar la base jurídica, el aviso y las políticas
antes de desplegar.

Documentación oficial:

- [Tracker configuration](https://docs.umami.is/docs/tracker-configuration)
- [Single-page applications](https://docs.umami.is/docs/guides/track-single-page-apps)
- [Umami privacy model](https://docs.umami.is/docs)

## Aviso informativo

El aviso inferior no menciona herramientas concretas ni solicita consentimiento
para la analítica sin cookies. Explica que el sitio no utiliza cookies de
seguimiento ni crea perfiles sobre la actividad del visitante. Su cierre se
recuerda en `localStorage`. No debe transformarse en un selector de «cookies
analíticas» mientras Umami mantenga este comportamiento.

Si se activa AdSense, el aviso deja de afirmar que no existen cookies de
seguimiento y remite al panel de consentimiento publicitario. Ese panel debe ser
una CMP certificada por Google; el aviso informativo de EMBES no la sustituye.

## Google AdSense

AdSense está desactivado si `NEXT_PUBLIC_ADSENSE_CLIENT_ID` está vacío o si
`NEXT_PUBLIC_ADSENSE_CMP_READY` no vale `true`. Antes de configurarlo en
producción deben completarse estos pasos:

1. Crear y publicar un mensaje de regulación europea desde Google AdSense
   Privacy & messaging, o elegir otra CMP certificada por Google compatible con
   IAB TCF.
2. Ofrecer aceptar y rechazar con la misma visibilidad y permitir revisar o
   revocar la decisión.
3. Verificar que Google no realiza almacenamiento publicitario antes de la señal
   de consentimiento aplicable.
4. Actualizar las políticas si cambian proveedores, finalidades o plazos.

Solo después debe configurarse:

```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID="ca-pub-..."
NEXT_PUBLIC_ADSENSE_CMP_READY=true
```

La integración de AdSense es independiente de Umami. Incluso los anuncios no
personalizados pueden usar almacenamiento para medición, limitación de frecuencia
o prevención del fraude.
