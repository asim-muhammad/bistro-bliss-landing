import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { Menu, ChefHat, Phone, Clock, MapPin, X } from 'lucide-react'

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('hero')

    const navigationItems = [
        { name: 'Home', href: '#hero', id: 'hero' },
        { name: 'Menu', href: '#menu', id: 'menu' },
        { name: 'Gallery', href: '#gallery', id: 'gallery' },
        { name: 'Reviews', href: '#testimonials', id: 'testimonials' },
        { name: 'Contact', href: '#contact', id: 'contact' },
    ]

    // Handle scroll effects
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }

        const handleActiveSection = () => {
            const sections = navigationItems.map(item => item.id)
            const scrollPosition = window.scrollY + 100

            for (const section of sections.reverse()) {
                const element = document.getElementById(section)
                if (element && element.offsetTop <= scrollPosition) {
                    setActiveSection(section)
                    break
                }
            }
        }

        window.addEventListener('scroll', handleScroll)
        window.addEventListener('scroll', handleActiveSection)
        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('scroll', handleActiveSection)
        }
    }, [])

    const scrollToSection = (href, id) => {
        setMobileMenuOpen(false)
        setTimeout(() => {
            const element = document.getElementById(id)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        }, 100)
    }

    return (
        <>
            {/* Top Bar */}
            <div className="hidden lg:block bg-orange-500 text-white py-2">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-2">
                                <Phone className="h-4 w-4" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4" />
                                <span>Mon-Sat: 11AM - 11PM</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4" />
                                <span>123 Bistro Street, Downtown</span>
                            </div>
                        </div>
                        <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                            🎉 20% Off Today!
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
                scrolled 
                    ? 'bg-background/95 backdrop-blur-md shadow-lg border-b' 
                    : 'bg-background/80 backdrop-blur-sm border-b border-transparent'
                }`}>
                <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    {/* Logo */}
                    <div 
                        className="flex items-center space-x-3 cursor-pointer group"
                        onClick={() => scrollToSection('#hero', 'hero')}
                    >
                        <div className="p-2 rounded-full bg-orange-100 group-hover:bg-orange-200 transition-colors">
                            <ChefHat className="h-6 w-6 text-orange-500 group-hover:scale-110 transition-transform" />
                        </div>
                        <div>
                            <span className="text-xl font-bold text-foreground">
                                Bistro <span className="text-orange-500">Bliss</span>
                            </span>
                            <div className="text-xs text-muted-foreground hidden sm:block">
                                Fine Dining Experience
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navigationItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => scrollToSection(item.href, item.id)}
                                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-orange-50 ${
                                    activeSection === item.id
                                        ? 'text-orange-600 bg-orange-50'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                {item.name}
                                {activeSection === item.id && (
                                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center space-x-3">
                        <Button 
                            variant="outline" 
                            size="sm"
                            className="border-orange-200 hover:bg-orange-50"
                        >
                            <Phone className="h-4 w-4 mr-2" />
                            Call Now
                        </Button>
                        <Button 
                            className="bg-orange-500 hover:bg-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            onClick={() => scrollToSection('#contact', 'contact')}
                        >
                            Book a Table
                        </Button>
                    </div>

                    {/* Mobile Navigation */}
                    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button variant="ghost" size="icon" className="hover:bg-orange-50">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Open menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-80 bg-gradient-to-b from-background to-orange-50/30">
                            {/* Mobile Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 rounded-full bg-orange-100">
                                        <ChefHat className="h-5 w-5 text-orange-500" />
                                    </div>
                                    <div>
                                        <span className="text-lg font-bold">
                                            Bistro <span className="text-orange-500">Bliss</span>
                                        </span>
                                        <div className="text-xs text-muted-foreground">
                                            Fine Dining Experience
                                        </div>
                                    </div>
                                </div>
                                <SheetClose asChild>
                                    <Button variant="ghost" size="icon">
                                        <X className="h-5 w-5" />
                                    </Button>
                                </SheetClose>
                            </div>

                            {/* Mobile Contact Info */}
                            <div className="mb-8 p-4 bg-orange-100/50 rounded-lg">
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <Phone className="h-4 w-4 text-orange-500" />
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Clock className="h-4 w-4 text-orange-500" />
                                        <span>Mon-Sat: 11AM - 11PM</span>
                                    </div>
                                </div>
                            </div>

                            {/* Mobile Navigation Links */}
                            <div className="flex flex-col space-y-4 mb-8">
                                {navigationItems.map((item) => (
                                    <button
                                        key={item.name}
                                        onClick={() => scrollToSection(item.href, item.id)}
                                        className={`text-left p-3 rounded-lg transition-all duration-300 ${
                                            activeSection === item.id
                                                ? 'text-orange-600 bg-orange-100 font-semibold'
                                                : 'text-foreground hover:text-orange-500 hover:bg-orange-50'
                                        }`}
                                    >
                                        <div className="text-lg font-medium">{item.name}</div>
                                    </button>
                                ))}
                            </div>

                            {/* Mobile CTA Buttons */}
                            <div className="space-y-3">
                                <Button 
                                    variant="outline" 
                                    className="w-full border-orange-200 hover:bg-orange-50"
                                >
                                    <Phone className="h-4 w-4 mr-2" />
                                    Call Now
                                </Button>
                                <Button 
                                    className="w-full bg-orange-500 hover:bg-orange-600 text-white shadow-lg"
                                    onClick={() => scrollToSection('#contact', 'contact')}
                                >
                                    Book a Table
                                </Button>
                            </div>

                            {/* Promo Badge */}
                            <div className="mt-6 text-center">
                                <Badge className="bg-orange-500 hover:bg-orange-600">
                                    🎉 20% Off Today!
                                </Badge>
                            </div>
                        </SheetContent>
                    </Sheet>
                </nav>
            </header>
        </>
    )
}
