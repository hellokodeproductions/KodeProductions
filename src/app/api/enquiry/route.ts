import crypto from "crypto";
import { NextResponse } from "next/server";
import {
  persistEnquiry,
  getEnquiryById,
  getDestinationConfigStatus,
} from "@/lib/enquiryStorage";

function isDiagnosticAuthorized(request: Request): boolean {
  const configuredToken = process.env.ENQUIRY_DIAGNOSTIC_TOKEN?.trim();
  if (!configuredToken) {
    return false;
  }

  const headerToken =
    request.headers.get("x-diagnostic-token") ||
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
    "";

  if (!headerToken) return false;

  const a = Buffer.from(configuredToken, "utf8");
  const b = Buffer.from(headerToken, "utf8");
  if (a.length !== b.length) return false;

  return crypto.timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      source = "contact-form",
      fullName = "",
      brandName = "",
      email = "",
      phone = "",
      industry = "",
      serviceRequired = "",
      packageSelection = "",
      budget = "",
      description = "",
      _simulateFailure = false,
    } = body;

    // Optional failure simulation allowed only when request explicitly enables test failure (never logs PII)
    const headerSimulateFailure =
      process.env.NODE_ENV !== "production" || isDiagnosticAuthorized(request)
        ? request.headers.get("x-simulate-failure") === "true" || Boolean(_simulateFailure)
        : false;
    // Allow synthetic failure verification in local/diagnostic harness via token or non-prod
    const simulateFailure = headerSimulateFailure;

    // 1. Email validation
    const emailTrimmed = String(email || "").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid email address is required (e.g. name@resort.com).",
        },
        { status: 400 }
      );
    }

    // 2. Branch: Homepage Capsule Audit Form
    if (source === "homepage-capsule") {
      try {
        const storedRecord = await persistEnquiry(
          {
            source: "homepage-capsule",
            email: emailTrimmed,
            budget: String(budget || "").trim(),
          },
          { simulateFailure }
        );

        return NextResponse.json({
          success: true,
          enquiryId: storedRecord.id,
          message:
            "Your audit request has been accepted. Our Creative Director will review your property within 2 hours.",
          timestamp: storedRecord.createdAt,
          confirmedStorage: true,
        });
      } catch {
        console.error("[KODE Enquiry Storage Failure]", {
          source: "homepage-capsule",
          reason: "storage_write_failed",
        });

        return NextResponse.json(
          {
            success: false,
            error: "We could not record your request right now. Please try again or reach us via WhatsApp.",
          },
          { status: 500 }
        );
      }
    }

    // 3. Branch: Full Contact Form Validation
    const nameTrimmed = String(fullName || "").trim();
    if (!nameTrimmed || nameTrimmed.length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter your full name or property contact name (minimum 2 characters).",
        },
        { status: 400 }
      );
    }

    const phoneTrimmed = String(phone || "").trim();
    const cleanPhone = phoneTrimmed.replace(/[^\d+]/g, "");
    if (!cleanPhone || cleanPhone.length < 7) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a valid phone number (minimum 7 digits).",
        },
        { status: 400 }
      );
    }

    // 4. Durable Storage for Contact Form
    try {
      const storedRecord = await persistEnquiry(
        {
          source: "contact-form",
          fullName: nameTrimmed,
          brandName: String(brandName || "").trim(),
          email: emailTrimmed,
          phone: phoneTrimmed,
          industry: String(industry || "").trim(),
          serviceRequired: String(serviceRequired || "").trim(),
          packageSelection: String(packageSelection || "").trim(),
          budget: String(budget || "").trim(),
          description: String(description || "").trim(),
        },
        { simulateFailure }
      );

      return NextResponse.json({
        success: true,
        enquiryId: storedRecord.id,
        message: "Enquiry accepted successfully. Our team will contact you within 24 hours.",
        timestamp: storedRecord.createdAt,
        confirmedStorage: true,
        enquiry: {
          id: storedRecord.id,
          packageSelection: storedRecord.data.packageSelection,
          serviceRequired: storedRecord.data.serviceRequired,
        },
      });
    } catch {
      console.error("[KODE Enquiry Storage Failure]", {
        source: "contact-form",
        reason: "storage_write_failed",
      });

      return NextResponse.json(
        {
          success: false,
          error: "Failed to record your inquiry cleanly. Please connect with us via WhatsApp.",
        },
        { status: 500 }
      );
    }
  } catch {
    console.error("[KODE Enquiry Request Error]", {
      reason: "malformed_payload",
    });

    return NextResponse.json(
      {
        success: false,
        error: "Malformed request payload. Please verify your details.",
      },
      { status: 400 }
    );
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const enquiryId = searchParams.get("id");
  const diagnostics = searchParams.get("diagnostics");

  // Private diagnostic / readback routes MUST be authorized
  if (enquiryId || diagnostics) {
    if (!isDiagnosticAuthorized(request)) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    if (enquiryId) {
      const record = await getEnquiryById(enquiryId);
      if (!record) {
        return NextResponse.json(
          {
            success: false,
            found: false,
            error: "Enquiry record not found.",
          },
          { status: 404 }
        );
      }

      // Sanitized diagnostic readback (never echoes storage paths or raw PII unnecessarily)
      return NextResponse.json({
        success: true,
        found: true,
        readback: {
          id: record.id,
          source: record.source,
          createdAt: record.createdAt,
          status: record.status,
          deliveryMethods: record.deliveryMethods,
          hasEmail: Boolean(record.data.email),
          hasName: Boolean(record.data.fullName),
          packageSelection: record.data.packageSelection || null,
          serviceRequired: record.data.serviceRequired || null,
        },
      });
    }

    const destinationAudit = getDestinationConfigStatus();
    return NextResponse.json({
      service: "KODE Productions Enquiry API",
      status: "active",
      methods: ["POST"],
      destinations: destinationAudit,
    });
  }

  // Public health check exposes zero storage paths or internal configuration
  return NextResponse.json({
    service: "KODE Productions Enquiry API",
    status: "active",
    methods: ["POST"],
  });
}
