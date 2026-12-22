# Google Apps Script: lista de acceso anticipado

El archivo `Code.gs` contiene la versión que debe estar publicada en el proyecto de Google Apps Script conectado a la hoja de cálculo.

## Actualizar el Web App existente

1. Abre el proyecto de Google Apps Script que ya utiliza el formulario.
2. En el archivo `Código.gs` o `Code.gs`, reemplaza todo el contenido por el de este directorio.
3. Guarda los cambios.
4. Abre **Implementar → Gestionar implementaciones**.
5. Edita la implementación de tipo **Aplicación web** que ya existe.
6. En **Versión**, elige **Nueva versión** y pulsa **Implementar**.

Conserva la implementación y su URL actuales. No crees una implementación nueva: el sitio utiliza la URL que ya está configurada.

## Cómo se evitan los duplicados

La hoja **Interesados** se consulta usando la combinación de correo normalizado + nombre del recurso normalizado. Si esa combinación ya existe, el script devuelve `{"status":"duplicate"}` y no añade una fila nueva.

El mismo correo puede apuntarse a otros recursos. La comprobación y la escritura se ejecutan bajo el mismo bloqueo de Apps Script, para reducir el riesgo de que dos envíos simultáneos creen duplicados.

Las sugerencias siguen guardándose en la pestaña **Sugerencias** y no participan en esta regla.
