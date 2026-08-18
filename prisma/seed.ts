import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('Seeding...')
  const cakesCat = await prisma.category.upsert({
    where: { slug: 'cakes' },
    update: {},
    create: { name: 'Cakes', slug: 'cakes' }
  })

  const cupcakesCat = await prisma.category.upsert({
    where: { slug: 'cupcakes' },
    update: {},
    create: { name: 'Cupcakes', slug: 'cupcakes' }
  })

  const snacksCat = await prisma.category.upsert({
    where: { slug: 'snacks' },
    update: {},
    create: { name: 'Snacks', slug: 'snacks' }
  })

  const popcornCat = await prisma.category.upsert({
    where: { slug: 'popcorn' },
    update: {},
    create: { name: 'Popcorn', slug: 'popcorn' }
  })

  await prisma.product.createMany({
    data: [
      {
        name: '6-inch Celebration Cake',
        slug: '6-inch-celebration-cake',
        description: 'Perfect for small celebrations. Moist sponge, customizable flavors and frosting.',
        priceNg: 25000,
        available: true,
        categoryId: cakesCat.id
      },
      {
        name: 'Bento Cake',
        slug: 'bento-cake',
        description: 'Cute single-serving bento cakes for intimate celebrations.',
        priceNg: 8000,
        available: true,
        categoryId: cakesCat.id
      },
      {
        name: 'Box of 6 Cupcakes',
        slug: 'box-of-6-cupcakes',
        description: 'Assorted gourmet cupcakes in a box of 6. Flavours may vary.',
        priceNg: 7000,
        available: true,
        categoryId: cupcakesCat.id
      },
      {
        name: 'Samosa Box of 10',
        slug: 'samosa-box-10',
        description: 'Savory samosas made fresh with a flaky crust and seasoned filling.',
        priceNg: 4000,
        available: true,
        categoryId: snacksCat.id
      },
      {
        name: 'Gourmet Popcorn - Medium',
        slug: 'gourmet-popcorn-medium',
        description: 'Hand-crafted popcorn with premium ingredients and unique flavours.',
        priceNg: 2500,
        available: true,
        categoryId: popcornCat.id
      }
    ],
    skipDuplicates: true
  })

  console.log('Seeding finished')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
