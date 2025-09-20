const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main(){
    // Deletar pelo ID
    await prisma.coursesModules.delete({
        where: { id: '914eb17d-29ad-4ad2-94c2-551de76bf295'}
    })
    console.log("Relação removida com sucesso")
}
main()
    .catch(e => console.error(e))
    .finally(async() => await prisma. $disconnect());