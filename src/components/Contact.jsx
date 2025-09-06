import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { CalendarDays, Clock, Users, Mail, Phone, User } from "lucide-react";
import Calendar from "./Calendar";

export default function Contact() {
    const [showCalendar, setShowCalendar] = useState(false);
    const [date, setDate] = useState("");

    const handleDateSelect = (selectedDate) => {
        setDate(selectedDate);
        setShowCalendar(false);
    }

    const timeSlots = [
        "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
        "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
    ];

    return (
        <section id="contact" className="py-16 px-4 bg-background">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 mb-4">
                        📅 Reserve Your Table
                    </Badge>
                    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                        Book Your <span className="text-orange-500">Perfect</span> Experience
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Secure your spot at Bistro Bliss for an unforgettable dining experience. 
                        Fill out the form below and we'll confirm your reservation shortly.
                    </p>
                </div>

                <Card className="border-0 shadow-xl bg-card/50 backdrop-blur-sm">
                    <CardHeader className="text-center pb-6">
                        <CardTitle className="text-2xl">Reservation Details</CardTitle>
                        <CardDescription>
                            Please provide your information and preferred dining details
                        </CardDescription>
                    </CardHeader>
                    
                    <CardContent>
                        <form className="space-y-6">
                            {/* Personal Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName" className="flex items-center gap-2">
                                        <User className="h-4 w-4 text-orange-500" />
                                        First Name
                                    </Label>
                                    <Input 
                                        id="firstName" 
                                        name="firstName" 
                                        placeholder="Enter your first name"
                                        className="focus:border-orange-500 focus:ring-orange-500"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="lastName" className="flex items-center gap-2">
                                        <User className="h-4 w-4 text-orange-500" />
                                        Last Name
                                    </Label>
                                    <Input 
                                        id="lastName" 
                                        name="lastName" 
                                        placeholder="Enter your last name"
                                        className="focus:border-orange-500 focus:ring-orange-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-orange-500" />
                                        Email Address
                                    </Label>
                                    <Input 
                                        id="email" 
                                        name="email" 
                                        type="email" 
                                        placeholder="your@email.com"
                                        className="focus:border-orange-500 focus:ring-orange-500"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone" className="flex items-center gap-2">
                                        <Phone className="h-4 w-4 text-orange-500" />
                                        Phone Number
                                    </Label>
                                    <Input 
                                        id="phone" 
                                        name="phone" 
                                        type="tel" 
                                        placeholder="+1 (555) 123-4567"
                                        className="focus:border-orange-500 focus:ring-orange-500"
                                    />
                                </div>
                            </div>

                            {/* Reservation Details */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="guests" className="flex items-center gap-2">
                                        <Users className="h-4 w-4 text-orange-500" />
                                        Number of Guests
                                    </Label>
                                    <Select name="guests">
                                        <SelectTrigger className="focus:border-orange-500 focus:ring-orange-500">
                                            <SelectValue placeholder="Select guests" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">1 Guest</SelectItem>
                                            <SelectItem value="2">2 Guests</SelectItem>
                                            <SelectItem value="3">3 Guests</SelectItem>
                                            <SelectItem value="4">4 Guests</SelectItem>
                                            <SelectItem value="5">5 Guests</SelectItem>
                                            <SelectItem value="6">6 Guests</SelectItem>
                                            <SelectItem value="7">7+ Guests</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="date" className="flex items-center gap-2">
                                        <CalendarDays className="h-4 w-4 text-orange-500" />
                                        Reservation Date
                                    </Label>
                                    <div className="relative">
                                        <Input 
                                            id="date" 
                                            name="date" 
                                            placeholder="Select date"
                                            value={date}
                                            readOnly
                                            className="focus:border-orange-500 focus:ring-orange-500 cursor-pointer"
                                            onClick={() => setShowCalendar(!showCalendar)}
                                        />
                                        <CalendarDays 
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground cursor-pointer" 
                                            onClick={() => setShowCalendar(!showCalendar)}
                                        />
                                        {showCalendar && (
                                            <div className="absolute top-full mt-2 z-10">
                                                <Calendar onDateSelect={handleDateSelect} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="time" className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-orange-500" />
                                        Reservation Time
                                    </Label>
                                    <Select name="time">
                                        <SelectTrigger className="focus:border-orange-500 focus:ring-orange-500">
                                            <SelectValue placeholder="Select time" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {timeSlots.map((time) => (
                                                <SelectItem key={time} value={time}>
                                                    {time}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Special Requests */}
                            <div className="space-y-2">
                                <Label htmlFor="requests">Special Requests (Optional)</Label>
                                <Textarea 
                                    id="requests"
                                    name="requests"
                                    placeholder="Let us know about any dietary restrictions, special occasions, or other requests..."
                                    className="min-h-[100px] focus:border-orange-500 focus:ring-orange-500"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <Button 
                                    type="submit" 
                                    className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg py-6"
                                    size="lg"
                                >
                                    Reserve Your Table
                                </Button>
                                <p className="text-center text-sm text-muted-foreground mt-3">
                                    We'll send you a confirmation email within 15 minutes
                                </p>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}




function Test() {
    return (
        <section id="contact" className="py-16 px-4 text-center">
            <h3 className="text-3xl font-semibold mb-6">Contact Us</h3>
            <form className="max-w-md mx-auto space-y-4">
                <input type="text" placeholder="Name" className="w-full border p-2 rounded" />
                <input type="email" placeholder="Email" className="w-full border p-2 rounded" />
                <textarea placeholder="Message" className="w-full border p-2 rounded"></textarea>
                <button className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-600">Book table</button>
            </form>
        </section>


    )
}