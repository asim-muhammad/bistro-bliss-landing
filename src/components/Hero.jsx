import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Star, MapPin, Clock } from 'lucide-react'
import burgerImage from "../assets/burger.png"


export default function Hero() {
    return (
        <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-orange-50/50 to-background pt-8 pb-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
                    
                    {/* Content */}
                    <div className="lg:col-span-7 space-y-8">
                        <div className="space-y-4">
                            <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                                ⭐ Rated #1 Restaurant in Town
                            </Badge>
                            
                            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                                <span className="text-orange-500">Bistro Bliss</span>, 
                                <br />
                                A Taste to Remember
                            </h1>
                            
                            <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
                                Experience culinary excellence with our carefully crafted dishes, 
                                warm atmosphere, and exceptional service that creates unforgettable dining moments.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-medium">4.9 Rating</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-orange-500" />
                                <span className="font-medium">Downtown Location</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-green-500" />
                                <span className="font-medium">Open Until 11 PM</span>
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button 
                                size="lg" 
                                className="bg-orange-500 hover:bg-orange-600 text-white px-8"
                            >
                                Book a Table
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button 
                                variant="outline" 
                                size="lg"
                                className="px-8 border-orange-200 hover:bg-orange-50"
                            >
                                View Menu
                            </Button>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="lg:col-span-5 relative">
                        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full blur-3xl opacity-20"></div>
                            <img 
                                src={burgerImage} 
                                alt="Delicious burger from Bistro Bliss"
                                className="relative z-10 w-full h-auto object-cover rounded-2xl shadow-2xl"
                                width={500}
                                height={400}
                            />
                            
                            {/* Floating card */}
                            <div className="absolute -bottom-6 -left-6 bg-card border rounded-lg shadow-lg p-4 z-20">
                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-2">
                                        <div className="w-8 h-8 bg-orange-200 rounded-full border-2 border-background"></div>
                                        <div className="w-8 h-8 bg-green-200 rounded-full border-2 border-background"></div>
                                        <div className="w-8 h-8 bg-blue-200 rounded-full border-2 border-background"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">2,500+ Happy Customers</p>
                                        <p className="text-xs text-muted-foreground">This month</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

