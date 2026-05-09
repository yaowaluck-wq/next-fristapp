import { NextResponse } from "next/server";

// =========================
// DATA
// =========================
let products = [
  {
    proid: 1,
    productname: "Atomic Habits",
    price: 350,
    stock: 10,
  },
  {
    proid: 2,
    productname: "The Power of Now",
    price: 420,
    stock: 5,
  },
  {
    proid: 3,
    productname: "Think and Grow Rich",
    price: 300,
    stock: 8,
  },
];

// =========================
// GET ALL PRODUCTS
// =========================
export async function GET() {
  return NextResponse.json({
    success: true,
    data: products,
  });
}

// =========================
// CREATE PRODUCT
// =========================
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { proid, productname, price, stock } = body;

    // validation
    if (!proid || !productname || !price || stock === undefined) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 },
      );
    }

    // check duplicate
    const existing = products.find((p) => p.proid === proid);

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Product ID already exists",
        },
        { status: 400 },
      );
    }

    const newProduct = {
      proid,
      productname,
      price,
      stock,
    };

    products.push(newProduct);

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully",
        data: newProduct,
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create product",
      },
      { status: 500 },
    );
  }
}

// =========================
// UPDATE PRODUCT
// =========================
export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const { proid, productname, price, stock } = body;

    // find product
    const product = products.find((p) => p.proid === proid);

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found",
        },
        { status: 404 },
      );
    }

    // validation
    if (!productname || !price || stock === undefined) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 },
      );
    }

    // update
    product.productname = productname;
    product.price = price;
    product.stock = stock;

    return NextResponse.json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update product",
      },
      { status: 500 },
    );
  }
}

// =========================
// DELETE PRODUCT
// =========================
export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const { proid } = body;

    const index = products.findIndex((p) => p.proid === proid);

    if (index === -1) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found",
        },
        { status: 404 },
      );
    }

    // delete
    products.splice(index, 1);

    return NextResponse.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete product",
      },
      { status: 500 },
    );
  }
}
