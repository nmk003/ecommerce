import connectDB from "@/dbConfig";

connectDB();

function GET(req: Request) {
  try {
    return Response.json({ message: "GET request successful" });
  } catch (error) {}
}
