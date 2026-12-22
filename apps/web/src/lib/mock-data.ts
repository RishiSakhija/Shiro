import type { Category, Product, ProductVariant } from '@/types/database'

export const mockCategories: Category[] = [
  { id: '1', name: 'Soft Toys', slug: 'soft-toys', description: 'Cuddly plush toys and stuffed animals', image_url: 'https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=400', sort_order: 1, created_at: '', updated_at: '' },
  { id: '2', name: 'Blocks & Building Sets', slug: 'blocks-building', description: 'LEGO-style bricks and construction sets', image_url: 'https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400', sort_order: 2, created_at: '', updated_at: '' },
  { id: '3', name: 'Puzzles', slug: 'puzzles', description: 'Jigsaw puzzles, brain teasers, and 3D puzzles', image_url: 'https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=400', sort_order: 3, created_at: '', updated_at: '' },
  { id: '4', name: 'Board Games', slug: 'board-games', description: 'Family and strategy board games', image_url: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=400', sort_order: 4, created_at: '', updated_at: '' },
  { id: '5', name: 'Action Figures', slug: 'action-figures', description: 'Collectible figures and playsets', image_url: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400', sort_order: 5, created_at: '', updated_at: '' },
  { id: '6', name: 'Art & Craft', slug: 'art-craft', description: 'Creative kits, drawing, and DIY crafts', image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', sort_order: 6, created_at: '', updated_at: '' },
  { id: '7', name: 'Outdoor Toys', slug: 'outdoor', description: 'Sports equipment, ride-ons, and garden games', image_url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400', sort_order: 7, created_at: '', updated_at: '' },
  { id: '8', name: 'Educational Toys', slug: 'educational', description: 'STEM toys, learning games, and developmental toys', image_url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400', sort_order: 8, created_at: '', updated_at: '' },
]

const baseProducts: Omit<Product, 'id' | 'category_id' | 'created_at' | 'updated_at'>[] = [
  // Soft Toys
  { category_id: '1', name: 'Giant Teddy Bear 3ft', slug: 'giant-teddy-bear-3ft', description: 'Huggable 3-foot tall premium plush teddy bear. Perfect for big hugs and bedroom decor.', base_price: 2499, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=600', 'https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=600'], is_active: true },
  { category_id: '1', name: 'Bunny Plush Toy', slug: 'bunny-plush-toy', description: 'Soft cotton bunny with floppy ears. Super soft and perfect for bedtime cuddles.', base_price: 599, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=600'], is_active: true },
  { category_id: '1', name: 'Elephant Stuffed Animal', slug: 'elephant-stuffed-animal', description: 'Grey elephant with embroidered details. Safe for all ages.', base_price: 799, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=600'], is_active: true },
  { category_id: '1', name: 'Unicorn Plush Rainbow', slug: 'unicorn-plush-rainbow', description: 'Magical unicorn with rainbow mane and tail. Sparkly horn and super soft fur.', base_price: 899, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=600'], is_active: true },
  { category_id: '1', name: 'Character Pillow Set', slug: 'character-pillow-set', description: 'Set of 4 character-themed throw pillows. Great for reading nooks.', base_price: 1299, images: ['https://images.unsplash.com/photo-1583943103375-8c33d0b72c1e?w=600'], is_active: true },

  // Blocks & Building Sets
  { category_id: '2', name: 'Classic Brick Set 500pcs', slug: 'classic-brick-set-500pcs', description: '500-piece classic building bricks in storage box. Compatible with major brands.', base_price: 1899, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=600'], is_active: true },
  { category_id: '2', name: 'Magnetic Tiles 100pcs', slug: 'magnetic-tiles-100pcs', description: '100-piece magnetic building tiles set. Strong magnets, vibrant colors.', base_price: 2299, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=600'], is_active: true },
  { category_id: '2', name: 'Wooden Block Set', slug: 'wooden-block-set', description: '50-piece natural wood building blocks. Eco-friendly, non-toxic finish.', base_price: 1499, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=600'], is_active: true },
  { category_id: '2', name: 'Engineering Gear Set', slug: 'engineering-gear-set', description: 'Interlocking gears and building pieces. Teaches mechanical concepts.', base_price: 1799, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=600'], is_active: true },
  { category_id: '2', name: 'Architecture Skyline Set', slug: 'architecture-skyline-set', description: 'Famous buildings architecture model kit. Display-worthy models.', base_price: 3499, images: ['https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=600'], is_active: true },

  // Puzzles
  { category_id: '3', name: '500 Piece World Map Puzzle', slug: '500-piece-world-map-puzzle', description: 'Detailed world map jigsaw puzzle. Educational and fun for family time.', base_price: 699, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=600'], is_active: true },
  { category_id: '3', name: '3D Crystal Puzzle - Heart', slug: '3d-crystal-puzzle-heart', description: 'Transparent 3D crystal heart puzzle. Beautiful display piece when complete.', base_price: 899, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=600'], is_active: true },
  { category_id: '3', name: 'Wooden Brain Teaser Set', slug: 'wooden-brain-teaser-set', description: 'Set of 6 wooden interlocking puzzles. Progressive difficulty levels.', base_price: 999, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=600'], is_active: true },
  { category_id: '3', name: '1000 Piece Art Puzzle', slug: '1000-piece-art-puzzle', description: 'Van Gogh Starry Night 1000 piece puzzle. Premium pieces, vivid colors.', base_price: 1199, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=600'], is_active: true },
  { category_id: '3', name: 'Kids Floor Puzzle 48pcs', slug: 'kids-floor-puzzle-48pcs', description: 'Large floor puzzle with animal shapes. Extra thick pieces for little hands.', base_price: 599, images: ['https://images.unsplash.com/photo-1611254908828-88b5c6d3c3c7?w=600'], is_active: true },

  // Board Games
  { category_id: '4', name: 'Strategy Empire Builder', slug: 'strategy-empire-builder', description: 'Civilization building strategy game for 2-4 players. 90-120 min playtime.', base_price: 2499, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=600'], is_active: true },
  { category_id: '4', name: 'Family Trivia Night', slug: 'family-trivia-night', description: '2000+ questions family trivia game. Multiple categories, all ages.', base_price: 1299, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=600'], is_active: true },
  { category_id: '4', name: 'Cooperative Mystery Game', slug: 'cooperative-mystery-game', description: 'Work together to solve the mystery. 1-5 players, 45-60 min.', base_price: 1899, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=600'], is_active: true },
  { category_id: '4', name: 'Classic Chess & Checkers', slug: 'classic-chess-checkers', description: 'Wooden chess and checkers set. Folding board, weighted pieces.', base_price: 1599, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=600'], is_active: true },
  { category_id: '4', name: 'Party Charades Game', slug: 'party-charades-game', description: 'Act it out party game for groups. 400+ cards, timer included.', base_price: 899, images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd03?w=600'], is_active: true },

  // Action Figures
  { category_id: '5', name: 'Superhero Action Figure 12in', slug: 'superhero-action-figure-12in', description: '12-inch articulated superhero figure. 20+ points of articulation.', base_price: 1499, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600'], is_active: true },
  { category_id: '5', name: 'Dinosaur Figure Set 12pcs', slug: 'dinosaur-figure-set-12pcs', description: '12 realistic dinosaur figures. Includes T-Rex, Triceratops, Velociraptor.', base_price: 999, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600'], is_active: true },
  { category_id: '5', name: 'Robot Transformer Toy', slug: 'robot-transformer-toy', description: 'Transforming robot vehicle toy. 3 modes: robot, vehicle, battle station.', base_price: 1299, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600'], is_active: true },
  { category_id: '5', name: 'Fantasy Warrior Figure', slug: 'fantasy-warrior-figure', description: 'Detailed fantasy warrior with accessories. Interchangeable weapons.', base_price: 1199, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600'], is_active: true },
  { category_id: '5', name: 'Space Explorer Playset', slug: 'space-explorer-playset', description: 'Astronaut figure with space rover. Lights and sounds.', base_price: 1699, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600'], is_active: true },

  // Art & Craft
  { category_id: '6', name: 'Complete Art Studio Kit', slug: 'complete-art-studio-kit', description: 'Paints, brushes, canvas, and easel set. Everything a young artist needs.', base_price: 2199, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600'], is_active: true },
  { category_id: '6', name: 'Clay Modeling Kit', slug: 'clay-modeling-kit', description: 'Air-dry clay with tools and molds. 24 colors, no baking needed.', base_price: 899, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600'], is_active: true },
  { category_id: '6', name: 'Jewelry Making Kit', slug: 'jewelry-making-kit', description: 'Beads, strings, and charms for bracelets. Make 20+ designs.', base_price: 799, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600'], is_active: true },
  { category_id: '6', name: 'Origami Paper Set 200pcs', slug: 'origami-paper-set-200pcs', description: '200 sheets patterned origami paper. Includes instruction book.', base_price: 499, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600'], is_active: true },
  { category_id: '6', name: 'Tie Dye Kit', slug: 'tie-dye-kit', description: 'Complete tie-dye kit with 12 colors. Gloves, rubber bands, instructions.', base_price: 999, images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600'], is_active: true },

  // Outdoor Toys
  { category_id: '7', name: 'Kids Scooter Adjustable', slug: 'kids-scooter-adjustable', description: '3-wheel adjustable height scooter. Lean-to-steer, LED wheels.', base_price: 2499, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600'], is_active: true },
  { category_id: '7', name: 'Inflatable Pool 8ft', slug: 'inflatable-pool-8ft', description: '8-foot family inflatable pool. 3-ring design, quick drain valve.', base_price: 3299, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600'], is_active: true },
  { category_id: '7', name: 'Trampoline with Net 10ft', slug: 'trampoline-with-net-10ft', description: '10ft trampoline with safety enclosure. UV-resistant mat.', base_price: 12999, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600'], is_active: true },
  { category_id: '7', name: 'Bubble Machine Gun', slug: 'bubble-machine-gun', description: 'Automatic bubble blaster with solution. 1000+ bubbles per minute.', base_price: 699, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600'], is_active: true },
  { category_id: '7', name: 'Kids Gardening Set', slug: 'kids-gardening-set', description: 'Real tools and pots for little gardeners. Watering can, trowel, gloves.', base_price: 899, images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600'], is_active: true },

  // Educational Toys
  { category_id: '8', name: 'STEM Robotics Kit', slug: 'stem-robotics-kit', description: 'Build and code your own robot. App-controlled, 500+ parts.', base_price: 4999, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600'], is_active: true },
  { category_id: '8', name: 'Microscope Science Kit', slug: 'microscope-science-kit', description: '40x-400x microscope with slides. LED illumination, phone adapter.', base_price: 2499, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600'], is_active: true },
  { category_id: '8', name: 'Coding Board Game', slug: 'coding-board-game', description: 'Learn programming concepts through play. No screen required.', base_price: 1899, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600'], is_active: true },
  { category_id: '8', name: 'Solar System Model', slug: 'solar-system-model', description: 'Motorized rotating solar system. Glow-in-the-dark planets.', base_price: 1599, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600'], is_active: true },
  { category_id: '8', name: 'Math Manipulatives Set', slug: 'math-manipulatives-set', description: 'Counting blocks, fractions, and shapes. 100+ pieces.', base_price: 1199, images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600'], is_active: true },
]

export const mockProducts: Product[] = baseProducts.map((p, i) => ({
  ...p,
  id: String(i + 1),
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}))

export const mockVariants: ProductVariant[] = [
  // Variants for Giant Teddy Bear
  { id: 'v1', product_id: '1', sku: 'GTB-3FT-BRN', attributes: { color: 'Brown' }, price_override: null, images: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'v2', product_id: '1', sku: 'GTB-3FT-WHT', attributes: { color: 'White' }, price_override: 2699, images: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'v3', product_id: '1', sku: 'GTB-3FT-PNK', attributes: { color: 'Pink' }, price_override: 2699, images: [], is_active: true, created_at: '', updated_at: '' },
  // Variants for Magnetic Tiles
  { id: 'v4', product_id: '7', sku: 'MAG-100-STD', attributes: { pieces: '100' }, price_override: null, images: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'v5', product_id: '7', sku: 'MAG-100-PST', attributes: { pieces: '100', style: 'Pastel' }, price_override: 2499, images: [], is_active: true, created_at: '', updated_at: '' },
  // Variants for Scooter
  { id: 'v6', product_id: '36', sku: 'SCOOT-3W-BLU', attributes: { color: 'Blue' }, price_override: null, images: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'v7', product_id: '36', sku: 'SCOOT-3W-PNK', attributes: { color: 'Pink' }, price_override: null, images: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'v8', product_id: '36', sku: 'SCOOT-3W-GRN', attributes: { color: 'Green' }, price_override: null, images: [], is_active: true, created_at: '', updated_at: '' },
]

export const mockStock = new Map<string, { quantity: number; low_stock_threshold: number }>([
  ['1', { quantity: 15, low_stock_threshold: 3 }],
  ['2', { quantity: 45, low_stock_threshold: 5 }],
  ['3', { quantity: 30, low_stock_threshold: 5 }],
  ['4', { quantity: 20, low_stock_threshold: 3 }],
  ['5', { quantity: 25, low_stock_threshold: 5 }],
  ['6', { quantity: 40, low_stock_threshold: 5 }],
  ['7', { quantity: 35, low_stock_threshold: 5 }],
  ['8', { quantity: 22, low_stock_threshold: 3 }],
  ['9', { quantity: 18, low_stock_threshold: 3 }],
  ['10', { quantity: 12, low_stock_threshold: 2 }],
  // ... rest have decent stock
])

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find(p => p.slug === slug)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  const category = mockCategories.find(c => c.slug === categorySlug)
  if (!category) return []
  return mockProducts.filter(p => p.category_id === category.id && p.is_active)
}

export function getProductVariants(productId: string): ProductVariant[] {
  return mockVariants.filter(v => v.product_id === productId && v.is_active)
}

export function getStock(productId: string, variantId?: string): { quantity: number; low_stock_threshold: number } {
  const key = variantId ? `${productId}-${variantId}` : productId
  return mockStock.get(key) || { quantity: 50, low_stock_threshold: 5 }
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return mockCategories.find(c => c.slug === slug)
}