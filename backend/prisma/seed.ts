import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.create({
        data: {
            name: "Michel Vander",
            email: "michelvander@gmail.com",
            password: "$2a$10$mOc1NlRdHsivcP5P6mJtKOzzhib0rrMlX2ZfWLlItt4DUCRzMy25u"
        }
    })
}

main();