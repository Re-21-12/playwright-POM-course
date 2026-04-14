<!-- Usando ancesstor -->
```
// Localizamos el texto y buscamos hacia arriba el ancestro más cercano de tipo cobis-grid
const gridContenedor = page.getByText('No hay registros disponibles.')
                           .locator('xpath=./ancestor::cobis-grid');
```
<!-- Usando descendant -->
```// Localizamos el texto y buscamos hacia abajo el descendiente más cercano de tipo cobis-grid
const gridContenedor = page.getByText('No hay registros disponibles.')
                           .locator('xpath=./descendant::cobis-grid');
```
<!-- Usando sibling -->
```// Localizamos el texto y buscamos el hermano más cercano de tipo cobis-grid
const gridContenedor = page.getByText('No hay registros disponibles.')
                           .locator('xpath=./following-sibling::cobis-grid');
``` 
# playwright-POM-course
