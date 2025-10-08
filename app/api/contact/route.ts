import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  service: z.string().min(1),
  date: z.string().min(1),
  message: z.string().min(10),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = contactSchema.parse(body)

    // Log submission (in production, this would send email or save to DB)
    console.log("CONTACT_SUBMISSION:", validated)

    // Here you would integrate with your email service
    // Example: await sendEmail({ to: 'info@pinosroofing.com', ...validated })

    return NextResponse.json({ ok: true, message: "Contact form submitted successfully" })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ ok: false, error: "Validation failed", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 })
  }
}
