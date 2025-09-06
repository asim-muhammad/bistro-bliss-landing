import { Badge } from '@/components/ui/badge'

export default function Gallery() {
    const galleryImages = [
        {
            src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
            alt: "Restaurant Interior",
            title: "Cozy Atmosphere"
        },
        {
            src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
            alt: "Gourmet Food",
            title: "Artisan Dishes"
        },
        {
            src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop",
            alt: "Fine Dining",
            title: "Perfect Setting"
        },
        {
            src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
            alt: "Chef's Special",
            title: "Culinary Excellence"
        },
        {
            src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=400&h=300&fit=crop",
            alt: "Wine Selection",
            title: "Premium Wine"
        },
        {
            src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
            alt: "Desserts",
            title: "Sweet Endings"
        }
    ];

    return (
        <section id="gallery" className="py-16 px-4 bg-gradient-to-b from-orange-50/50 to-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 mb-4">
                        📸 Visual Journey
                    </Badge>
                    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                        Experience Our <span className="text-orange-500">Gallery</span>
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Take a peek into our world of culinary artistry, warm ambiance, and memorable dining moments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryImages.map((image, index) => (
                        <div 
                            key={index}
                            className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img 
                                    src={image.src} 
                                    alt={image.alt}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-white font-semibold text-lg mb-1">
                                        {image.title}
                                    </h3>
                                    <p className="text-white/80 text-sm">
                                        {image.alt}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}