 

 

Alumnos	Nota
Josue Jonas Choquepuma	
Grupo	
Fecha de Entrega	
Docente	Renato Usnayo Cáceres

 
OBJETIVOS:
•	Implementa el despliegue de la aplicación 
SEGURIDAD:
 
Advertencia:
En este laboratorio está prohibida la manipulación del hardware, conexiones eléctricas o de red; así como la ingestión de alimentos o bebidas.

FUNDAMENTO TEÓRICO:
•	Revisar el texto guía que está en el campus Virtual.
NORMAS EMPLEADAS:
•	No aplica
RECURSOS:
•	En este laboratorio cada alumno trabajará con un equipo con Windows 11.
METODOLOGÍA PARA EL DESARROLLO DE LA TAREA:
•	El desarrollo del laboratorio es individual
PROCEDIMIENTO:
Nota:
Las secciones en azul y cursiva brindan una explicación teórica o del código 

I.	Procedimiento
DESPLEGAR BACKEND NODE.JS A PRODUCCION
1.- Crear una carpeta llamada “despliegue01” y abrir en el Visual Studio Code
2.- Crear el archivo index.js

GIT
3.- Instalar git 
4.- Abrir terminal e inicializar Git: git init
 
5.- Revisar la carpeta despliegue01, mostrar carpetas ocultas para ver la carpeta .git

 
 

6.- Crear ramas (branch): git branch
7.- Mostrar rama: git branch --show-current
8.- Mostrar estado: git status
On branch master
No commits yet
Untracked files:
  (use "git add <file>..." to include in what will be committed)
        index.js
 

9.- Añadir git: git add index.js
10.- Mostrar estado: git status
Antes de añadir commit, regístrate.
git config --global user.email "rcoello@tecsup.edu.pe"
git config --global user.name "Ricardo Coello Palomino"

 

11.- Añadir commit:  git commit -m "Primer commit"                          
[master (root-commit) c8b5758] Primer commit
 1 file changed, 9 insertions(+)
 create mode 100644 index.js
 
INSTALAR YARN

12.- Instalar yarn: npm install --global yarn
13.- inicializar: yarn init
yarn init v1.22.22
question name (despliegue01): desplegando-js
question version (1.0.0):
question description:
question entry point (index.js):
question repository url:                                                                                                                                           
question author (Ricardo Coello Palomino <rcoello@tecsup.edu.pe>):                                                                                                 
question license (MIT):                                                                                                                                            
question private: false                                                                                                                                            
Se crea automáticamente el package JSON
 

 
14.-revisar el estado: git status
On branch master
Untracked files:
  (use "git add <file>..." to include in what will be committed)
        package.json

 
NODEMON

15.- Instalar nodemon: yarn add nodemon -D

Se genera automáticamente el archivo yarn.lock, la carpeta node_modules y en el package.json se genera el desarrollo de dependencias.
 

 
DOTENV

16.- Añadir .env: yarn add dotenv -D
yarn add v1.22.22
[1/4] Resolving packages...
[2/4] Fetching packages...
[3/4] Linking dependencies...
[4/4] Building fresh packages...
 
17.- Agregar código en el package.json

 

18.- Ejecutar la aplicacion: yarn dev
yarn run v1.22.22
$ nodemon index.js
[nodemon] 3.1.10
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting `node index.js`

19.- Agregar el archivo .env y escriba el siguiente código.
 


20.- Realizar cambios en el archivo index.js, luego guarde, observara que automáticamente se ejecuta la aplicación.
 

Agregar una vista para que esta se muestre al momento del render

21.- Crear un archivo “.gitignore”, escribir lo siguiente, luego guardar el archivo, observara que cambia de color la carpeta node_modules.
 


REPOSITORY

22.- Ingresar al repository y crear uno.

 

 

 

 
REALIZAR PUSH AUN REPOSITORY EXISTENTE

23.- Agregar repository remote llamado github: 
git remote add github https://github.com/Salvador-Coello-Palomino/repositorybackend.git

Nota: para cambiar de nombre: git remote rename origin github

24.- Verificar: git remote
github
 
25.- Ahora enviamos código al repository:	
•	git add index.js
•	git status
On branch master
Untracked files:
  (use "git add <file>..." to include in what will be committed)
        node_modules/
        package.json
        yarn.lock

 
•	git add .\package.json
•	git status
On branch master
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   package.json

•	git commit -m "Agregamos package.json"
[master bb3a12f] Agregamos package.json
 1 file changed, 11 insertions(+)
 create mode 100644 package.json

Nota: Enviamos los archivos index y package.json, no enviamos el archivo node_modules, porque gracias package.json contiene todas las dependencias que se utilizan en el proyecto cuando estén en producción se procederá a descargar las dependencias de acuerdo al package.json. 

26.- Revisar los cambios: git status
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   index.js
        modified:   package.json

 
27.- Agregamos todos los archivos: git add .

Nota: Si desea añadir por archivo escriba: git <nombre del archivo>	





28.- Revisamos el estado: git status
On branch master
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   .gitignore
        modified:   index.js
        modified:   package.json
        new file:   yarn.lock

29.- git commit -m “Listo para ir a GitHub” 
[master c48c71f] Listo para ir a GitHub
 4 files changed, 209 insertions(+), 1 deletion(-)
 create mode 100644 .gitignore
 create mode 100644 yarn.lock

30.- git push -u github main

Nota: Para cambiar de nombre a la rama por main
•	git branch 
•	git branch -m main
•	git push -u github main

31.- Revisar el repositorio:
 


 

 

 
RENDER

32.- Ingresar a Render
33.- Seleccione New / Web Service

 

34.- Seleccione GitHub
 
35.- Seleccione “Authorize Render”
 

36.- Seleccione “Install”
 
 




 

 





 
35.- Dar click en “Desploy Web Service”
 
 
 
36.- Copiar la URL y pegar en la barra de dirección de otro navegador.
 

37.- Revisar los “logs”

 


Captura 
 

 
TAREA
Realizar el despliegue del proyecto de semanas anteriores, se recomienda cuando hicieron su CV en semana 2 o cualquier otro proyecto con un frontend atractivo.

Colocar capturas del código y capturas de ejecución 
Grabar explicando el código y ejecución de este en máximo 4 minutos
 
OBSERVACIONES: (Las observaciones son las notas aclaratorias, objeciones y problemas que se pudo presentar en el desarrollo del laboratorio)
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________

CONCLUSIONES: (Las conclusiones son una opinión sobre tu trabajo, explicar cómo resolviste las dudas o problemas presentados en el laboratorio. Además de aportar una opinión critica de lo realizado)
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________
•	____________________________________________________________________________________________________________________________________________________________






	
