#!/usr/bin/env npx tsx

import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

config({ path: resolve(__dirname, '../apps/web/.env.local') })
config({ path: resolve(__dirname, '../apps/web/.env.example') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const adminEmail = process.env.ADMIN_EMAIL
const adminPassword = process.env.ADMIN_PASSWORD
const adminName = process.env.ADMIN_NAME

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { autoRefreshToken: false, persistSession: false }
})

interface Category {
  name: string
  slug: string
  description: string
  image_url: string
  sort_order: number
}

interface Product {
  category_slug: string
  name: string
  slug: string
  description: string
  base_price: number
  images: string[]
}

const categories: Category[] = [
  { name: 'Soft Toys', slug: 'soft-toys', description: 'Cuddly plush toys and stuffed animals', image_url: 'https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=400', sort_order: 1 },
  { name: 'Blocks & Building Sets', slug: 'blocks-building', description: 'LEGO-style bricks and construction sets', image_url: 'https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400', sort_order: 2 },
  { name: 'Puzzles', slug: 'puzzles', description: 'Jigsaw puzzles, brain teasers, and 3D puzzles', image_url: 'https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=400', sort_order: 3 },
  { name: 'Board Games', slug: 'board-games', description: 'Family and strategy board games', image_url: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=400', sort_order: 4 },
  { name: 'Action Figures', slug: 'action-figures', description: 'Collectible figures and playsets', image_url: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400', sort_order: 5 },
  { name: 'Art & Craft', slug: 'art-craft', description: 'Creative kits, drawing, and DIY crafts', image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', sort_order: 6 },
  { name: 'Outdoor Toys', slug: 'outdoor', description: 'Sports equipment, ride-ons, and garden games', image_url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400', sort_order: 7 },
  { name: 'Educational Toys', slug: 'educational', description: 'STEM toys, learning games, and developmental toys', image_url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400', sort_order: 8 },
]

const products: Product[] = [
  // Soft Toys
  { category_slug: 'soft-toys', name: 'Giant Teddy Bear 3ft', slug: 'giant-teddy-bear-3ft', description: 'Huggable 3-foot tall premium plush teddy bear', base_price: 2499, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=400'] },
  { category_slug: 'soft-toys', name: 'Bunny Plush Toy', slug: 'bunny-plush-toy', description: 'Soft cotton bunny with floppy ears', base_price: 599, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=400'] },
  { category_slug: 'soft-toys', name: 'Elephant Stuffed Animal', slug: 'elephant-stuffed-animal', description: 'Grey elephant with embroidered details', base_price: 799, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=400'] },
  { category_slug: 'soft-toys', name: 'Unicorn Plush Rainbow', slug: 'unicorn-plush-rainbow', description: 'Magical unicorn with rainbow mane and tail', base_price: 899, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=400'] },
  { category_slug: 'soft-toys', name: 'Character Pillow Set', slug: 'character-pillow-set', description: 'Set of 4 character-themed throw pillows', base_price: 1299, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=400'] },

  // Blocks & Building Sets
  { category_slug: 'blocks-building', name: 'Classic Brick Set 500pcs', slug: 'classic-brick-set-500pcs', description: '500-piece classic building bricks in storage box', base_price: 1899, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400'] },
  { category_slug: 'blocks-building', name: 'Magnetic Tiles 100pcs', slug: 'magnetic-tiles-100pcs', description: '100-piece magnetic building tiles set', base_price: 2299, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400'] },
  { category_slug: 'blocks-building', name: 'Wooden Block Set', slug: 'wooden-block-set', description: '50-piece natural wood building blocks', base_price: 1499, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400'] },
  { category_slug: 'blocks-building', name: 'Engineering Gear Set', slug: 'engineering-gear-set', description: 'Interlocking gears and building pieces', base_price: 1799, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400'] },
  { category_slug: 'blocks-building', name: 'Architecture Skyline Set', slug: 'architecture-skyline-set', description: 'Famous buildings architecture model kit', base_price: 3499, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400'] },

  // Puzzles
  { category_slug: 'puzzles', name: '500 Piece World Map Puzzle', slug: '500-piece-world-map-puzzle', description: 'Detailed world map jigsaw puzzle', base_price: 699, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=400'] },
  { category_slug: 'puzzles', name: '3D Crystal Puzzle - Heart', slug: '3d-crystal-puzzle-heart', description: 'Transparent 3D crystal heart puzzle', base_price: 899, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=400'] },
  { category_slug: 'puzzles', name: 'Wooden Brain Teaser Set', slug: 'wooden-brain-teaser-set', description: 'Set of 6 wooden interlocking puzzles', base_price: 999, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=400'] },
  { category_slug: 'puzzles', name: '1000 Piece Art Puzzle', slug: '1000-piece-art-puzzle', description: 'Van Gogh Starry Night 1000 piece puzzle', base_price: 1199, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=400'] },
  { category_slug: 'puzzles', name: 'Kids Floor Puzzle 48pcs', slug: 'kids-floor-puzzle-48pcs', description: 'Large floor puzzle with animal shapes', base_price: 599, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=400'] },

  // Board Games
  { category_slug: 'board-games', name: 'Strategy Empire Builder', slug: 'strategy-empire-builder', description: 'Civilization building strategy game for 2-4 players', base_price: 2499, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=400'] },
  { category_slug: 'board-games', name: 'Family Trivia Night', slug: 'family-trivia-night', description: '2000+ questions family trivia game', base_price: 1299, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=400'] },
  { category_slug: 'board-games', name: 'Cooperative Mystery Game', slug: 'cooperative-mystery-game', description: 'Work together to solve the mystery', base_price: 1899, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=400'] },
  { category_slug: 'board-games', name: 'Classic Chess & Checkers', slug: 'classic-chess-checkers', description: 'Wooden chess and checkers set', base_price: 1599, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=400'] },
  { category_slug: 'board-games', name: 'Party Charades Game', slug: 'party-charades-game', description: 'Act it out party game for groups', base_price: 899, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=400'] },

  // Action Figures
  { category_slug: 'action-figures', name: 'Superhero Action Figure 12in', slug: 'superhero-action-figure-12in', description: '12-inch articulated superhero figure', base_price: 1499, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400'] },
  { category_slug: 'action-figures', name: 'Dinosaur Figure Set 12pcs', slug: 'dinosaur-figure-set-12pcs', description: '12 realistic dinosaur figures', base_price: 999, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400'] },
  { category_slug: 'action-figures', name: 'Robot Transformer Toy', slug: 'robot-transformer-toy', description: 'Transforming robot vehicle toy', base_price: 1299, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400'] },
  { category_slug: 'action-figures', name: 'Fantasy Warrior Figure', slug: 'fantasy-warrior-figure', description: 'Detailed fantasy warrior with accessories', base_price: 1199, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400'] },
  { category_slug: 'action-figures', name: 'Space Explorer Playset', slug: 'space-explorer-playset', description: 'Astronaut figure with space rover', base_price: 1699, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400'] },

  // Art & Craft
  { category_slug: 'art-craft', name: 'Complete Art Studio Kit', slug: 'complete-art-studio-kit', description: 'Paints, brushes, canvas, and easel set', base_price: 2199, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400'] },
  { category_slug: 'art-craft', name: 'Clay Modeling Kit', slug: 'clay-modeling-kit', description: 'Air-dry clay with tools and molds', base_price: 899, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400'] },
  { category_slug: 'art-craft', name: 'Jewelry Making Kit', slug: 'jewelry-making-kit', description: 'Beads, strings, and charms for bracelets', base_price: 799, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400'] },
  { category_slug: 'art-craft', name: 'Origami Paper Set 200pcs', slug: 'origami-paper-set-200pcs', description: '200 sheets patterned origami paper', base_price: 499, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400'] },
  { category_slug: 'art-craft', name: 'Tie Dye Kit', slug: 'tie-dye-kit', description: 'Complete tie-dye kit with 12 colors', base_price: 999, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400'] },

  // Outdoor Toys
  { category_slug: 'outdoor', name: 'Kids Scooter Adjustable', slug: 'kids-scooter-adjustable', description: '3-wheel adjustable height scooter', base_price: 2499, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400'] },
  { category_slug: 'outdoor', name: 'Inflatable Pool 8ft', slug: 'inflatable-pool-8ft', description: '8-foot family inflatable pool', base_price: 3299, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400'] },
  { category_slug: 'outdoor', name: 'Trampoline with Net 10ft', slug: 'trampoline-with-net-10ft', description: '10ft trampoline with safety enclosure', base_price: 12999, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400'] },
  { category_slug: 'outdoor', name: 'Bubble Machine Gun', slug: 'bubble-machine-gun', description: 'Automatic bubble blaster with solution', base_price: 699, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400'] },
  { category_slug: 'outdoor', name: 'Kids Gardening Set', slug: 'kids-gardening-set', description: 'Real tools and pots for little gardeners', base_price: 899, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400'] },

  // Educational Toys
  { category_slug: 'educational', name: 'STEM Robotics Kit', slug: 'stem-robotics-kit', description: 'Build and code your own robot', base_price: 4999, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'] },
  { category_slug: 'educational', name: 'Microscope Science Kit', slug: 'microscope-science-kit', description: '40x-400x microscope with slides', base_price: 2499, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'] },
  { category_slug: 'educational', name: 'Coding Board Game', slug: 'coding-board-game', description: 'Learn programming concepts through play', base_price: 1899, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'] },
  { category_slug: 'educational', name: 'Solar System Model', slug: 'solar-system-model', description: 'Motorized rotating solar system', base_price: 1599, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'] },
  { category_slug: 'educational', name: 'Math Manipulatives Set', slug: 'math-manipulatives-set', description: 'Counting blocks, fractions, and shapes', base_price: 1199, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'] },
]

async function seed() {
  console.log('🌱 Starting seed...')

  // 1. Create admin user
  console.log('Creating admin user...')
  const { data: adminAuth, error: adminAuthError } = await supabase.auth.admin.createUser({
    email: adminEmail || 'admin@shiro.local',
    password: adminPassword || 'admin123456',
    email_confirm: true,
    user_metadata: { name: adminName || 'Shiro Admin', role: 'admin' }
  })

  if (adminAuthError && !adminAuthError.message.includes('already registered')) {
    console.error('Admin auth error:', adminAuthError)
    process.exit(1)
  }

  const adminId = adminAuth?.user?.id
  if (adminId) {
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert({ id: adminId, role: 'admin', name: adminName || 'Shiro Admin' })
    if (profileError) console.error('Admin profile error:', profileError)
    console.log('✅ Admin user created:', adminId)
  }

  // 2. Insert categories
  console.log('Inserting categories...')
  const { data: insertedCategories, error: catError } = await supabase
    .from('categories')
    .upsert(categories, { onConflict: 'slug' })
    .select()

  if (catError) {
    console.error('Categories error:', catError)
    process.exit(1)
  }
  console.log(`✅ ${insertedCategories?.length} categories inserted`)

  // 3. Insert products
  console.log('Inserting products...')
  const categoryMap = new Map(insertedCategories?.map(c => [c.slug, c.id]) || [])
  
  const productsWithCategory = products.map(p => ({
    ...p,
    category_id: categoryMap.get(p.category_slug)!
  }))

  const { data: insertedProducts, error: prodError } = await supabase
    .from('products')
    .upsert(productsWithCategory, { onConflict: 'slug' })
    .select()

  if (prodError) {
    console.error('Products error:', prodError)
    process.exit(1)
  }
  console.log(`✅ ${insertedProducts?.length} products inserted`)

  // 4. Insert stock for each product
  console.log('Inserting stock...')
  const stockData = insertedProducts?.map(p => ({
    product_id: p.id,
    quantity: Math.floor(Math.random() * 50) + 10,
    low_stock_threshold: 5
  })) || []

  const { error: stockError } = await supabase
    .from('stock')
    .upsert(stockData, { onConflict: 'product_id' })

  if (stockError) {
    console.error('Stock error:', stockError)
    process.exit(1)
  }
  console.log(`✅ Stock inserted for ${stockData.length} products`)

  // 5. Create fake customers
  console.log('Creating fake customers...')
  const fakeCustomers = Array.from({ length: 30 }, (_, i) => ({
    email: `customer${i + 1}@example.com`,
    password: 'customer123',
    email_confirm: true,
    user_metadata: { name: `Customer ${i + 1}`, role: 'customer' }
  }))

  const customerIds: string[] = []
  for (const cust of fakeCustomers) {
    const { data, error } = await supabase.auth.admin.createUser(cust)
    if (error && !error.message.includes('already registered')) {
      console.error('Customer auth error:', error)
    } else if (data?.user) {
      customerIds.push(data.user.id)
      await supabase.from('profiles').upsert({ id: data.user.id, role: 'customer', name: cust.user_metadata.name })
    }
  }
  console.log(`✅ ${customerIds.length} customers created`)

  // 6. Create fake orders
  console.log('Creating fake orders...')
  const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'] as const
  const paymentMethods = ['cod', 'online'] as const
  const paymentStatuses = ['pending', 'paid', 'failed', 'refunded'] as const

  const productIds = insertedProducts?.map(p => p.id) || []
  const productPrices = new Map(insertedProducts?.map(p => [p.id, p.base_price]) || [])

  for (let i = 0; i < 100; i++) {
    const customerId = customerIds[Math.floor(Math.random() * customerIds.length)]
    const itemCount = Math.floor(Math.random() * 4) + 1
    const selectedProducts = productIds.sort(() => 0.5 - Math.random()).slice(0, itemCount)
    
    const items = selectedProducts.map(pid => ({
      product_id: pid,
      quantity: Math.floor(Math.random() * 3) + 1,
      unit_price: productPrices.get(pid) || 1000
    }))

    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0)
    const shippingFee = subtotal > 2000 ? 0 : 99
    const tax = Math.round(subtotal * 0.18)
    const discount = Math.random() > 0.7 ? Math.round(subtotal * 0.1) : 0
    const total = subtotal + shippingFee + tax - discount

    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const paymentStatus = paymentMethod === 'cod' ? 'pending' : paymentStatuses[Math.floor(Math.random() * paymentStatuses.length)]

    // Create order using the database function
    const { data: orderId, error: orderError } = await supabase.rpc('create_order_with_stock', {
      p_customer_id: customerId,
      p_items: items,
      p_payment_method: paymentMethod,
      p_shipping_address: {
        name: `Customer ${customerIds.indexOf(customerId) + 1}`,
        phone: `98765${String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`,
        line1: `${Math.floor(Math.random() * 100) + 1} Main Street`,
        city: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'][Math.floor(Math.random() * 5)],
        state: 'Maharashtra',
        pincode: String(400000 + Math.floor(Math.random() * 10000)).padStart(6, '0')
      },
      p_shipping_fee: shippingFee,
      p_tax: tax,
      p_discount: discount,
      p_notes: 'Seeded order'
    })

    if (orderError) {
      console.error(`Order ${i} error:`, orderError)
      continue
    }

    // Create payment record
    if (paymentStatus !== 'pending') {
      await supabase.from('payments').insert({
        order_id: orderId,
        amount: total,
        method: paymentMethod,
        status: paymentStatus,
        transaction_id: `txn_${Date.now()}_${i}`,
        paid_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
      })
    }

    // Create shipment for shipped/delivered orders
    if (['shipped', 'delivered'].includes(status)) {
      const shippedAt = new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000)
      const expectedDate = new Date(shippedAt.getTime() + 5 * 24 * 60 * 60 * 1000)
      
      await supabase.from('shipments').insert({
        order_id: orderId,
        status: status === 'delivered' ? 'delivered' : 'in_transit',
        tracking_ref: `TRK${Date.now()}${i}`,
        carrier: ['Delhivery', 'BlueDart', 'Ecom Express'][Math.floor(Math.random() * 3)],
        expected_date: expectedDate.toISOString(),
        shipped_at: shippedAt.toISOString(),
        delivered_at: status === 'delivered' ? new Date(shippedAt.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString() : null
      })
    }

    // Update order status to match (bypass trigger for seeding)
    if (status !== 'pending') {
      await supabase.rpc('update_order_status', {
        p_order_id: orderId,
        p_new_status: status,
        p_changed_by: customerId,
        p_reason: 'Seeded status'
      })
    }
  }
  console.log('✅ 100 orders created')

  // 7. Create tricky cases for agents
  console.log('Creating tricky test cases...')
  const firstCustomer = customerIds[0]
  const expensiveProduct = insertedProducts?.find(p => p.base_price > 3000) || insertedProducts?.[0]

  if (expensiveProduct && firstCustomer) {
    // High-value COD from new customer
    await supabase.rpc('create_order_with_stock', {
      p_customer_id: firstCustomer,
      p_items: [{ product_id: expensiveProduct.id, quantity: 1, unit_price: expensiveProduct.base_price }],
      p_payment_method: 'cod',
      p_shipping_address: {
        name: 'New Customer',
        phone: '9999999999',
        line1: '123 Test Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001'
      },
      p_notes: 'HIGH VALUE COD - New customer, agent should flag'
    })
    console.log('✅ High-value COD test case created')

    // Payment paid but no shipment
    const { data: orderId2 } = await supabase.rpc('create_order_with_stock', {
      p_customer_id: firstCustomer,
      p_items: [{ product_id: expensiveProduct.id, quantity: 1, unit_price: 1500 }],
      p_payment_method: 'online',
      p_shipping_address: { name: 'Test', phone: '9999999999', line1: '123', city: 'Mumbai', state: 'MH', pincode: '400001' },
      p_notes: 'PAID BUT NO SHIPMENT - Agent should flag'
    })
    if (orderId2) {
      await supabase.from('payments').insert({
        order_id: orderId2, amount: 1500, method: 'online', status: 'paid',
        transaction_id: 'txn_paid_no_ship', paid_at: new Date().toISOString()
      })
      await supabase.rpc('update_order_status', { p_order_id: orderId2, p_new_status: 'confirmed', p_changed_by: firstCustomer, p_reason: 'Paid' })
    }
    console.log('✅ Paid but no shipment test case created')

    // Shipment past expected date
    const { data: orderId3 } = await supabase.rpc('create_order_with_stock', {
      p_customer_id: firstCustomer,
      p_items: [{ product_id: expensiveProduct.id, quantity: 1, unit_price: 1500 }],
      p_payment_method: 'online',
      p_shipping_address: { name: 'Test', phone: '9999999999', line1: '123', city: 'Mumbai', state: 'MH', pincode: '400001' },
      p_notes: 'LATE SHIPMENT - Agent should flag'
    })
    if (orderId3) {
      const pastDate = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
      await supabase.from('shipments').insert({
        order_id: orderId3, status: 'in_transit', tracking_ref: 'TRKLATE123',
        carrier: 'Delhivery', expected_date: pastDate.toISOString(),
        shipped_at: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
      })
      await supabase.rpc('update_order_status', { p_order_id: orderId3, p_new_status: 'shipped', p_changed_by: firstCustomer, p_reason: 'Shipped' })
    }
    console.log('✅ Late shipment test case created')

    // Stock mismatch
    const cheapProduct = insertedProducts?.find(p => p.base_price < 1000) || insertedProducts?.[1]
    if (cheapProduct) {
      await supabase.from('stock').upsert({ product_id: cheapProduct.id, quantity: 0, low_stock_threshold: 5 })
      const { data: orderId4 } = await supabase.rpc('create_order_with_stock', {
        p_customer_id: firstCustomer,
        p_items: [{ product_id: cheapProduct.id, quantity: 5, unit_price: cheapProduct.base_price }],
        p_payment_method: 'cod',
        p_shipping_address: { name: 'Test', phone: '9999999999', line1: '123', city: 'Mumbai', state: 'MH', pincode: '400001' },
        p_notes: 'STOCK MISMATCH - Order qty exceeds stock, agent should flag'
      })
      console.log('✅ Stock mismatch test case created')
    }
  }

  console.log('🎉 Seed completed successfully!')
}

seed().catch(console.error)