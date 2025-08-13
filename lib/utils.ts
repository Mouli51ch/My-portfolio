import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Function to convert plain URLs to markdown links
export function convertUrlsToMarkdown(text: string): string {
  // Regex to match URLs (http, https, www)
  const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/g
  
  return text.replace(urlRegex, (url) => {
    // Add https if protocol is missing
    const fullUrl = url.startsWith('http') ? url : `https://${url}`
    return `[${url}](${fullUrl})`
  })
}
