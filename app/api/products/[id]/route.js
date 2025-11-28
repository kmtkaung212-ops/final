import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

// GET /api/products/:id
export async function GET(_request, { params }) {
  const { id } = params;
  const promisePool = mysqlPool.promise();
  const [rows] = await promisePool.query(
    `SELECT * FROM products WHERE id = ?;`,
    [id]
  );
  if (rows.length === 0) {
    return NextResponse.json(
      { message: `Product with id ${id} not found` },
      { status: 404 }
    );
  }
  return NextResponse.json(rows[0]);
}

// PUT /api/products/:id  -> Update
export async function PUT(request, { params }) {
    try {
      const { id } = params;
      const body = await request.json();
      const { 
        title, 
        price, 
        description, 
        category, 
        image, 
        color, 
        tension, 
        rating_rate, 
        rating_count 
      } = body;
  
      const promisePool = mysqlPool.promise();
      const [exists] = await promisePool.query(
        `SELECT id FROM products WHERE id = ?`,
        [id]
      );
      if (exists.length === 0) {
        return NextResponse.json({ message: "Product not found" }, { status: 404 });
      }
  
      await promisePool.query(
        `UPDATE products
           SET title = ?, price = ?, description = ?, category = ?, image = ?, 
               color = ?, tension = ?, rating_rate = ?, rating_count = ?
         WHERE id = ?`,
        [
          title, 
          price ?? null, 
          description ?? "", 
          category ?? null,
          image ?? null,
          color ?? null,
          tension ?? null,
          rating_rate ?? null, 
          rating_count ?? null,
          id
        ]
      );
  
      const [rows] = await promisePool.query(
        `SELECT * FROM products WHERE id = ?`,
        [id]
      );
      return NextResponse.json(rows[0]);
    } catch (e) {
      return NextResponse.json({ error: e.message }, { status: 500 });
    }
  }
  
  // DELETE /api/products/:id  -> Delete
  export async function DELETE(_request, { params }) {
    try {
      const { id } = params;
      const promisePool = mysqlPool.promise();
  
      const [exists] = await promisePool.query(
        `SELECT id FROM products WHERE id = ?`,
        [id]
      );
      if (exists.length === 0) {
        return NextResponse.json({ message: "Product not found" }, { status: 404 });
      }
  
      await promisePool.query(`DELETE FROM products WHERE id = ?`, [id]);
      return NextResponse.json({ ok: true });
    } catch (e) {
      return NextResponse.json({ error: e.message }, { status: 500 });
    }
  }