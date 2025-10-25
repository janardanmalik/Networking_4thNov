"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, Calendar, MapPin } from "lucide-react"

export default function Component() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    businessCategory: "",
    companyName: "",
    invitedBy: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const businessCategories = [
    "Technology",
    "Finance & Banking",
    "Healthcare",
    "Real Estate",
    "Marketing & Advertising",
    "Consulting",
    "Manufacturing",
    "Retail",
    "Education",
    "Legal Services",
    "Hospitality",
    "Construction",
    "Media & Entertainment",
    "Non-Profit",
    "Other",
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Replace this URL with your Google Apps Script Web App URL
      const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby8Z6fky-xH8eBfpEPU2o56CBnNaAdOBzYsbB9PPaNbVpxR8XEYN3BpXCHzrnjnt6Egww/exec"

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
        }),
      })

      // Since we're using no-cors mode, we can't read the response
      // We'll assume success after a short delay
      setTimeout(() => {
        setIsSubmitted(true)
        setIsSubmitting(false)
      }, 1000)
    } catch (error) {
      console.error("Error submitting form:", error)
      setIsSubmitting(false)
      // In a real app, you'd show an error message here
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
            <p className="text-gray-600 mb-4">
              Thank you for registering for the NIA (Network in Action) event. We'll send you event details and updates via email.
            </p>
            <Badge variant="secondary" className="mb-4 bg-blue-600 text-white">
              Confirmation sent to {formData.email}
            </Badge>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Event Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img
                src="/images/nia-logo.png"
                alt="Network in Action Logo"
                className="h-20 w-20 rounded-full shadow-lg border-4 border-white"
              />
              <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                NIA
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Network in Action</h1>
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">NIA</h2>
          <p className="text-xl text-gray-600 mb-6">Building Business Through Relationships</p>
          <div className="flex justify-center gap-8 text-sm text-gray-600 bg-white p-4 rounded-lg shadow-md max-w-md mx-auto">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span className="font-medium">4th November 2025, 3pm - 5pm</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span className="font-medium">Hyatt Regency Chandigarh<br/>Adjacent to Elante Mall<br/>Industrial Area Phase 1</span>
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
            <CardTitle className="text-2xl">NIA Event Registration</CardTitle>
            <CardDescription className="text-blue-100">Join the Network in Action (NIA) event on November 4th, 2025</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-sm font-medium text-gray-700">
                    Company Name *
                  </Label>
                  <Input
                    id="companyName"
                    type="text"
                    placeholder="Your Company Ltd."
                    value={formData.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    required
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="businessCategory" className="text-sm font-medium text-gray-700">
                    Business Category *
                  </Label>
                  <Select
                    value={formData.businessCategory}
                    onValueChange={(value) => handleInputChange("businessCategory", value)}
                    required
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {businessCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="invitedBy" className="text-sm font-medium text-gray-700">
                  Invited By
                </Label>
                <Input
                  id="invitedBy"
                  type="text"
                  placeholder="Name of person who invited you (optional)"
                  value={formData.invitedBy}
                  onChange={(e) => handleInputChange("invitedBy", e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg"
                >
                  {isSubmitting ? "Registering..." : "Confirm Registration"}
                </Button>
              </div>

              <p className="text-xs text-gray-500 text-center">
                By registering, you agree to receive event-related communications. Your information will be kept
                confidential.
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Event Benefits */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-blue-500">
            <div className="text-blue-600 mb-2">
              <Users className="h-8 w-8 mx-auto" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Network</h3>
            <p className="text-sm text-gray-600">Connect with successful entrepreneurs and business leaders</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-blue-600">
            <div className="text-blue-600 mb-2">
              <Calendar className="h-8 w-8 mx-auto" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Learn</h3>
            <p className="text-sm text-gray-600">Gain insights from proven business strategies and experiences</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-blue-700">
            <div className="text-blue-600 mb-2">
              <MapPin className="h-8 w-8 mx-auto" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Grow</h3>
            <p className="text-sm text-gray-600">Expand your business through qualified referrals and partnerships</p>
          </div>
        </div>

        {/* Premium Footer */}
        <div className="mt-12 text-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl mx-auto">
            <div className="flex justify-center items-center gap-3 mb-3">
              <img src="/images/nia-logo.png" alt="NIA Logo" className="h-8 w-8 rounded-full" />
              <span className="text-lg font-bold text-gray-900">Network in Action</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Building Business Through Relationships</p>
            <p className="text-xs text-gray-500">NIA • Chandigarh • November 4th, 2025</p>
          </div>
        </div>
      </div>
    </div>
  )
}
