import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Quote, Star, Clock, MapPin } from "lucide-react"

export default function Testimonials() {
    const reviews = [
        {
            name: "Alice Smith",
            review: "Absolutely wonderful experience! The food was delicious and the staff were incredibly friendly. The ambiance was perfect for our anniversary dinner.",
            date: "10 Jul 2025",
            rating: 5,
            location: "New York, NY",
            avatar: "AS",
            dish: "Seafood Linguine"
        },
        {
            name: "Michael Brown",
            review: "Great atmosphere and excellent service. The pasta was perfectly cooked and full of flavor. The wine recommendation was spot on!",
            date: "05 Jul 2025",
            rating: 5,
            location: "Boston, MA",
            avatar: "MB",
            dish: "Margherita Pizza"
        },
        {
            name: "Sophia Lee",
            review: "Loved the desserts! A bit crowded but worth the wait. Will definitely come back. The tiramisu was heavenly!",
            date: "28 Jun 2025",
            rating: 4,
            location: "Chicago, IL",
            avatar: "SL",
            dish: "Vegetarian Lasagna"
        },
        {
            name: "David Wilson",
            review: "Outstanding culinary experience! Every bite was a delight. The chef's attention to detail is remarkable. Highly recommended!",
            date: "22 Jun 2025",
            rating: 5,
            location: "San Francisco, CA",
            avatar: "DW",
            dish: "Chef's Special"
        }
    ];

    return (
        <section id="testimonials" className="py-16 px-4 bg-orange-50/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 mb-4">
                        💬 Customer Reviews
                    </Badge>
                    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                        What Our <span className="text-orange-500">Guests</span> Say
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what our valued customers have to say about their dining experience at Bistro Bliss.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                    {reviews.map((review, index) => (
                        <TestimonialCard key={index} review={review} />
                    ))}
                </div>

                {/* Stats */}
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                    <div className="space-y-2">
                        <div className="text-3xl font-bold text-orange-500">2,500+</div>
                        <div className="text-muted-foreground">Happy Customers</div>
                    </div>
                    <div className="space-y-2">
                        <div className="text-3xl font-bold text-orange-500">4.9</div>
                        <div className="text-muted-foreground">Average Rating</div>
                    </div>
                    <div className="space-y-2">
                        <div className="text-3xl font-bold text-orange-500">98%</div>
                        <div className="text-muted-foreground">Satisfaction Rate</div>
                    </div>
                </div>
            </div>
        </section>
    )
}

function TestimonialCard({ review }) {
    return (
        <Card className="group h-full hover:shadow-xl transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm hover:-translate-y-1">
            <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${review.name}`} />
                            <AvatarFallback className="bg-orange-100 text-orange-700 font-semibold">
                                {review.avatar}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h4 className="font-semibold text-foreground">{review.name}</h4>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                {review.location}
                            </div>
                        </div>
                    </div>
                    <Quote className="h-8 w-8 text-orange-200 group-hover:text-orange-300 transition-colors" />
                </div>
                
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`h-4 w-4 ${
                                    i < review.rating
                                        ? 'text-yellow-400 fill-yellow-400'
                                        : 'text-gray-300'
                                }`}
                            />
                        ))}
                    </div>
                    <Badge variant="outline" className="text-xs">
                        {review.dish}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="pt-0">
                <blockquote className="text-muted-foreground leading-relaxed mb-4">
                    "{review.review}"
                </blockquote>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{review.date}</span>
                </div>
            </CardContent>
        </Card>
    )
}