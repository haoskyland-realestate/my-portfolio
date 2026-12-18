import { NextResponse, type NextRequest } from "next/server";

// "/" → ngôn ngữ mặc định. shortcut: luôn về /vi, chưa đọc Accept-Language; thêm khi có nhiều khách quốc tế.
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL("/vi", request.url));
}

export const config = { matcher: "/" };
