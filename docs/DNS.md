# DNS — representacionesmarpi.com

Estado al 2026-12-04. Dominio registrado el 2026-12-04 en **Hostinger** (vence el 2027-12-04).
Los cambios de DNS los hace Luis en el panel de Hostinger.

| Registro | Valor | Nota |
|---|---|---|
| A `@` | `147.182.146.51` | droplet stelliscorp; TTL 60 (cambiado el 4-dic; antes 2.57.91.91, el estacionamiento de Hostinger) |
| CNAME `www` | la raíz | `www` redirige al apex en Nginx |
| AAAA | — | no hay; Nginx escucha IPv6 pero el dominio no lo anuncia |
| MX | nulo | Marpi usa **Gmail** (`representacionesmarpi@gmail.com`), sin correo propio del dominio |
| SPF | `-all` | nadie envía correo como @representacionesmarpi.com |
| DMARC | `reject` | igual que SPF; se dejan así |

- **Si algún día se usa correo del dominio** (o el formulario enviara «desde» el dominio), hay que
  cambiar MX, SPF y DMARC. Hoy contact-api envía desde su propia cuenta, así que no hace falta.
- Subir el TTL del A a 3600 cuando ya no se esperen cambios.
