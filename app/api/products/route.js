import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

// GET /api/products
export async function GET() {
  const promisePool = mysqlPool.promise();
  // Updated table name from attractions to products
  const [rows] = await promisePool.query(`SELECT * FROM products;`);
  return NextResponse.json(rows);
}

// POST /api/products  -> Create
export async function POST(request) {
  try {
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
    const [result] = await promisePool.query(
      // Updated table name and all columns for the INSERT statement
      `INSERT INTO products (title, price, description, category, image, color, tension, rating_rate, rating_count)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
       [
        title, 
        price, 
        description, 
        category, 
        image, 
        color, 
        tension, 
        rating_rate, 
        rating_count
       ]
    )

    const [rows] = await promisePool.query(
      // Updated table name
      `SELECT * FROM products WHERE id = ?`,
      [result.insertId]
    )
    return NextResponse.json(rows[0], { status: 201 })
  } catch (e) {
    return NextResponse.json(
      { error: e.message },
      { status: 500 }
    )
  }
}