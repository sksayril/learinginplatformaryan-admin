import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/mongodb";
import Transaction from "@/database/models/Transaction";

export async function GET() {
  try {
    await connectDB();
    const transactions = await Transaction.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      transactions: transactions.map((t) => ({ ...t, id: t._id.toString() })),
    });
  } catch (error) {
    console.error("GET transactions error:", error);
    return NextResponse.json({ error: "Failed to fetch transactions." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    await connectDB();
    const created = await Transaction.create({
      txnId: body.txnId || `TXN${Date.now()}`,
      user: body.user || "User",
      email: body.email || "user@example.com",
      plan: body.plan || "1 Month",
      amount: Number(body.amount) || 0,
      method: body.method || "Razorpay",
      status: body.status || "Success",
      dateTime: body.dateTime || new Date().toLocaleString(),
      paymentId: body.paymentId || "",
      orderId: body.orderId || "",
    });
    return NextResponse.json(
      { transaction: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST transaction error:", error);
    return NextResponse.json({ error: "Failed to create transaction." }, { status: 500 });
  }
}
