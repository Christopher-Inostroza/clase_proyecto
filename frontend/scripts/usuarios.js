// Forzar el uso de la base de datos de la evaluación
db = db.getSiblingDB('eva3_proyectos_db');

// Limpiar registros antiguos para empezar de cero sin duplicados
db.usuarios.drop();

// Insertar lote de 20 usuarios
db.usuarios.insertMany([
  { "nombre": "Christopher Fuentes" },
  { "nombre": "Camila Jara" },
  { "nombre": "Gonzalo Muñoz" },
  { "nombre": "Valentina Tapia" },
  { "nombre": "Matías Henríquez" },
  { "nombre": "Constanza Vergara" },
  { "nombre": "Nicolás Sepúlveda" },
  { "nombre": "Javiera Sanhueza" },
  { "nombre": "Diego Contreras" },
  { "nombre": "Francisca Morales" },
  { "nombre": "Benjamín Soto" },
  { "nombre": "María José Poblete" },
  { "nombre": "Lucas Alarcón" },
  { "nombre": "Catalina Sandoval" },
  { "nombre": "Joaquín Herrera" },
  { "nombre": "Bastián Carrasco" },
  { "nombre": "Fernanda Pardo" },
  { "nombre": "Rodrigo Cárdenas" },
  { "nombre": "Sofía Valenzuela" },
  { "nombre": "Docente INACAP Temuco" }
]);

print("====================================================");
print("✅ ¡ÉXITO! Se inyectaron los 20 usuarios en la colección.");
print("====================================================");