'use server';

import { generateCustomerSegments } from "@/ai/flows/generate-customer-segments";

export async function handleGenerateSegments(memberData: string) {
  try {
    const result = await generateCustomerSegments({ memberData });
    return { success: true, data: result.customerSegments };
  } catch (error) {
    console.error("Error generating customer segments:", error);
    return { success: false, error: "Failed to generate segments. Please try again." };
  }
}
