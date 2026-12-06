import { Router } from "express";
import pool from "../config/database.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { species, category, diet, brand, search, minRating, sort, page, pageSize } = req.query;
    const conditions = [];
    const params = [];

    if (species && species !== "all") { conditions.push("p.species = ?"); params.push(species); }
    if (category && category !== "all") { conditions.push("p.category_id = ?"); params.push(category); }
    if (diet) { conditions.push("p.diet_id = ?"); params.push(diet); }
    if (brand) { conditions.push("LOWER(p.brand_label) LIKE ?"); params.push(`%${brand.toLowerCase()}%`); }
    if (search) { conditions.push("(p.name LIKE ? OR p.brand_label LIKE ?)"); params.push(`%${search}%`, `%${search}%`); }
    if (minRating && Number(minRating) > 0) { conditions.push("p.rating >= ?"); params.push(Number(minRating)); }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    let orderBy = "p.popularity DESC";
    if (sort === "price-asc") orderBy = "p.price ASC";
    else if (sort === "price-desc") orderBy = "p.price DESC";
    else if (sort === "newest") orderBy = "p.created_at DESC";
    else if (sort === "rating") orderBy = "p.rating DESC";

    const pg = Math.max(1, Number(page) || 1);
    const ps = Math.min(50, Math.max(1, Number(pageSize) || 12));
    const offset = (pg - 1) * ps;

    const [countRows] = await pool.query(`SELECT COUNT(*) as total FROM products p ${where}`, params);
    const total = countRows[0].total;
    const totalPages = Math.ceil(total / ps);

    const [rows] = await pool.query(
      `SELECT p.*, 
        CASE WHEN p.original_price IS NOT NULL AND p.original_price > p.price 
          THEN ROUND((1 - p.price / p.original_price) * 100) ELSE 0 END as discount_percent
       FROM products p ${where} ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
      [...params, ps, offset]
    );

    const productIds = rows.map(r => r.id);
    let badgesMap = {};
    if (productIds.length > 0) {
      const placeholders = productIds.map(() => "?").join(",");
      const [badges] = await pool.query(`SELECT product_id, label, icon FROM product_badges WHERE product_id IN (${placeholders})`, productIds);
      for (const b of badges) {
        if (!badgesMap[b.product_id]) badgesMap[b.product_id] = [];
        badgesMap[b.product_id].push({ label: b.label, icon: b.icon });
      }
    }

    const items = rows.map(r => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      brandLabel: r.brand_label,
      species: r.species,
      categoryId: r.category_id,
      dietId: r.diet_id,
      netto: r.netto,
      price: Number(r.price),
      originalPrice: r.original_price ? Number(r.original_price) : null,
      discountPercent: Number(r.discount_percent),
      isPrescription: !!r.is_prescription,
      rating: Number(r.rating),
      reviewCount: r.review_count,
      popularity: r.popularity,
      description: r.description,
      imageUrl: r.image_url,
      stockQuantity: r.stock_quantity,
      badges: badgesMap[r.id] || [],
    }));

    res.json({ items, pagination: { page: pg, pageSize: ps, total, totalPages } });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/filters", async (req, res) => {
  try {
    const [categories] = await pool.query("SELECT id as value, label FROM product_categories ORDER BY sort_order");
    const [diets] = await pool.query("SELECT id as value, label FROM product_diets ORDER BY sort_order");
    const [brandRows] = await pool.query("SELECT DISTINCT brand_label as brand FROM products ORDER BY brand");
    const brands = brandRows.map(b => ({ value: b.brand.toLowerCase().replace(/\s+/g, "-"), label: b.brand }));
    const species = [
      { value: "all", label: "Semua Hewan" },
      { value: "cat", label: "Kucing" },
      { value: "dog", label: "Anjing" },
      { value: "rabbit", label: "Kelinci" },
      { value: "bird", label: "Burung" },
    ];
    res.json({ species, categories, diets, brands });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM products WHERE slug = ?", [req.params.slug]);
    if (rows.length === 0) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Produk tidak ditemukan" } });
    const r = rows[0];
    const [badges] = await pool.query("SELECT label, icon FROM product_badges WHERE product_id = ?", [r.id]);
    const discountPercent = r.original_price && r.original_price > r.price
      ? Math.round((1 - r.price / r.original_price) * 100) : 0;

    res.json({
      product: {
        id: r.id,
        slug: r.slug,
        name: r.name,
        brandLabel: r.brand_label,
        species: r.species,
        categoryId: r.category_id,
        dietId: r.diet_id,
        netto: r.netto,
        price: Number(r.price),
        originalPrice: r.original_price ? Number(r.original_price) : null,
        discountPercent,
        isPrescription: !!r.is_prescription,
        rating: Number(r.rating),
        reviewCount: r.review_count,
        popularity: r.popularity,
        description: r.description,
        imageUrl: r.image_url,
        stockQuantity: r.stock_quantity,
        badges,
      },
    });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
