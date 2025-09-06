import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Star } from 'lucide-react'
import friesImage from "../assets/01.jpg"
import pizzaImage from "../assets/02.jpg"
import linguineImage from "../assets/03.jpg"
import lasagnaImage from "../assets/04.jpg"

export default function Menu(){
    const menus = [
        { 
            name: "Garlic Parmesan Fries", 
            price: "6.50", 
            description: "Crispy golden fries tossed in fresh garlic, parmesan, and herbs, served with our signature aioli dipping sauce.", 
            image: friesImage,
            rating: 4.8,
            category: "Appetizer",
            popular: true
        },
        { 
            name: "Margherita Pizza", 
            price: "12.00", 
            description: "Classic thin crust pizza topped with fresh mozzarella, basil, and San Marzano tomato sauce.", 
            image: pizzaImage,
            rating: 4.9,
            category: "Main Course",
            popular: true
        },
        { 
            name: "Seafood Linguine", 
            price: "17.00", 
            description: "Linguine pasta tossed with shrimp, mussels, calamari, and a white wine garlic sauce.", 
            image: linguineImage,
            rating: 4.7,
            category: "Main Course",
            popular: false
        },
        { 
            name: "Vegetarian Lasagna", 
            price: "13.00", 
            description: "Layers of pasta, spinach, ricotta, and marinara sauce baked to perfection — hearty and satisfying.", 
            image: lasagnaImage,
            rating: 4.6,
            category: "Main Course",
            popular: false
        },
    ]

    return (
        <section id="menu" className="py-16 px-4 bg-orange-50/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 mb-4">
                        🍽️ Fresh & Delicious
                    </Badge>
                    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                        Our Featured <span className="text-orange-500">Menu</span>
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Discover our carefully curated selection of dishes, prepared with the finest ingredients and crafted with love.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {menus.map((menu, index) => (
                        <MenuCard key={index} menu={menu} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function MenuCard({ menu }) {
    return (
        <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm hover:-translate-y-1">
            <CardHeader className="p-0 relative">
                {menu.popular && (
                    <Badge className="absolute top-3 left-3 z-10 bg-orange-500 hover:bg-orange-600">
                        Popular
                    </Badge>
                )}
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-orange-100 to-orange-50">
                    <img 
                        src={menu.image} 
                        alt={menu.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                </div>
            </CardHeader>

            <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs text-muted-foreground">
                        {menu.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-muted-foreground">{menu.rating}</span>
                    </div>
                </div>

                <CardTitle className="text-lg mb-2 group-hover:text-orange-600 transition-colors">
                    {menu.name}
                </CardTitle>
                
                <CardDescription className="text-sm leading-relaxed mb-4">
                    {menu.description}
                </CardDescription>

                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-500">
                        ${menu.price}
                    </span>
                </div>
            </CardContent>

            <CardFooter className="p-6 pt-0">
                <Button 
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white group-hover:bg-orange-600"
                    size="sm"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add to Cart
                </Button>
            </CardFooter>
        </Card>
    )
}