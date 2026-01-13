import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer,
      age,
      gender,
      zipcodeOri,
      merchant,
      zipMerchant,
      category,
      amount,
    } = body;

    const query = `
      INSERT INTO transactions (
        step, customer, age, gender, zipcodeOri, merchant, zipMerchant, category, amount, fraud
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *;
    `;

    // Default 'step' to 1 and 'fraud' to 0 (legitimate) as they are not provided by the form
    const values = [
      1, // Default step
      customer,
      age,
      gender,
      zipcodeOri,
      merchant,
      zipMerchant,
      category,
      amount,
      0, // Default fraud status (0 = legitimate)
    ];

    const result = await pool.query(query, values);

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json(
      { error: 'Failed to create transaction' },
      { status: 500 }
    );
  }
}
