const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Criar cursos
  const course1 = await prisma.courses.create({ data: { name: "Programação ", description: "Iniciando na programação" } });
  const course2 = await prisma.courses.create({ data: { name: "Desenvolvimento de sistemas", description: "Criando sistemas"  } });

  // Criar módulos
  const module1 = await prisma.modules.create({ data: { name: "Começando na programação", description: "Modulo 1"} });
  const module2 = await prisma.modules.create({ data: { name: "Criando um banco de dados", description: "modulo 2" } });

  // Criar relacionamentos na tabela intermediária
  await prisma.coursesModules.create({ data: { fk_id_course: course1.id, fk_id_module: module1.id } });
  await prisma.coursesModules.create({ data: { fk_id_course: course1.id, fk_id_module: module2.id } });
  await prisma.coursesModules.create({ data: { fk_id_course: course2.id, fk_id_module: module2.id } });

  // Consultar cursos com módulos
  const cursosComModulos = await prisma.courses.findMany({
    include: { modules: { include: { module: true } } }
  });
  console.log("Cursos com módulos:");
  console.log(JSON.stringify(cursosComModulos, null, 2));

}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
